// tests for safe-url, with-storage and the zod schemas
import test from "node:test"
import assert from "node:assert/strict"
import { isSafeUrl, safeUrl } from "../lib/utils/safe-url.js"
import { StorageError, withStorage } from "../lib/storage/with-storage.js"
import { cvSchema, defaultStyle } from "../lib/validators/cv-schema.js"
import { storedImageSchema } from "../lib/validators/image-schema.js"
import { createEmptyProfile, profileSchema } from "../lib/validators/profile-schema.js"
import { createExampleProfile } from "../lib/profile/example-profile.js"
import { templateSchema } from "../lib/validators/template-schema.js"
import { createSampleCv, createSampleImage, createSampleProfile } from "./helpers/sample-data.js"

test("safe urls allow https http mailto tel and nothing else", () => {
    for (const url of ["https://a.com", "http://a.com", "mailto:a@b.com", "tel:+8801700000000"]) {
        assert.equal(isSafeUrl(url), true, url)
    }
    for (const url of ["javascript:alert(1)", "data:text/html,x", "ftp://a.com", "a.com", "", "//a.com"]) {
        assert.equal(isSafeUrl(url), false, url)
    }
    assert.equal(safeUrl("javascript:alert(1)"), "")
    assert.equal(safeUrl("https://a.com"), "https://a.com")
})

test("withStorage maps browser errors to storage error codes", async () => {
    const failWith = (name) => withStorage(async () => {
        const error = new Error("x")
        error.name = name
        throw error
    })
    await assert.rejects(failWith("QuotaExceededError")(), { code: "quota" })
    await assert.rejects(failWith("SecurityError")(), { code: "unavailable" })
    await assert.rejects(failWith("SomethingElse")(), { code: "unknown" })
    await assert.rejects(withStorage(async () => { throw new StorageError("damaged") })(), { code: "damaged" })
})

test("an empty profile is valid and has every section empty", () => {
    const profile = createEmptyProfile()
    assert.equal(profileSchema.safeParse(profile).success, true)
    assert.deepEqual(profile.experience, [])
    assert.deepEqual(profile.customSections, [])
    assert.equal(profile.defaultPhotoId, null)
})

test("two empty profiles never share the same arrays", () => {
    const first = createEmptyProfile()
    first.experience.push({ id: "x" })
    assert.deepEqual(createEmptyProfile().experience, [])
})

test("a profile rejects an unsafe link and accepts a safe one", () => {
    const profile = createSampleProfile()
    assert.equal(profileSchema.safeParse(profile).success, true)
    profile.experience[0].link = "javascript:alert(1)"
    assert.equal(profileSchema.safeParse(profile).success, false)
})

test("custom sections accept their own entry kinds and reject a wrong one", () => {
    const profile = createEmptyProfile()
    profile.customSections.push({
        id: "c1",
        title: "Hobbies",
        kind: "pair",
        entries: [{ id: "e1", label: "Chess", value: "club level" }]
    })
    assert.equal(profileSchema.safeParse(profile).success, true)
    profile.customSections.push({ id: "c2", title: "Odd", kind: "unknown", entries: [] })
    assert.equal(profileSchema.safeParse(profile).success, false)
})

test("style defaults come from the schema", () => {
    assert.equal(defaultStyle.accentColor, "#1F5C46")
    assert.equal(defaultStyle.pageSize, "A4")
    assert.equal(defaultStyle.fitToOnePage, false)
})

test("a linked cv must not have a snapshot and a fixed copy must", () => {
    const linked = createSampleCv()
    assert.equal(cvSchema.safeParse(linked).success, true)
    assert.equal(cvSchema.safeParse({ ...linked, isFixed: true }).success, false)
    const fixed = { ...linked, isFixed: true, fixedAt: 5, snapshot: createSampleProfile() }
    assert.equal(cvSchema.safeParse(fixed).success, true)
    assert.equal(cvSchema.safeParse({ ...linked, snapshot: createSampleProfile() }).success, false)
})

test("a cv rejects a bad accent color and an empty name", () => {
    const cv = createSampleCv()
    assert.equal(cvSchema.safeParse({ ...cv, style: { ...cv.style, accentColor: "green" } }).success, false)
    assert.equal(cvSchema.safeParse({ ...cv, name: "" }).success, false)
})

test("a template needs a name and a known type", () => {
    const template = { id: "t1", name: "Mine", type: "ats", baseLayout: "single", createdAt: 1 }
    assert.equal(templateSchema.safeParse(template).success, true)
    assert.equal(templateSchema.safeParse({ ...template, type: "fancy" }).success, false)
})

test("a photo needs data or a link and links must be https", () => {
    const image = createSampleImage()
    assert.equal(storedImageSchema.safeParse(image).success, true)
    assert.equal(storedImageSchema.safeParse({ ...image, blob: null }).success, false)
    assert.equal(storedImageSchema.safeParse({ ...image, blob: null, source: "link", sourceUrl: "https://a.com/p.png" }).success, true)
    assert.equal(storedImageSchema.safeParse({ ...image, blob: null, source: "link", sourceUrl: "http://a.com/p.png" }).success, false)
})

test("a skill level defaults to 0, loads 1 to 4 and rejects anything else", () => {
    const withLevel = (level) => ({ ...createEmptyProfile(), skills: [{ id: "s1", label: "React", level }] })
    assert.equal(profileSchema.parse(withLevel(undefined)).skills[0].level, 0)
    assert.equal(profileSchema.parse(withLevel(3)).skills[0].level, 3)
    for (const bad of [5, -1, 2.5, "3"]) assert.equal(profileSchema.safeParse(withLevel(bad)).success, false, String(bad))
})

test("the example profile gives its skills levels and the schema keeps them", () => {
    const skills = profileSchema.parse(createExampleProfile()).skills
    assert.ok(skills.length >= 5)
    assert.ok(skills.every((skill) => skill.level >= 1 && skill.level <= 4))
})
