// tests for creating CVs, resolving what they show, and editing their choices
import test from "node:test"
import assert from "node:assert/strict"
import {
    addSection,
    chooseEditTarget,
    moveSection,
    removeSection,
    renameCv,
    resetOverride,
    setEntrySelected,
    setOverride,
    setSectionColumn,
    setSectionHidden,
    setSectionTitle,
    updateSnapshotField
} from "../lib/cv/cv-edits.js"
import { createCv, createFixedCopy, duplicateCv } from "../lib/cv/cv-factory.js"
import { cvReducer, createInitialCvState } from "../lib/cv/cv-reducer.js"
import { listOverriddenFields, listUnusedSections, resolveCvSections } from "../lib/cv/cv-resolve.js"
import { getFieldLabel, getSectionInfo } from "../lib/cv/section-info.js"
import { addCustomSection, addEntry, updateEntryField } from "../lib/profile/profile-edits.js"
import { createExampleProfile } from "../lib/profile/example-profile.js"
import { cvSchema } from "../lib/validators/cv-schema.js"
import { createEmptyProfile } from "../lib/validators/profile-schema.js"

const options = (startingPointId) => ({
    id: "cv-1",
    name: "My CV",
    startingPointId,
    now: 100
})

/**
 * example profile with a second summary version, a project and a custom section
 * @returns {object}
 */
function richProfile() {
    let profile = createExampleProfile()
    profile = addEntry(profile, "summary", "text", {
        title: "Second",
        text: "Another summary"
    })
    profile = addEntry(profile, "projects", "dated", { title: "Habit tracker" })
    profile = addCustomSection(profile, "c1", "Hobbies", "pair")
    return addEntry(profile, "c1", "pair", {
        label: "Chess",
        value: "club"
    })
}

test("a new CV from each starting point is valid and ordered as promised", () => {
    const profile = richProfile()
    const beginner = createCv(profile, options("beginner"))
    const experienced = createCv(profile, options("experienced"))
    assert.equal(cvSchema.safeParse(beginner).success, true)
    assert.equal(cvSchema.safeParse(experienced).success, true)
    const ids = (cv) => cv.sections.map((section) => section.sectionId)
    assert.ok(ids(beginner).indexOf("education") < ids(beginner).indexOf("projects"))
    assert.ok(ids(beginner).indexOf("projects") < ids(beginner).indexOf("skills"))
    assert.ok(ids(experienced).indexOf("experience") < ids(experienced).indexOf("education"))
    assert.equal(ids(beginner).includes("experience"), false)
    assert.equal(ids(beginner).at(-1), "c1")
})

test("a new CV leaves out empty sections, takes one summary and puts skills in the side column", () => {
    const cv = createCv(richProfile(), options("experienced"))
    const summary = cv.sections.find((section) => section.sectionId === "summary")
    assert.equal(summary.entryIds.length, 1)
    assert.equal(cv.sections.some((section) => section.sectionId === "awards"), false)
    assert.equal(cv.sections.find((section) => section.sectionId === "skills").column, "side")
    assert.deepEqual(createCv(richProfile(), options("blank")).sections, [])
    assert.deepEqual(createCv(createEmptyProfile(), options("experienced")).sections, [])
})

test("resolving applies overrides, drops missing entries and uses title overrides", () => {
    const profile = richProfile()
    let cv = createCv(profile, options("experienced"))
    const job = profile.experience[0]
    cv = setOverride(cv, job.id, "title", "Senior dev")
    cv = setSectionTitle(cv, "experience", "Work history")
    const experience = resolveCvSections(cv, profile).find((section) => section.sectionId === "experience")
    assert.equal(experience.title, "Work history")
    assert.equal(experience.hasTitleOverride, true)
    assert.equal(experience.entries[0].title, "Senior dev")
    assert.equal(experience.entries[0].subtitle, "Example Studio")
    const withoutJob = { ...profile, experience: [] }
    assert.deepEqual(resolveCvSections(cv, withoutJob).find((section) => section.sectionId === "experience").entries, [])
    assert.deepEqual(listOverriddenFields(cv, job.id), ["title"])
})

test("changing the profile changes a linked CV but never a fixed copy", () => {
    const profile = richProfile()
    let cv = createCv(profile, options("experienced"))
    const job = profile.experience[0]
    cv = setOverride(cv, job.id, "subtitle", "Reworded employer")
    const fixed = createFixedCopy(cv, profile, {
        id: "cv-2",
        name: "Sent",
        now: 200
    })
    assert.equal(cvSchema.safeParse(fixed).success, true)
    assert.equal(fixed.isFixed, true)
    assert.deepEqual(fixed.overrides, {})
    const changed = updateEntryField(profile, "experience", job.id, "title", "Changed later")
    const linkedTitle = resolveCvSections(cv, changed).find((section) => section.sectionId === "experience").entries[0]
    const fixedEntry = resolveCvSections(fixed, changed).find((section) => section.sectionId === "experience").entries[0]
    assert.equal(linkedTitle.title, "Changed later")
    assert.equal(fixedEntry.title, "Frontend developer")
    assert.equal(fixedEntry.subtitle, "Reworded employer")
    assert.equal(cv.isFixed, false)
})

test("duplicating keeps the choices under a new id", () => {
    const cv = createCv(richProfile(), options("experienced"))
    const copy = duplicateCv(cv, {
        id: "cv-9",
        name: "Copy",
        now: 300
    })
    assert.equal(copy.id, "cv-9")
    assert.deepEqual(copy.sections, cv.sections)
    assert.equal(cvSchema.safeParse(copy).success, true)
})

