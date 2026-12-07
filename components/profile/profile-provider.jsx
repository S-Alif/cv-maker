/**
 * profile-provider.jsx
 * loads the master profile from the browser, keeps it in state, and saves changes by itself.
 * every screen that edits or shows the profile reads it with useProfile().
 *
 * saving: shortly after typing stops (800 ms), and at once when the tab is hidden or closed.
 * data that cannot be read is never overwritten, the status becomes "damaged" and editing stays off.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef } from "react"
import { PROFILE_ID } from "../../lib/constants/STORAGE.js"
import { createInitialState, profileReducer } from "../../lib/profile/profile-reducer.js"
import { subscribeToChanges } from "../../lib/storage/broadcast.js"
import { requestPersistentStorage } from "../../lib/storage/persistence.js"
import { profileStore } from "../../lib/storage/stores.js"
import { createEmptyProfile } from "../../lib/validators/profile-schema.js"

// wait after the last edit before saving
const AUTOSAVE_DELAY_MS = 800

export const ProfileContext = createContext(null)

/**
 * wrap the app pages that use the profile in this provider
 * @param {{ children: import("react").ReactNode }} props
 */
export function ProfileProvider({ children }) {
    const [state, dispatch] = useReducer(profileReducer, undefined, createInitialState)

    // latest state for callbacks that run outside of rendering (timers, tab events)
    const stateRef = useRef(state)
    stateRef.current = state

    // load the saved profile once, a new browser starts with an empty one
    useEffect(() => {
        async function load() {
            try {
                const stored = await profileStore.get(PROFILE_ID)
                dispatch({
                    type: "loaded",
                    profile: stored ?? createEmptyProfile()
                })
            } catch (error) {
                dispatch({
                    type: "load-failed",
                    status: error.code === "damaged" ? "damaged" : "error",
                    message: error.message,
                    records: error.details
                })
            }
        }
        load()
        requestPersistentStorage().catch(() => {})
    }, [])

    // writes the profile when it has unsaved changes and no save is running
    const saveNow = useCallback(async () => {
        const current = stateRef.current
        const hasChanges = current.status === "ready" && current.profile !== current.savedProfile
        if (!hasChanges || current.isSaving || current.profile === current.failedProfile) return
        dispatch({ type: "save-started" })
        try {
            await profileStore.put(current.profile)
            dispatch({
                type: "save-succeeded",
                savedProfile: current.profile
            })
        } catch (error) {
            dispatch({
                type: "save-failed",
                message: error.message,
                failedProfile: current.profile
            })
        }
    }, [])

    // autosave after typing stops, and again when a save finishes with newer changes waiting
    useEffect(() => {
        const timer = setTimeout(saveNow, AUTOSAVE_DELAY_MS)
        return () => clearTimeout(timer)
    }, [state.profile, state.isSaving, state.failedProfile, saveNow])

    // save at once when the tab is hidden or closed
    useEffect(() => {
        const flush = () => {
            if (document.visibilityState === "hidden") saveNow()
        }
        document.addEventListener("visibilitychange", flush)
        window.addEventListener("pagehide", saveNow)
        return () => {
            document.removeEventListener("visibilitychange", flush)
            window.removeEventListener("pagehide", saveNow)
        }
    }, [saveNow])

    // another tab saved the profile, ask the person to reload instead of overwriting it
    useEffect(
        () =>
            subscribeToChanges((storeName) => {
                if (storeName === "profile") dispatch({ type: "external-change" })
            }),
        []
    )

    const edit = useCallback((apply, groupKey = null) => {
        dispatch({
            type: "edit",
            apply,
            groupKey,
            at: Date.now()
        })
    }, [])

    const value = useMemo(
        () => ({
            state,
            edit,
            undo: () => dispatch({ type: "undo" }),
            redo: () => dispatch({ type: "redo" }),
            retrySave: () => dispatch({ type: "retry-save" }),
            canUndo: state.past.length > 0,
            canRedo: state.future.length > 0
        }),
        [state, edit]
    )

    return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
}

/**
 * gives access to the profile editor
 * @returns {{
 *   state: object,
 *   edit: (apply: (profile: object) => object, groupKey?: string | null) => void,
 *   undo: () => void,
 *   redo: () => void,
 *   retrySave: () => void,
 *   canUndo: boolean,
 *   canRedo: boolean
 * }}
 */
export function useProfile() {
    const context = useContext(ProfileContext)
    if (!context) throw new Error("useProfile must be used inside ProfileProvider")
    return context
}
