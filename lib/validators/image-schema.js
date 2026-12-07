/**
 * image-schema.js
 * shape of a stored photo and of a photo inside a backup file.
 * a device photo keeps a resized copy as a Blob. a link photo keeps only the https url
 * when saving a copy was not possible (blob is null).
 */
import { z } from "zod"
import { isSafeUrl } from "../utils/safe-url.js"
import { idSchema, timestamp } from "./shared-schema.js"

// fields shared by the stored record and the backup record
const imageMetaShape = {
    id: idSchema,
    mimeType: z.enum(["image/jpeg", "image/png", "image/webp"]),
    width: z.number().int().positive().max(20000),
    height: z.number().int().positive().max(20000),
    source: z.enum(["device", "link"]),
    sourceUrl: z
        .string()
        .max(2000)
        .refine((value) => value === "" || isSafeUrl(value, ["https:"]), "Image link must start with https")
        .default(""),
    createdAt: timestamp
}

// a photo as saved in the images store
const storedImageSchema = z
    .object({
        ...imageMetaShape,
        blob: z.instanceof(Blob).nullable().default(null)
    })
    .refine((image) => image.blob !== null || image.sourceUrl !== "", "A photo needs image data or a link")

// a photo as written in a backup file, data is base64 text
const backupImageSchema = z
    .object({
        ...imageMetaShape,
        dataBase64: z.string().max(20_000_000).nullable().default(null)
    })
    .refine((image) => image.dataBase64 !== null || image.sourceUrl !== "", "A photo needs image data or a link")

export { storedImageSchema, backupImageSchema }