test("sections can be moved, hidden, retitled, switched, removed and added back", () => {
    const profile = richProfile()
    let cv = createCv(profile, options("experienced"))
    const first = cv.sections[0].sectionId
    const second = cv.sections[1].sectionId
    cv = moveSection(cv, first, 1)
    assert.equal(cv.sections[1].sectionId, first)
    assert.equal(moveSection(cv, cv.sections.at(-1).sectionId, 1), cv)
    cv = setSectionHidden(cv, second, true)
    assert.equal(cv.sections[0].isHidden, true)
    cv = setSectionColumn(cv, second, "side")
    assert.equal(cv.sections[0].column, "side")
    cv = setSectionTitle(cv, second, "")
    assert.equal(cv.sections[0].titleOverride, null)
    cv = removeSection(cv, "experience")
    assert.equal(listUnusedSections(cv, profile).some((section) => section.id === "experience"), true)
    cv = addSection(cv, profile, "experience")
    assert.equal(cv.sections.at(-1).sectionId, "experience")
    assert.equal(addSection(cv, profile, "experience"), cv)
    assert.equal(cvSchema.safeParse(cv).success, true)
})

test("entry choices keep profile order and summary allows only one", () => {
    let profile = createExampleProfile()
    profile = addEntry(profile, "projects", "dated", { title: "A" })
    profile = addEntry(profile, "projects", "dated", { title: "B" })
    profile = addEntry(profile, "projects", "dated", { title: "C" })
    let cv = createCv(profile, options("experienced"))
    const [a, b, c] = profile.projects.slice(-3).map((entry) => entry.id)
    const exampleProjectId = profile.projects[0].id
    cv = setEntrySelected(cv, profile, "projects", b, false)
    assert.deepEqual(cv.sections.find((section) => section.sectionId === "projects").entryIds, [exampleProjectId, a, c])
    cv = setEntrySelected(cv, profile, "projects", b, true)
    assert.deepEqual(cv.sections.find((section) => section.sectionId === "projects").entryIds, [exampleProjectId, a, b, c])
    const withSecond = addEntry(profile, "summary", "text", { title: "Second" })
    cv = setEntrySelected(cv, withSecond, "summary", withSecond.summary[1].id, true)
    assert.deepEqual(cv.sections.find((section) => section.sectionId === "summary").entryIds, [withSecond.summary[1].id])
})

test("overrides can be reset and an emptied entry key is removed", () => {
    let cv = createCv(richProfile(), options("experienced"))
    cv = setOverride(cv, "e1", "title", "x")
    cv = setOverride(cv, "e1", "subtitle", "y")
    cv = resetOverride(cv, "e1", "title")
    assert.deepEqual(cv.overrides, { e1: { subtitle: "y" } })
    cv = resetOverride(cv, "e1", "subtitle")
    assert.deepEqual(cv.overrides, {})
})

test("edits go to the profile, an override or the snapshot depending on the CV", () => {
    const profile = richProfile()
    const cv = createCv(profile, options("experienced"))
    assert.equal(chooseEditTarget(cv, "e1", "title", false), "profile")
    assert.equal(chooseEditTarget(cv, "e1", "title", true), "override")
    assert.equal(chooseEditTarget(setOverride(cv, "e1", "title", "x"), "e1", "title", false), "override")
    const fixed = createFixedCopy(cv, profile, {
        id: "f",
        name: "F",
        now: 1
    })
    assert.equal(chooseEditTarget(fixed, "e1", "title", true), "snapshot")
    const jobId = profile.experience[0].id
    const edited = updateSnapshotField(fixed, "experience", jobId, "title", "Own text")
    assert.equal(edited.snapshot.experience[0].title, "Own text")
    assert.equal(fixed.snapshot.experience[0].title, "Frontend developer")
})

test("section info and field labels follow the form settings", () => {
    const profile = richProfile()
    assert.equal(getSectionInfo(profile, "experience").kind, "dated")
    assert.equal(getSectionInfo(profile, "c1").title, "Hobbies")
    assert.equal(getSectionInfo(profile, "missing"), null)
    const experience = getSectionInfo(profile, "experience")
    assert.equal(getFieldLabel("dated", experience.config, "title"), "Job title")
    assert.equal(getFieldLabel("dated", getSectionInfo(profile, "awards").config, "startDate"), "Date")
    assert.equal(getFieldLabel("pair", getSectionInfo(profile, "skills").config, "value"), "Detail (optional)")
})

test("cv state: edits stamp the time, undo steps back, renaming is one edit", () => {
    const cv = createCv(richProfile(), options("experienced"))
    let state = cvReducer(createInitialCvState(), {
        type: "loaded",
        cv
    })
    state = cvReducer(state, {
        type: "edit",
        apply: (current) => renameCv(current, "Renamed"),
        groupKey: "name",
        at: 500
    })
    assert.equal(state.cv.name, "Renamed")
    assert.equal(state.cv.updatedAt, 500)
    assert.notEqual(state.cv, state.savedCv)
    state = cvReducer(state, { type: "undo" })
    assert.equal(state.cv.name, "My CV")
    state = cvReducer(state, { type: "redo" })
    assert.equal(state.cv.name, "Renamed")
    assert.equal(cvReducer(createInitialCvState(), { type: "undo" }).past.length, 0)
})
