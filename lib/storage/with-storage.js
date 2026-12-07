/**
 * with-storage.js
 * one error type and one wrapper for every storage call, so no store function repeats try/catch.
 * the app shows `error.message` to the person and keeps their work on screen.
 */

// friendly messages for each failure kind
const MESSAGES = {
    quota: "Your browser storage is full. Your work is still on screen. Export a backup and free some space.",
    unavailable: "This browser is not allowing saving right now (private mode or blocked site data). Your work is still on screen.",
    damaged: "Some saved data could not be read. Nothing was changed. You can download the raw data from Settings.",
    invalid: "Some of the data is not valid and was not saved.",
    unknown: "Saving failed for an unknown reason. Your work is still on screen."
}

/**
 * error thrown by every storage function
 * code is one of "quota", "unavailable", "damaged", "invalid", "unknown"
 * details can hold the raw records of a "damaged" error so they can be offered for download
 */
class StorageError extends Error {
    /**
     * @param {"quota" | "unavailable" | "damaged" | "invalid" | "unknown"} code
     * @param {unknown} [details] - extra data such as raw damaged records
     */
    constructor(code, details = null) {
        super(MESSAGES[code])
        this.name = "StorageError"
        this.code = code
        this.details = details
    }
}

/**
 * turns any thrown value into a StorageError
 * @param {unknown} error
 * @returns {StorageError}
 */
function toStorageError(error) {
    if (error instanceof StorageError) return error
    if (error?.name === "QuotaExceededError") return new StorageError("quota")
    if (error?.name === "ZodError") return new StorageError("invalid", error.issues)
    if (["InvalidStateError", "SecurityError", "UnknownError"].includes(error?.name)) {
        return new StorageError("unavailable")
    }
    return new StorageError("unknown", error)
}

/**
 * wraps an async storage function so every failure becomes a StorageError
 * @template {(...args: any[]) => Promise<any>} T
 * @param {T} operation
 * @returns {T}
 */
function withStorage(operation) {
    return async (...args) => {
        try {
            return await operation(...args)
        } catch (error) {
            throw toStorageError(error)
        }
    }
}

export { StorageError, withStorage }
