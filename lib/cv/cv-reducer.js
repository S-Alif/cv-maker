/**
 * cv-reducer.js
 * the state of one CV being edited: the CV, undo and redo history, and save status.
 * pure, used with useReducer in components/cvs/cv-provider.jsx. it follows the same rules as
 * lib/profile/profile-reducer.js, and undo covers changes to the CV only.
 *
 * state fields
 *   status         : "loading", "ready", "notfound", "damaged" or "error"
 *   cv             : the CV being edited
 *   savedCv        : the last CV written to the browser. cv !== savedCv means unsaved changes
 *   past, future   : undo and redo history, up to MAX_HISTORY steps
 *   lastEdit       : { groupKey, at } of the latest edit, used to join typing into one undo step
 *   isSaving       : a save is running
 *   saveError      : message of the last failed save, empty when fine
 *   failedCv       : the CV that failed to save, so it is not retried in a loop
 *   message        : text for the "damaged" and "error" statuses
 *   externalChange : another tab saved CVs
 */
import { GROUP_WINDOW_MS, MAX_HISTORY } from "../profile/profile-reducer.js"

/**
 * @returns {object} the state before the CV is loaded
 */
function createInitialCvState() {
    return {
        status: "loading",
        cv: null,
        savedCv: null,
        past: [],
        future: [],
        lastEdit: null,
        isSaving: false,
        saveError: "",
        failedCv: null,
        message: "",
        externalChange: false
    }
}

/**
 * @param {object} state
 * @param {object} action - `type` plus the fields each case reads
 *   loaded         { cv }
 *   load-failed    { status, message }
 *   edit           { apply: (cv) => cv, groupKey, at }
 *   undo, redo
 *   save-started
 *   save-succeeded { savedCv }
 *   save-failed    { message, failedCv }
 *   retry-save
 *   external-change
 * @returns {object} next state
 */
function cvReducer(state, action) {
    switch (action.type) {
        case "loaded":
            return {
                ...state,
                status: "ready",
                cv: action.cv,
                savedCv: action.cv
            }
        case "load-failed":
            return {
                ...state,
                status: action.status,
                message: action.message
            }
        case "edit": {
            if (state.status !== "ready") return state
            const changed = action.apply(state.cv)
            if (changed === state.cv) return state
            const isSameTyping = action.groupKey && state.lastEdit?.groupKey === action.groupKey && action.at - state.lastEdit.at < GROUP_WINDOW_MS
            return {
                ...state,
                cv: {
                    ...changed,
                    updatedAt: action.at
                },
                past: isSameTyping ? state.past : [...state.past, state.cv].slice(-MAX_HISTORY),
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
                cv: state.past[state.past.length - 1],
                past: state.past.slice(0, -1),
                future: [state.cv, ...state.future],
                lastEdit: null
            }
        case "redo":
            if (state.future.length === 0) return state
            return {
                ...state,
                cv: state.future[0],
                past: [...state.past, state.cv].slice(-MAX_HISTORY),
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
                failedCv: null,
                savedCv: action.savedCv
            }
        case "save-failed":
            return {
                ...state,
                isSaving: false,
                saveError: action.message,
                failedCv: action.failedCv
            }
        case "retry-save":
            return {
                ...state,
                failedCv: null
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

export { cvReducer, createInitialCvState }
