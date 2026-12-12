// tests for the document templates draw, the color helper and the template edits
import test from "node:test"
import assert from "node:assert/strict"
import { setPageSize, setTemplate } from "../lib/cv/cv-edits.js"
import { buildCvDocument, formatDates, getContactHref, parseBlocks, toLevel } from "../lib/cv/cv-document.js"
import { createCv, createFixedCopy } from "../lib/cv/cv-factory.js"
import { setOverride, setSectionHidden } from "../lib/cv/cv-edits.js"
import { createExampleProfile } from "../lib/profile/example-profile.js"
import { addEntry, updateEntryField } from "../lib/profile/profile-edits.js"
import { pickReadableColor } from "../lib/utils/color.js"

const profile = createExampleProfile()
const cv = createCv(profile, { id: "cv1", name: "Test", startingPointId: "experienced", now: 1 })

test("parseBlocks groups bullets and keeps paragraphs", () => {
    assert.deepEqual(parseBlocks("Intro\n- one\n- two\n\nOutro"), [
        { type: "paragraph", text: "Intro" },
        { type: "bullets", items: ["one", "two"] },
        { type: "paragraph", text: "Outro" }
    ])
    assert.deepEqual(parseBlocks(""), [])
})

test("formatDates handles range, single and none", () => {
    assert.equal(formatDates({ startDate: "2020", endDate: "2024" }, "range"), "2020 – 2024")
    assert.equal(formatDates({ startDate: "2020", endDate: "" }, "range"), "2020")
    assert.equal(formatDates({ startDate: "May 2020", endDate: "x" }, "single"), "May 2020")
    assert.equal(formatDates({ startDate: "2020", endDate: "2024" }, "none"), "")
})

test("contact links: email, safe url, and unsafe text", () => {
    assert.equal(getContactHref("a@b.com"), "mailto:a@b.com")
    assert.equal(getContactHref("https://example.com"), "https://example.com")
    assert.equal(getContactHref("javascript:alert(1)"), "")
    assert.equal(getContactHref("Dhaka"), "")
})

test("document header comes from labels and the rest become contacts", () => {
    const doc = buildCvDocument(cv, profile)
    assert.equal(doc.header.name, "Nadia Rahman")
    assert.equal(doc.header.headline, "Frontend developer")
    assert.deepEqual(doc.header.contacts.map((c) => c.value), ["nadia@example.com", "Dhaka", "+880 1700 000000", "nadia.example.com"])
    assert.equal(doc.header.contacts[0].href, "mailto:nadia@example.com")
})

test("document splits columns, drops personal, hidden and empty sections", () => {
    const doc = buildCvDocument(cv, profile)
    const ids = (sections) => sections.map((section) => section.id)
    assert.ok(ids(doc.main).includes("experience") && !ids(doc.main).includes("personal"))
    assert.ok(ids(doc.side).includes("skills"))
    const hidden = buildCvDocument(setSectionHidden(cv, "experience", true), profile)
    assert.ok(!ids(hidden.main).includes("experience"))
    const withBlank = addEntry(profile, "awards", "dated", {})
    assert.ok(!ids(buildCvDocument(cv, withBlank).main).includes("awards"))
})

test("summary entry hides its internal version name", () => {
    const summary = buildCvDocument(cv, profile).main.find((section) => section.id === "summary")
    assert.equal(summary.items[0].title, "")
    assert.ok(summary.items[0].blocks.length > 0)
})

test("overrides show in a linked document and a fixed copy ignores later profile edits", () => {
    const jobId = profile.experience[0].id
    const reworded = setOverride(cv, jobId, "title", "Lead developer")
    const job = (doc) => doc.main.find((section) => section.id === "experience").items[0]
    assert.equal(job(buildCvDocument(reworded, profile)).title, "Lead developer")
    const fixed = createFixedCopy(reworded, profile, { id: "f", name: "F", now: 2 })
    const changed = updateEntryField(profile, "experience", jobId, "title", "Changed later")
    assert.equal(job(buildCvDocument(fixed, changed)).title, "Lead developer")
    assert.equal(job(buildCvDocument(cv, changed)).title, "Changed later")
})

test("unsafe links never reach a document", () => {
    const jobId = profile.experience[0].id
    const bad = { ...profile, experience: profile.experience.map((job) => (job.id === jobId ? { ...job, link: "javascript:alert(1)" } : job)) }
    assert.equal(buildCvDocument(cv, bad).main.find((s) => s.id === "experience").items[0].link, "")
})

test("template and paper edits change only their field", () => {
    assert.equal(setTemplate(cv, "sidebar").templateId, "sidebar")
    assert.equal(setPageSize(cv, "Letter").style.pageSize, "Letter")
    assert.equal(setPageSize(cv, "Letter").style.accentColor, cv.style.accentColor)
})

test("readable text color picks white on dark and dark on light", () => {
    assert.equal(pickReadableColor("#1F5C46"), "#FFFFFF")
    assert.equal(pickReadableColor("#F5E6A8"), "#1A211D")
})

