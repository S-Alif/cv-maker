/**
 * db.js
 * opens the indexeddb database once and creates the stores on first run.
 * every other storage file gets the database through getDb().
 */
import { openDB } from "idb"
import { DB_NAME, DB_VERSION, STORE_NAMES } from "../constants/STORAGE.js"
import { StorageError, withStorage } from "./with-storage.js"

// the open database, created on the first call
let dbPromise = null

/**
 * creates every object store. records use their `id` field as key, meta uses its own keys.
 * @param {import("idb").IDBPDatabase} db
 */
function createStores(db) {
    for (const storeName of [STORE_NAMES.profile, STORE_NAMES.cvs, STORE_NAMES.templates, STORE_NAMES.images]) {
        db.createObjectStore(storeName, { keyPath: "id" })
    }
    db.createObjectStore(STORE_NAMES.meta)
}

/**
 * returns the open database, opening it if needed
 * @returns {Promise<import("idb").IDBPDatabase>}
 */
async function getDb() {
    if (typeof indexedDB === "undefined") throw new StorageError("unavailable")
    dbPromise ??= openDB(DB_NAME, DB_VERSION, { upgrade: createStores }).catch((error) => {
        // allow another try on the next call
        dbPromise = null
        throw error
    })
    return dbPromise
}

/**
 * removes everything this app saved in the browser: profile, CVs, templates, photos and meta
 * @returns {Promise<void>}
 */
const deleteAllData = withStorage(async () => {
    const db = await getDb()
    const storeNames = Object.values(STORE_NAMES)
    const transaction = db.transaction(storeNames, "readwrite")
    await Promise.all([...storeNames.map((storeName) => transaction.objectStore(storeName).clear()), transaction.done])
})

export { getDb, deleteAllData }
