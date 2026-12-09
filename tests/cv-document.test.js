// tests for the document templates draw, the color helper and the template edits
import test from "node:test"
import assert from "node:assert/strict"
import { setPageSize, setTemplate } from "../lib/cv/cv-edits.js"
import { buildCvDocument, formatDates, getContactHref, parseBlocks } from "../lib/cv/cv-document.js"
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
    assert.deepEqual(doc.header.contacts.map((c) => c.value), ["nadia@example.com", "Dhaka"])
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
    assert.equal(setTemplate(cv, "margin").templateId, "margin")
    assert.equal(setPageSize(cv, "Letter").style.pageSize, "Letter")
    assert.equal(setPageSize(cv, "Letter").style.accentColor, cv.style.accentColor)
})

test("readable text color picks white on dark and dark on light", () => {
    assert.equal(pickReadableColor("#1F5C46"), "#FFFFFF")
    assert.equal(pickReadableColor("#F5E6A8"), "#1A211D")
})
