/**
 * backup-schema.js
 * shape of the backup file: the whole profile, CVs, templates and photos in one json file.
 * everything read from a file goes through this schema before anything is replaced.
 */
import { z } from "zod"
import { BACKUP_APP_TAG } from "../constants/STORAGE.js"
import { backupImageSchema } from "./image-schema.js"
import { cvSchema } from "./cv-schema.js"
import { profileSchema } from "./profile-schema.js"
import { templateSchema } from "./template-schema.js"
import { timestamp } from "./shared-schema.js"

// the backup file, schemaVersion is checked separately so a newer file gets a clear message
const backupSchema = z.object({
    app: z.literal(BACKUP_APP_TAG),
    schemaVersion: z.number().int().positive(),
    exportedAt: timestamp,
    profile: profileSchema.nullable(),
    cvs: z.array(cvSchema).max(500),
    templates: z.array(templateSchema).max(200),
    images: z.array(backupImageSchema).max(500)
})

export { backupSchema }
