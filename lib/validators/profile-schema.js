/**
 * profile-schema.js
 * shape of the master profile: everything a person enters once.
 * one profile exists per browser, stored under the id "main".
 * built in sections are arrays named after SECTION_TYPES ids (experience, skills, ...).
 * custom sections hold their own entries.
 */
import { z } from "zod"
import { CUSTOM_SECTION_KINDS, SECTION_TYPES } from "../constants/SECTION_TYPES.js"
import { PROFILE_ID } from "../constants/STORAGE.js"
import { MAX_ENTRIES, idSchema, linkText, longText, shortText, timestamp } from "./shared-schema.js"

// a title and a block of text, used by summary versions and paragraph or bullet custom sections
const textEntrySchema = z.object({
    id: idSchema,
    title: shortText.default(""),
    text: longText.default("")
})

// a dated item such as a job, a degree or a project
const datedEntrySchema = z.object({
    id: idSchema,
    title: shortText.default(""),
    subtitle: shortText.default(""),
    location: shortText.default(""),
    startDate: shortText.default(""),
    endDate: shortText.default(""),
    description: longText.default(""),
    link: linkText.default("")
})

// a label and a value, used by skills, languages and personal information fields.
// level is a skill level from 1 to 4, 0 means none. only the skills form shows it.
const pairEntrySchema = z.object({
    id: idSchema,
    label: shortText.default(""),
    value: shortText.default(""),
    level: z.number().int().min(0).max(4).default(0)
})

// entry schema for each entry kind in SECTION_TYPES
const entrySchemaByKind = {
    text: textEntrySchema,
    dated: datedEntrySchema,
    pair: pairEntrySchema
}

// one array per built in section, all optional and empty by default
const builtInSections = Object.fromEntries(
    SECTION_TYPES.map((sectionType) => [
        sectionType.id,
        z.array(entrySchemaByKind[sectionType.kind]).max(MAX_ENTRIES).default(() => [])
    ])
)

// a section the person added themselves, its kind decides the entry shape
const customSectionSchema = z.discriminatedUnion(
    "kind",
    Object.entries(CUSTOM_SECTION_KINDS).map(([kind, entryKind]) =>
        z.object({
            id: idSchema,
            title: shortText,
            kind: z.literal(kind),
            entries: z.array(entrySchemaByKind[entryKind]).max(MAX_ENTRIES).default(() => [])
        })
    )
)

// the whole master profile
const profileSchema = z.object({
    id: z.literal(PROFILE_ID),
    updatedAt: timestamp,
    defaultPhotoId: idSchema.nullable().default(null),
    ...builtInSections,
    customSections: z.array(customSectionSchema).max(50).default(() => [])
})

/**
 * creates an empty, valid profile
 * @returns {z.infer<typeof profileSchema>}
 */
function createEmptyProfile() {
    return profileSchema.parse({
        id: PROFILE_ID,
        updatedAt: Date.now()
    })
}

export {
    profileSchema,
    entrySchemaByKind,
    textEntrySchema,
    datedEntrySchema,
    pairEntrySchema,
    customSectionSchema,
    createEmptyProfile
}
