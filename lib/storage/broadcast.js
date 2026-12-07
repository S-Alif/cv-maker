/**
 * broadcast.js
 * tells other open tabs when this tab saved something, so the app can ask them to reload
 * instead of letting two tabs overwrite each other. a tab never hears its own messages.
 */

// name of the shared channel
const CHANNEL_NAME = "cv-maker-storage"

// created on first use, null when the browser has no BroadcastChannel
let channel = null

/**
 * @returns {BroadcastChannel | null}
 */
function getChannel() {
    if (typeof BroadcastChannel === "undefined") return null
    channel ??= new BroadcastChannel(CHANNEL_NAME)
    return channel
}

/**
 * tells other tabs that a store changed
 * @param {string} storeName - one of STORE_NAMES
 */
function announceChange(storeName) {
    getChannel()?.postMessage(storeName)
}

/**
 * runs a callback when another tab saves
 * @param {(storeName: string) => void} callback
 * @returns {() => void} call it to stop listening
 */
function subscribeToChanges(callback) {
    const activeChannel = getChannel()
    if (!activeChannel) return () => {}
    const listener = (event) => callback(event.data)
    activeChannel.addEventListener("message", listener)
    return () => activeChannel.removeEventListener("message", listener)
}

export { announceChange, subscribeToChanges }
