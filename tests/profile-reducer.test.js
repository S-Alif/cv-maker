// tests for the profile editor state: edits, undo and redo, grouping typing, save status
import test from "node:test"
import assert from "node:assert/strict"
import { addEntry, updateEntryField } from "../lib/profile/profile-edits.js"
import { GROUP_WINDOW_MS, MAX_HISTORY, createInitialState, profileReducer } from "../lib/profile/profile-reducer.js"
import { createEmptyProfile } from "../lib/validators/profile-schema.js"

/**
 * state that has loaded an empty profile
 * @returns {object}
 */
function readyState() {
    return profileReducer(createInitialState(), {
        type: "loaded",
        profile: createEmptyProfile()
    })
}

/**
 * runs an edit action
 * @param {object} state
 * @param {(profile: object) => object} apply
 * @param {string | null} groupKey
 * @param {number} at - time of the edit
 * @returns {object}
 */
function edit(state, apply, groupKey, at) {
    return profileReducer(state, {
        type: "edit",
        apply,
        groupKey,
        at
    })
}

test("loading makes the state ready and not dirty", () => {
    const state = readyState()
    assert.equal(state.status, "ready")
    assert.equal(state.profile, state.savedProfile)
})

test("edits are ignored until the profile is loaded", () => {
    const state = edit(createInitialState(), (profile) => profile, null, 1)
    assert.equal(state.profile, null)
})

test("an edit marks the profile unsaved and stamps the time", () => {
    const state = edit(readyState(), (profile) => addEntry(profile, "skills", "pair"), null, 500)
    assert.notEqual(state.profile, state.savedProfile)
    assert.equal(state.profile.updatedAt, 500)
    assert.equal(state.past.length, 1)
})

test("an edit that changes nothing adds no history", () => {
    const state = edit(readyState(), (profile) => profile, null, 1)
    assert.equal(state.past.length, 0)
})

test("typing in one field is one undo step, a pause or another field is a new step", () => {
    let state = edit(readyState(), (profile) => addEntry(profile, "skills", "pair"), null, 0)
    const entryId = state.profile.skills[0].id
    const type = (text, groupKey, at) => edit(state, (profile) => updateEntryField(profile, "skills", entryId, "label", text), groupKey, at)
    state = type("a", "f1", 100)
    state = type("ab", "f1", 200)
    state = type("abc", "f1", 300)
    assert.equal(state.past.length, 2)
    state = type("abcd", "f1", 300 + GROUP_WINDOW_MS + 1)
    assert.equal(state.past.length, 3)
    state = type("abcde", "f2", 300 + GROUP_WINDOW_MS + 2)
    assert.equal(state.past.length, 4)
})

test("undo and redo walk the history and a new edit clears redo", () => {
    let state = edit(readyState(), (profile) => addEntry(profile, "skills", "pair"), null, 1)
    state = edit(state, (profile) => addEntry(profile, "skills", "pair"), null, 2)
    state = profileReducer(state, { type: "undo" })
    assert.equal(state.profile.skills.length, 1)
    state = profileReducer(state, { type: "redo" })
    assert.equal(state.profile.skills.length, 2)
    state = profileReducer(state, { type: "undo" })
    state = edit(state, (profile) => addEntry(profile, "awards", "dated"), null, 3)
    assert.equal(state.future.length, 0)
    assert.equal(profileReducer(readyState(), { type: "undo" }).past.length, 0)
})

test("history keeps at most 50 steps", () => {
    let state = readyState()
    for (let step = 0; step < MAX_HISTORY + 10; step++) {
        state = edit(state, (profile) => addEntry(profile, "skills", "pair"), null, step)
    }
    assert.equal(state.past.length, MAX_HISTORY)
})

test("a successful save clears the unsaved mark, a failed save keeps it and remembers the profile", () => {
    let state = edit(readyState(), (profile) => addEntry(profile, "skills", "pair"), null, 1)
    const failed = profileReducer(state, {
        type: "save-failed",
        message: "full",
        failedProfile: state.profile
    })
    assert.equal(failed.saveError, "full")
    assert.equal(failed.failedProfile, state.profile)
    assert.equal(profileReducer(failed, { type: "retry-save" }).failedProfile, null)
    state = profileReducer(state, {
        type: "save-succeeded",
        savedProfile: state.profile
    })
    assert.equal(state.profile, state.savedProfile)
    assert.equal(state.saveError, "")
})

test("load failures and other tab changes are recorded", () => {
    const damaged = profileReducer(createInitialState(), {
        type: "load-failed",
        status: "damaged",
        message: "unreadable",
        records: [{ id: "main" }]
    })
    assert.equal(damaged.status, "damaged")
    assert.deepEqual(damaged.damagedRecords, [{ id: "main" }])
    assert.equal(profileReducer(readyState(), { type: "external-change" }).externalChange, true)
})
