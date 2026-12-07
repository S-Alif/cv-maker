/**
 * persistence.js
 * asks the browser not to evict our data (Safari and others can clear storage of sites
 * the person has not visited for a while) and reports how much space is used.
 */

/**
 * asks for persistent storage. safe to call on every start, browsers may refuse silently.
 * @returns {Promise<boolean>} true when storage is persistent
 */
async function requestPersistentStorage() {
    if (!navigator.storage?.persist) return false
    return (await navigator.storage.persisted()) || navigator.storage.persist()
}

/**
 * numbers for the Settings page
 * @returns {Promise<{ isPersistent: boolean, usageBytes: number | null, quotaBytes: number | null }>}
 */
async function getStorageStatus() {
    const isPersistent = (await navigator.storage?.persisted?.()) ?? false
    const estimate = (await navigator.storage?.estimate?.()) ?? {}
    return {
        isPersistent,
        usageBytes: estimate.usage ?? null,
        quotaBytes: estimate.quota ?? null
    }
}

export { requestPersistentStorage, getStorageStatus }
