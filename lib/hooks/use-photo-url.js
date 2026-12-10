/**
 * use-photo-url.js
 * hook that loads a saved photo and returns an address the browser can draw.
 * a saved copy becomes a temporary object address (released when no longer needed),
 * a photo that only has a link returns that link. returns "" while loading or when there is no photo.
 */
import { useEffect, useState } from "react"
import { imageStore } from "../storage/stores.js"

/**
 * @param {string | null} imageId - id in the images store
 * @returns {string}
 */
export function usePhotoUrl(imageId) {
    const [url, setUrl] = useState("")

    useEffect(() => {
        if (!imageId) {
            setUrl("")
            return
        }
        let isCurrent = true
        let objectUrl = ""
        imageStore
            .get(imageId)
            .then((image) => {
                if (!isCurrent || !image) return
                if (image.blob) {
                    objectUrl = URL.createObjectURL(image.blob)
                    setUrl(objectUrl)
                } else {
                    setUrl(image.sourceUrl)
                }
            })
            .catch(() => {
                // a missing or damaged photo means the CV is drawn without one
                if (isCurrent) setUrl("")
            })
        return () => {
            isCurrent = false
            if (objectUrl) URL.revokeObjectURL(objectUrl)
        }
    }, [imageId])

    return url
}
