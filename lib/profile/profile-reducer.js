/**
 * profile-reducer.js
 * the state of the profile editor: the profile itself, undo and redo history, and save status.
 * pure, so it can be tested without React. used with useReducer in profile-provider.jsx.
 *
 * state fields
 *   status          : "loading", "ready", "damaged" (saved data unreadable) or "error"
 *   profile         : the profile being edited
 *   savedProfile    : the last profile written to the browser. profile !== savedProfile means unsaved changes
 *   past, future    : undo and redo history, up to MAX_HISTORY steps
 *   lastEdit        : { groupKey, at } of the latest edit, used to join typing into one undo step
 *   isSaving        : a save is running
 *   saveError       : message of the last failed save, empty when fine
 *   failedProfile   : the profile that failed to save, so it is not retried in a loop
 *   message         : text for the "damaged" and "error" statuses
 *   damagedRecords  : raw saved records for the "damaged" status
 *   externalChange  : another tab saved a newer profile
 */

// undo steps kept
const MAX_HISTORY = 50

// edits to the same field closer together than this become one undo step
const GROUP_WINDOW_MS = 1500

/**
 * @returns {object} the state before the profile is loaded
 */
function createInitialState() {
    return {
        status: "loading",
        profile: null,
        savedProfile: null,
        past: [],
        future: [],
        lastEdit: null,
        isSaving: false,
        saveError: "",
        failedProfile: null,
        message: "",
        damagedRecords: null,
        externalChange: false
    }
}

/**
 * @param {object} state
 * @param {object} action - `type` plus the fields each case reads
 *   loaded        { profile }
 *   load-failed   { status, message, records }
 *   edit          { apply: (profile) => profile, groupKey, at }
 *   undo, redo
 *   save-started
 *   save-succeeded { savedProfile }
 *   save-failed   { message, failedProfile }
 *   retry-save
 *   external-change
 * @returns {object} next state
 */
function profileReducer(state, action) {
    switch (action.type) {
        case "loaded":
            return {
                ...state,
                status: "ready",
                profile: action.profile,
                savedProfile: action.profile
            }
        case "load-failed":
            return {
                ...state,
                status: action.status,
                message: action.message,
                damagedRecords: action.records ?? null
            }
        case "edit": {
            if (state.status !== "ready") return state
            const changed = action.apply(state.profile)
            if (changed === state.profile) return state
            const isSameTyping = action.groupKey && state.lastEdit?.groupKey === action.groupKey && action.at - state.lastEdit.at < GROUP_WINDOW_MS
            return {
                ...state,
                profile: {
                    ...changed,
                    updatedAt: action.at
                },
                past: isSameTyping ? state.past : [...state.past, state.profile].slice(-MAX_HISTORY),
                future: [],
                lastEdit: {
                    groupKey: action.groupKey ?? null,
                    at: action.at
                }
            }
        }
        case "undo":
            if (state.past.length === 0) return state
            return {
                ...state,
                profile: state.past[state.past.length - 1],
                past: state.past.slice(0, -1),
                future: [state.profile, ...state.future],
                lastEdit: null
            }
        case "redo":
            if (state.future.length === 0) return state
            return {
                ...state,
                profile: state.future[0],
                past: [...state.past, state.profile].slice(-MAX_HISTORY),
                future: state.future.slice(1),
                lastEdit: null
            }
        case "save-started":
            return {
                ...state,
                isSaving: true
            }
        case "save-succeeded":
            return {
                ...state,
                isSaving: false,
                saveError: "",
                failedProfile: null,
                savedProfile: action.savedProfile
            }
        case "save-failed":
            return {
                ...state,
                isSaving: false,
                saveError: action.message,
                failedProfile: action.failedProfile
            }
        case "retry-save":
            return {
                ...state,
                failedProfile: null
            }
        case "external-change":
            return {
                ...state,
                externalChange: true
            }
        default:
            return state
    }
}

export { 
    profileReducer, 
    createInitialState, 
    MAX_HISTORY, 
    GROUP_WINDOW_MS
}
