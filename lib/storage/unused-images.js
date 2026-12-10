/**
 * unused-images.js
 * finds saved photos that nothing points to any more (a replaced or removed photo stays in the
 * images store). pure function, no database access.
 */

/**
 * @param {object | null} profile - the master profile
 * @param {object[]} cvs - every CV
 * @param {{ id: string }[]} images - every saved photo
 * @returns {string[]} ids of photos that are not the profile default, not used by a CV and not used by a fixed copy's snapshot
 */
function findUnusedImageIds(profile, cvs, images) {
    const usedIds = new Set(
        [profile?.defaultPhotoId, ...cvs.flatMap((cv) => [cv.photo.imageId, cv.snapshot?.defaultPhotoId])].filter(Boolean)
    )
    return images.filter((image) => !usedIds.has(image.id)).map((image) => image.id)
}

export { findUnusedImageIds }