// style and photo
import { resetStyle, setPhotoField, setStyleField } from "../lib/cv/cv-edits.js"
import { getPhotoImageId } from "../lib/cv/cv-resolve.js"
import { setDefaultPhoto } from "../lib/profile/profile-edits.js"
import { createTheme } from "../lib/templates/template-theme.js"
import { FONT_STACKS } from "../lib/constants/TEMPLATE_FONTS.js"
import { cvSchema } from "../lib/validators/cv-schema.js"

test("style edits change one field, reset keeps the paper size", () => {
    const changed = setPageSize(setStyleField(cv, "accentColor", "#1E3A5F"), "Letter")
    assert.equal(changed.style.accentColor, "#1E3A5F")
    assert.equal(cv.style.accentColor, "#1F5C46")
    const reset = resetStyle(setStyleField(changed, "marginMm", 30))
    assert.equal(reset.style.marginMm, 16)
    assert.equal(reset.style.accentColor, "#1F5C46")
    assert.equal(reset.style.pageSize, "Letter")
    assert.ok(cvSchema.safeParse(reset).success)
})

test("photo shows in the document only with an address and not when hidden", () => {
    assert.equal(buildCvDocument(cv, profile).photo, null)
    const withPhoto = buildCvDocument(cv, profile, "blob:x").photo
    assert.equal(withPhoto.url, "blob:x")
    assert.equal(withPhoto.shape, "rounded")
    assert.equal("imageId" in withPhoto, false)
    assert.equal(buildCvDocument(setPhotoField(cv, "isHidden", true), profile, "blob:x").photo, null)
})

test("a linked CV falls back to the profile photo, a fixed copy does not", () => {
    const withDefault = setDefaultPhoto(profile, "11111111-1111-4111-8111-111111111111")
    assert.equal(getPhotoImageId(cv, withDefault), "11111111-1111-4111-8111-111111111111")
    assert.equal(getPhotoImageId(setPhotoField(cv, "imageId", "22222222-2222-4222-8222-222222222222"), withDefault), "22222222-2222-4222-8222-222222222222")
    assert.equal(getPhotoImageId(cv, null), null)
    const fixed = createFixedCopy(cv, withDefault, { id: "f", name: "F", now: 2 })
    assert.equal(getPhotoImageId(fixed, withDefault), "11111111-1111-4111-8111-111111111111")
    assert.equal(getPhotoImageId({ ...fixed, photo: { ...fixed.photo, imageId: null } }, withDefault), null)
})

test("theme carries style values and no fonts", () => {
    const theme = createTheme(cv.style)
    assert.equal(theme.accent, cv.style.accentColor)
    assert.equal(theme.fontSize, "9.5pt")
    assert.equal("headingFont" in theme, false)
})

test("every template draws its own font stack, serif or sans", () => {
    assert.ok(FONT_STACKS.serif.startsWith("'Gelasio'"))
    assert.ok(FONT_STACKS.sans.startsWith("'Ubuntu Sans Variable'"))
})

test("a skill level is a whole number from 1 to 4, anything else is 0", () => {
    assert.deepEqual([toLevel(3), toLevel("2"), toLevel(0), toLevel(5), toLevel(undefined), toLevel("x"), toLevel(2.6)], [3, 2, 0, 0, 0, 0, 3])
})

test("withAlpha turns a hex color into rgba text", () => {
    assert.equal(withAlpha("#1F5C46", 0.5), "rgba(31, 92, 70, 0.5)")
})

// unused photos
import { findUnusedImageIds } from "../lib/storage/unused-images.js"

test("unused photos are those not used by the profile, a CV or a fixed copy snapshot", () => {
    const [a, b, c, d] = ["a", "b", "c", "d"].map((letter) => letter.repeat(8) + "-1111-4111-8111-111111111111")
    const withProfilePhoto = setDefaultPhoto(profile, a)
    const withCvPhoto = setPhotoField(cv, "imageId", b)
    const fixed = createFixedCopy(cv, setDefaultPhoto(profile, c), { id: "f", name: "F", now: 2 })
    const images = [a, b, c, d].map((id) => ({ id }))
    assert.deepEqual(findUnusedImageIds(withProfilePhoto, [withCvPhoto, { ...fixed, photo: { ...fixed.photo, imageId: null } }], images), [d])
    assert.deepEqual(findUnusedImageIds(null, [], images), [a, b, c, d])
})

// templates
import { mixWithWhite, withAlpha } from "../lib/utils/color.js"
import { TEMPLATE_CATALOG } from "../lib/constants/TEMPLATE_CATALOG.js"

test("a new CV can start with any template, and defaults to ledger", () => {
    assert.equal(createCv(profile, { id: "a", name: "A", startingPointId: "blank", now: 1 }).templateId, "ledger")
    assert.equal(createCv(profile, { id: "b", name: "B", startingPointId: "blank", templateId: "timeline", now: 1 }).templateId, "timeline")
})

test("mixWithWhite lightens toward white", () => {
    assert.equal(mixWithWhite("#1F5C46", 0), "#1F5C46")
    assert.equal(mixWithWhite("#1F5C46", 1), "#FFFFFF")
    assert.equal(mixWithWhite("#000000", 0.5), "#808080")
})

test("catalog has seven templates with a valid type each", () => {
    assert.equal(TEMPLATE_CATALOG.length, 7)
    assert.ok(TEMPLATE_CATALOG.every((template) => ["ats", "designed"].includes(template.type) && template.details.length > 0))
})
