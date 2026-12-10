/**
 * image-resize.js
 * browser only. shrinks a photo chosen from the device before it is saved, so the stored copy is small
 * and the original file (which may hold a camera location) is never kept.
 */

// longest side of the saved photo in pixels, enough for a 60 mm photo at print quality
const MAX_SIDE_PX = 800

// largest file accepted before shrinking
const MAX_FILE_BYTES = 15 * 1024 * 1024

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"]

/**
 * @param {File} file - a file picked by the person
 * @returns {Promise<{ blob: Blob, width: number, height: number, mimeType: "image/jpeg" }>}
 * @throws {Error} with a message that can be shown to the person
 */
async function resizePhoto(file) {
    if (!ALLOWED_TYPES.includes(file.type)) throw new Error("Choose a JPG, PNG or WebP photo.")
    if (file.size > MAX_FILE_BYTES) throw new Error("This photo is larger than 15 MB. Choose a smaller one.")
    let bitmap
    try {
        bitmap = await createImageBitmap(file)
    } catch {
        throw new Error("This photo could not be read. Try another file.")
    }
    const scale = Math.min(1, MAX_SIDE_PX / Math.max(bitmap.width, bitmap.height))
    const width = Math.round(bitmap.width * scale)
    const height = Math.round(bitmap.height * scale)
    const canvas = document.createElement("canvas")
    canvas.width = width
    canvas.height = height
    const context = canvas.getContext("2d")
    // white behind transparent areas, because jpeg has no transparency
    context.fillStyle = "#FFFFFF"
    context.fillRect(0, 0, width, height)
    context.drawImage(bitmap, 0, 0, width, height)
    bitmap.close()
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.86))
    if (!blob) throw new Error("This photo could not be prepared. Try another file.")
    return {
        blob,
        width,
        height,
        mimeType: "image/jpeg"
    }
}

export { resizePhoto, MAX_SIDE_PX, MAX_FILE_BYTES }
