/**
 * template-schema.js
 * shape of a template the person saved themselves. built in templates live in code.
 * a template holds layout, style and default columns by section type, never content or order.
 */
import { z } from "zod"
import { idSchema, shortText, timestamp } from "./shared-schema.js"

// one style setting value, kept loose here and checked when the template is applied
const styleValue = z.union([z.string().max(100), z.number(), z.boolean()])

// a saved template
const templateSchema = z.object({
    id: idSchema,
    name: shortText.min(1),
    type: z.enum(["ats", "designed"]),
    baseLayout: shortText.min(1),
    columnDefaults: z.record(z.string().max(100), z.enum(["main", "side"])).default(() => ({})),
    style: z.record(z.string().max(40), styleValue).default(() => ({})),
    createdAt: timestamp
})

export { templateSchema }
