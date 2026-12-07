/**
 * collection-store.js
 * builds list, get, put, remove and clear functions for one object store.
 * data is checked with the store's schema on the way in and on the way out.
 * saved data that fails the check is never overwritten or deleted by this file.
 */
import { getDb } from "./db.js"
import { announceChange } from "./broadcast.js"
import { StorageError, withStorage } from "./with-storage.js"

/**
 * @param {string} storeName - one of STORE_NAMES
 * @param {import("zod").ZodType} schema - schema for one record
 */
function createCollectionStore(storeName, schema) {
    return {
        /**
         * every readable record. records that fail the schema are returned in `damaged`, untouched.
         * @returns {Promise<{ items: any[], damaged: any[] }>}
         */
        list: withStorage(async () => {
            const records = await (await getDb()).getAll(storeName)
            const items = []
            const damaged = []
            for (const record of records) {
                const result = schema.safeParse(record)
                if (result.success) items.push(result.data)
                else damaged.push(record)
            }
            return { items, damaged }
        }),

        /**
         * one record by id, null when missing. a damaged record throws a "damaged" StorageError.
         * @param {string} id
         */
        get: withStorage(async (id) => {
            const record = await (await getDb()).get(storeName, id)
            if (record === undefined) return null
            const result = schema.safeParse(record)
            if (!result.success) throw new StorageError("damaged", [record])
            return result.data
        }),

        /**
         * checks and saves one record, then tells other tabs
         * @param {unknown} record
         */
        put: withStorage(async (record) => {
            const checked = schema.parse(record)
            await (await getDb()).put(storeName, checked)
            announceChange(storeName)
            return checked
        }),

        /**
         * deletes one record
         * @param {string} id
         */
        remove: withStorage(async (id) => {
            await (await getDb()).delete(storeName, id)
            announceChange(storeName)
        }),

        /**
         * deletes every record in this store
         */
        clear: withStorage(async () => {
            await (await getDb()).clear(storeName)
            announceChange(storeName)
        })
    }
}

export { createCollectionStore }
