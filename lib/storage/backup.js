/**
 * backup.js
 * export and restore against the real database.
 * restore replaces everything in one transaction, so a failure leaves the old data untouched.
 * the file format logic lives in backup-format.js.
 */
import { META_KEYS, STORE_NAMES } from "../constants/STORAGE.js"
import { buildBackupText, toStoredImages } from "./backup-format.js"
import { announceChange } from "./broadcast.js"
import { getDb } from "./db.js"
import { setMeta } from "./meta-store.js"
import { withStorage } from "./with-storage.js"

// stores replaced by a restore, meta is kept
const DATA_STORES = [STORE_NAMES.profile, STORE_NAMES.cvs, STORE_NAMES.templates, STORE_NAMES.images]

/**
 * reads every store without checking it, so damaged data can still be downloaded
 * @returns {Promise<object>} all raw records by store
 */
const readRawData = withStorage(async () => {
    const db = await getDb()
    return {
        profile: await db.getAll(STORE_NAMES.profile),
        cvs: await db.getAll(STORE_NAMES.cvs),
        templates: await db.getAll(STORE_NAMES.templates),
        images: await db.getAll(STORE_NAMES.images)
    }
})

/**
 * builds the backup file and records the backup time
 * @returns {Promise<{ filename: string, text: string }>}
 */
const exportBackup = withStorage(async () => {
    const raw = await readRawData()
    const now = Date.now()
    const text = await buildBackupText(
        {
            profile: raw.profile[0] ?? null,
            cvs: raw.cvs,
            templates: raw.templates,
            images: raw.images
        },
        now
    )
    await setMeta(META_KEYS.lastBackupAt, now)
    return {
        filename: `cv-maker-backup-${new Date(now).toISOString().slice(0, 10)}.json`,
        text
    }
})

/**
 * the raw, unchecked data as json text, for the "download raw data" option when saved data is damaged.
 * photos are left out because they cannot be written as text without being checked first.
 * @returns {Promise<string>}
 */
const exportRawDataText = withStorage(async () => {
    const raw = await readRawData()
    return JSON.stringify({
        profile: raw.profile,
        cvs: raw.cvs,
        templates: raw.templates
    })
})

/**
 * replaces all saved data with a checked backup, all or nothing
 * @param {object} backup - the `backup` from parseBackupText
 * @returns {Promise<void>}
 */
const restoreBackup = withStorage(async (backup) => {
    // convert photos before the transaction starts, a transaction closes when awaiting anything else
    const images = toStoredImages(backup.images)
    const db = await getDb()
    const transaction = db.transaction(DATA_STORES, "readwrite")
    const writes = DATA_STORES.map((storeName) => transaction.objectStore(storeName).clear())
    if (backup.profile) writes.push(transaction.objectStore(STORE_NAMES.profile).put(backup.profile))
    backup.cvs.forEach((cv) => writes.push(transaction.objectStore(STORE_NAMES.cvs).put(cv)))
    backup.templates.forEach((template) => writes.push(transaction.objectStore(STORE_NAMES.templates).put(template)))
    images.forEach((image) => writes.push(transaction.objectStore(STORE_NAMES.images).put(image)))
    await Promise.all([...writes, transaction.done])
    DATA_STORES.forEach(announceChange)
})

export { exportBackup, exportRawDataText, restoreBackup }
