// tests for the profile edit functions, the example profile and the section helpers
import test from "node:test"
import assert from "node:assert/strict"
import { createExampleProfile } from "../lib/profile/example-profile.js"
import {
    addCustomSection,
    addEntry,
    getEntries,
    moveEntry,
    removeCustomSection,
    removeEntry,
    renameCustomSection,
    updateEntryField
} from "../lib/profile/profile-edits.js"
import { findCvsUsingEntry, findCvsUsingSection, getEntryName, isBlankEntry, summarizeSection } from "../lib/profile/section-summary.js"
import { profileSchema, createEmptyProfile } from "../lib/validators/profile-schema.js"
import { createSampleCv } from "./helpers/sample-data.js"

test("adding an entry returns a new profile and leaves the old one alone", () => {
    const before = createEmptyProfile()
    const after = addEntry(before, "experience", "dated", { title: "Dev" })
    assert.equal(before.experience.length, 0)
    assert.equal(after.experience.length, 1)
    assert.equal(after.experience[0].title, "Dev")
    assert.equal(after.experience[0].link, "")
    assert.equal(profileSchema.safeParse(after).success, true)
})

test("update, move and remove work on built in sections", () => {
    let profile = addEntry(createEmptyProfile(), "skills", "pair", { label: "A" })
    profile = addEntry(profile, "skills", "pair", { label: "B" })
    const [first, second] = getEntries(profile, "skills")
    profile = updateEntryField(profile, "skills", first.id, "value", "x")
    assert.equal(getEntries(profile, "skills")[0].value, "x")
    profile = moveEntry(profile, "skills", first.id, 1)
    assert.deepEqual(getEntries(profile, "skills").map((entry) => entry.label), ["B", "A"])
    assert.equal(moveEntry(profile, "skills", second.id, -1), profile)
    profile = removeEntry(profile, "skills", first.id)
    assert.deepEqual(getEntries(profile, "skills").map((entry) => entry.label), ["B"])
})

test("custom sections can be added, filled, renamed and removed", () => {
    let profile = addCustomSection(createEmptyProfile(), "c1", "Hobbies", "pair")
    profile = addEntry(profile, "c1", "pair", { label: "Chess" })
    assert.equal(getEntries(profile, "c1")[0].label, "Chess")
    profile = renameCustomSection(profile, "c1", "Interests outside work")
    assert.equal(profile.customSections[0].title, "Interests outside work")
    assert.equal(profileSchema.safeParse(profile).success, true)
    profile = removeCustomSection(profile, "c1")
    assert.deepEqual(profile.customSections, [])
})

test("the example profile is valid and fills several sections", () => {
    const profile = createExampleProfile()
    assert.equal(profileSchema.safeParse(profile).success, true)
    assert.equal(profile.personal.length, 6)
    assert.equal(profile.experience.length, 3)
})

test("blank entries, section summaries and entry names", () => {
    let profile = addEntry(createEmptyProfile(), "experience", "dated")
    const [blank] = profile.experience
    assert.equal(isBlankEntry(blank), true)
    assert.deepEqual(summarizeSection(profile.experience), { filledCount: 0, isFilled: false, label: "Empty" })
    assert.equal(getEntryName(blank), "Untitled")
    profile = updateEntryField(profile, "experience", blank.id, "title", "Dev")
    assert.deepEqual(summarizeSection(profile.experience), { filledCount: 1, isFilled: true, label: "1 entry" })
    assert.equal(getEntryName(profile.experience[0]), "Dev")
})

test("only linked cvs are listed as users of an entry or section", () => {
    const linked = createSampleCv()
    const fixed = { ...createSampleCv(), id: "cv-2", name: "Fixed one", isFixed: true }
    assert.deepEqual(findCvsUsingEntry([linked, fixed], "exp-1"), ["Frontend developer"])
    assert.deepEqual(findCvsUsingEntry([linked], "other"), [])
    assert.deepEqual(findCvsUsingSection([linked, fixed], "experience"), ["Frontend developer"])
})
