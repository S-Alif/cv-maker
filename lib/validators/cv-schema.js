/**
 * cv-schema.js
 * shape of one saved CV. a CV stores choices that point into the master profile
 * (which sections, which entries, in what order and column) plus per-CV text overrides,
 * photo options and style. the preview is built by combining the CV with the profile.
 * a fixed copy also holds `snapshot`, a full copy of the profile, and never follows later profile edits.
 */
import { z } from "zod"
import { MAX_ENTRIES, hexColor, idSchema, shortText, timestamp } from "./shared-schema.js"
import { profileSchema } from "./profile-schema.js"

// look and page settings, every field has a default so `styleSchema.parse({})` gives the default style
const styleSchema = z.object({
    accentColor: hexColor.default("#1F5C46"),
    // kept so older CVs and backups still load. templates carry their own fonts and ignore these
    headingFont: shortText.default("Fraunces"),
    bodyFont: shortText.default("Source Sans 3"),
    pageSize: z.enum(["A4", "Letter"]).default("A4"),
    marginMm: z.number().min(5).max(40).default(16),
    fontSizePt: z.number().min(8).max(14).default(9.5),
    lineSpacing: z.number().min(1).max(2).default(1.4),
    sideColumnPercent: z.number().min(25).max(45).default(34),
    fitToOnePage: z.boolean().default(false)
})

// photo options for this CV, every field has a default
const photoSchema = z.object({
    isHidden: z.boolean().default(false),
    imageId: idSchema.nullable().default(null),
    shape: z.enum(["circle", "square", "rounded", "arch"]).default("rounded"),
    sizeMm: z.number().min(15).max(60).default(32),
    cropXPercent: z.number().min(0).max(100).default(50),
    cropYPercent: z.number().min(0).max(100).default(50)
})

// one section placed in a CV
const cvSectionSchema = z.object({
    sectionId: idSchema,
    column: z.enum(["main", "side"]).default("main"),
    isHidden: z.boolean().default(false),
    titleOverride: shortText.nullable().default(null),
    entryIds: z.array(idSchema).max(MAX_ENTRIES).default(() => [])
})

// per-CV text changes: entry id, then field name, then the replacement text
const overridesSchema = z.record(idSchema, z.record(z.string().max(40), z.string().max(10000)))

// one saved CV
const cvSchema = z
    .object({
        id: idSchema,
        name: shortText.min(1),
        isFixed: z.boolean().default(false),
        fixedAt: timestamp.nullable().default(null),
        createdAt: timestamp,
        updatedAt: timestamp,
        templateId: idSchema,
        sections: z.array(cvSectionSchema).max(60).default(() => []),
        overrides: overridesSchema.default(() => ({})),
        photo: photoSchema,
        style: styleSchema,
        snapshot: profileSchema.nullable().default(null)
    })
    .refine((cv) => cv.isFixed === (cv.snapshot !== null), "A fixed copy needs a snapshot and a linked CV must not have one")

// ready made defaults for creating a CV
const defaultStyle = styleSchema.parse({})
const defaultPhoto = photoSchema.parse({})

export { cvSchema, cvSectionSchema, styleSchema, photoSchema, defaultStyle, defaultPhoto }
