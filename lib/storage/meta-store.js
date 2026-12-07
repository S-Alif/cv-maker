/**
 * meta-store.js
 * small app facts such as the last backup time, stored by key.
 * keys are listed in META_KEYS.
 */
import { STORE_NAMES } from "../constants/STORAGE.js"
import { getDb } from "./db.js"
import { withStorage } from "./with-storage.js"

/**
 * @param {string} key - one of META_KEYS
 * @returns {Promise<any>} the saved value, undefined when never saved
 */
const getMeta = withStorage(async (key) => (await getDb()).get(STORE_NAMES.meta, key))

/**
 * @param {string} key - one of META_KEYS
 * @param {any} value - any structured clonable value
 */
const setMeta = withStorage(async (key, value) => {
    await (await getDb()).put(STORE_NAMES.meta, value, key)
})

export { getMeta, setMeta }
