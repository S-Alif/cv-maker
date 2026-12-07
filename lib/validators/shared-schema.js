/**
 * shared-schema.js
 * building blocks reused by every schema: ids, bounded text, safe links, colors, timestamps.
 * the length limits protect the browser from huge or hostile imported files.
 */
import { z } from "zod"
import { isSafeUrl } from "../utils/safe-url.js"

// most entries one section can hold
const MAX_ENTRIES = 200

// short single line text: names, titles, dates, labels
const shortText = z.string().max(300)

// long text: descriptions and summaries, paragraphs and bullet lines
const longText = z.string().max(10000)

// record id, a uuid in practice
const idSchema = z.string().min(1).max(100)

// milliseconds since 1970
const timestamp = z.number().int().nonnegative()

// six digit hex color such as #1F5C46
const hexColor = z.string().regex(/^#[0-9A-Fa-f]{6}$/)

// a link field, empty or a url with an allowed protocol
const linkText = z
    .string()
    .max(2000)
    .refine((value) => value === "" || isSafeUrl(value), "Link must start with https, http, mailto or tel")

export { 
    MAX_ENTRIES, 
    shortText, 
    longText, 
    idSchema, 
    timestamp, 
    hexColor, 
    linkText 
}
