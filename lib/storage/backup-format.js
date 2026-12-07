/**
 * backup-format.js
 * pure functions for the backup file: build the text, read and check it, summarize it.
 * no database access here, so all of it can be tested in node.
 */
import { BACKUP_APP_TAG, MAX_BACKUP_CHARS, SCHEMA_VERSION } from "../constants/STORAGE.js"
import { backupSchema } from "../validators/backup-schema.js"
import { base64ToBlob, blobToBase64 } from "../utils/base64.js"

/**
 * builds the backup file text from stored data
 * @param {{ profile: object | null, cvs: object[], templates: object[], images: object[] }} data - images still hold Blobs
 * @param {number} [exportedAt] - time of export in milliseconds
 * @returns {Promise<string>} json text
 */
async function buildBackupText(data, exportedAt = Date.now()) {
    const images = []
    for (const { blob, ...meta } of data.images) {
        images.push({
            ...meta,
            dataBase64: blob ? await blobToBase64(blob) : null
        })
    }
    return JSON.stringify({
        app: BACKUP_APP_TAG,
        schemaVersion: SCHEMA_VERSION,
        exportedAt,
        profile: data.profile,
        cvs: data.cvs,
        templates: data.templates,
        images
    })
}

/**
 * reads and checks backup text. nothing is saved here.
 * warnings list photos that CVs point to but the file does not contain.
 * @param {string} text - content of the chosen file
 * @returns {{ ok: true, backup: object, warnings: string[] } | { ok: false, error: string }}
 */
function parseBackupText(text) {
    if (text.length > MAX_BACKUP_CHARS) {
        return {
            ok: false,
            error: "This file is too large to be a backup from this app."
        }
    }
    let parsed
    try {
        parsed = JSON.parse(text)
    } catch {
        return {
            ok: false,
            error: "This file is not valid JSON."
        }
    }
    if (parsed?.app !== BACKUP_APP_TAG) {
        return {
            ok: false,
            error: "This file is not a backup from this app."
        }
    }
    if (parsed.schemaVersion > SCHEMA_VERSION) {
        return {
            ok: false,
            error: "This backup was made by a newer version of the app. Update the app and try again."
        }
    }
    const result = backupSchema.safeParse(parsed)
    if (!result.success) {
        const issue = result.error.issues[0]
        return {
            ok: false,
            error: `The backup is damaged at ${issue.path.join(".") || "the top level"}: ${issue.message}`
        }
    }
    return {
        ok: true,
        backup: result.data,
        warnings: findMissingImageWarnings(result.data)
    }
}

/**
 * photos referenced by the profile or by CVs that are not in the file
 * @param {object} backup - checked backup
 * @returns {string[]}
 */
function findMissingImageWarnings(backup) {
    const imageIds = new Set(backup.images.map((image) => image.id))
    const referencedIds = [
        backup.profile?.defaultPhotoId,
        ...backup.cvs.map((cv) => cv.photo.imageId)
    ].filter(Boolean)
    const missingCount = new Set(referencedIds.filter((id) => !imageIds.has(id))).size
    return missingCount === 0 ? [] : [`${missingCount} photo(s) used by your CVs are not in this file.`]
}

/**
 * counts shown to the person before a restore replaces their data
 * @param {object} backup - checked backup
 * @returns {{ exportedAt: number, hasProfile: boolean, cvCount: number, fixedCopyCount: number, templateCount: number, imageCount: number }}
 */
function summarizeBackup(backup) {
    return {
        exportedAt: backup.exportedAt,
        hasProfile: backup.profile !== null,
        cvCount: backup.cvs.length,
        fixedCopyCount: backup.cvs.filter((cv) => cv.isFixed).length,
        templateCount: backup.templates.length,
        imageCount: backup.images.length
    }
}

/**
 * converts backup photos back to stored photos (base64 to Blob)
 * @param {object[]} backupImages - images from a checked backup
 * @returns {object[]} images ready for the images store
 */
function toStoredImages(backupImages) {
    return backupImages.map(({ dataBase64, ...meta }) => ({
        ...meta,
        blob: dataBase64 === null ? null : base64ToBlob(dataBase64, meta.mimeType)
    }))
}

export { buildBackupText, parseBackupText, summarizeBackup, toStoredImages }
