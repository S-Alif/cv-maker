/**
 * base64.js
 * converts images between Blob (how they are stored) and base64 text (how they travel in a backup file).
 */

// bytes converted per step, keeps String.fromCharCode away from argument limits
const CHUNK_SIZE = 0x8000

/**
 * @param {Blob} blob - image data
 * @returns {Promise<string>} base64 text without a data: prefix
 */
async function blobToBase64(blob) {
    const bytes = new Uint8Array(await blob.arrayBuffer())
    let binary = ""
    for (let start = 0; start < bytes.length; start += CHUNK_SIZE) {
        binary += String.fromCharCode(...bytes.subarray(start, start + CHUNK_SIZE))
    }
    return btoa(binary)
}

/**
 * @param {string} base64 - base64 text without a data: prefix
 * @param {string} mimeType - for example "image/png"
 * @returns {Blob}
 */
function base64ToBlob(base64, mimeType) {
    const binary = atob(base64)
    const bytes = new Uint8Array(binary.length)
    for (let index = 0; index < binary.length; index++) {
        bytes[index] = binary.charCodeAt(index)
    }
    return new Blob([bytes], { type: mimeType })
}

export { blobToBase64, base64ToBlob }
