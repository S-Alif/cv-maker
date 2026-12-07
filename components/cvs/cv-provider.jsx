/**
 * cv-provider.jsx
 * loads one CV from the browser, keeps it in state, and saves changes by itself.
 * screens of the CV editor read it with useCv(). the master profile comes from useProfile().
 *
 * saving works like the profile: shortly after typing stops (800 ms), and at once when the tab is hidden.
 * undo covers changes to this CV only. profile edits have their own undo.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef } from "react"
import { cvReducer, createInitialCvState } from "../../lib/cv/cv-reducer.js"
import { subscribeToChanges } from "../../lib/storage/broadcast.js"
import { cvStore } from "../../lib/storage/stores.js"

// wait after the last edit before saving
const AUTOSAVE_DELAY_MS = 800

export const CvContext = createContext(null)

/**
 * @param {{
 *   cvId: string,
 *   children: import("react").ReactNode
 * }} props
 */
export function CvProvider({ cvId, children }) {
    const [state, dispatch] = useReducer(cvReducer, undefined, createInitialCvState)

    // latest state for callbacks that run outside of rendering (timers, tab events)
    const stateRef = useRef(state)
    stateRef.current = state

    // load the CV, a new id gives a fresh state through the key set by the page
    useEffect(() => {
        async function load() {
            try {
                const stored = await cvStore.get(cvId)
                if (stored === null) {
                    dispatch({
                        type: "load-failed",
                        status: "notfound",
                        message: "This CV does not exist in this browser."
                    })
                    return
                }
                dispatch({
                    type: "loaded",
                    cv: stored
                })
            } catch (error) {
                dispatch({
                    type: "load-failed",
                    status: error.code === "damaged" ? "damaged" : "error",
                    message: error.message
                })
            }
        }
        load()
    }, [cvId])

    // writes the CV when it has unsaved changes and no save is running
    const saveNow = useCallback(async () => {
        const current = stateRef.current
        const hasChanges = current.status === "ready" && current.cv !== current.savedCv
        if (!hasChanges || current.isSaving || current.cv === current.failedCv) return
        dispatch({ type: "save-started" })
        try {
            await cvStore.put(current.cv)
            dispatch({
                type: "save-succeeded",
                savedCv: current.cv
            })
        } catch (error) {
            dispatch({
                type: "save-failed",
                message: error.message,
                failedCv: current.cv
            })
        }
    }, [])

    // autosave after typing stops, and again when a save finishes with newer changes waiting
    useEffect(() => {
        const timer = setTimeout(saveNow, AUTOSAVE_DELAY_MS)
        return () => clearTimeout(timer)
    }, [state.cv, state.isSaving, state.failedCv, saveNow])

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

    // another tab saved CVs, ask the person to reload instead of overwriting
    useEffect(
        () =>
            subscribeToChanges((storeName) => {
                if (storeName === "cvs") dispatch({ type: "external-change" })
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

    return <CvContext.Provider value={value}>{children}</CvContext.Provider>
}

/**
 * gives access to the CV being edited
 * @returns {{
 *   state: object,
 *   edit: (apply: (cv: object) => object, groupKey?: string | null) => void,
 *   undo: () => void,
 *   redo: () => void,
 *   retrySave: () => void,
 *   canUndo: boolean,
 *   canRedo: boolean
 * }}
 */
export function useCv() {
    const context = useContext(CvContext)
    if (!context) throw new Error("useCv must be used inside CvProvider")
    return context
}
