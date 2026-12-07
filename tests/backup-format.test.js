// tests for the backup file format (no database needed)
import test from "node:test"
import assert from "node:assert/strict"
import { buildBackupText, parseBackupText, summarizeBackup, toStoredImages } from "../lib/storage/backup-format.js"
import { MAX_BACKUP_CHARS } from "../lib/constants/STORAGE.js"
import { createSampleCv, createSampleImage, createSampleProfile } from "./helpers/sample-data.js"

/**
 * backup text with one profile, one cv that uses a photo, and that photo
 * @returns {Promise<string>}
 */
function buildSampleText() {
    return buildBackupText(
        {
            profile: createSampleProfile(),
            cvs: [createSampleCv("img-1")],
            templates: [],
            images: [createSampleImage()]
        },
        1000
    )
}

test("a backup survives export then restore with its photo bytes", async () => {
    const result = parseBackupText(await buildSampleText())
    assert.equal(result.ok, true)
    assert.deepEqual(result.warnings, [])
    assert.equal(result.backup.cvs[0].name, "Frontend developer")
    const [image] = toStoredImages(result.backup.images)
    assert.deepEqual([...new Uint8Array(await image.blob.arrayBuffer())], [1, 2, 3, 4])
    assert.equal(image.blob.type, "image/png")
})

test("the summary counts what the file holds", async () => {
    const { backup } = parseBackupText(await buildSampleText())
    assert.deepEqual(summarizeBackup(backup), {
        exportedAt: 1000,
        hasProfile: true,
        cvCount: 1,
        fixedCopyCount: 0,
        templateCount: 0,
        imageCount: 1
    })
})

test("a photo the file does not contain gives a warning, not a failure", async () => {
    const text = await buildBackupText({
        profile: null,
        cvs: [createSampleCv("missing-photo")],
        templates: [],
        images: []
    })
    const result = parseBackupText(text)
    assert.equal(result.ok, true)
    assert.equal(result.warnings.length, 1)
})

test("bad files are refused with a plain message", async () => {
    assert.equal(parseBackupText("{ not json").ok, false)
    assert.equal(parseBackupText(JSON.stringify({ app: "other" })).ok, false)
    assert.equal(parseBackupText("x".repeat(MAX_BACKUP_CHARS + 1)).ok, false)
    const newer = JSON.parse(await buildSampleText())
    newer.schemaVersion = 999
    assert.match(parseBackupText(JSON.stringify(newer)).error, /newer version/)
})

test("a file with a hostile link or wrong shape is refused", async () => {
    const hostile = JSON.parse(await buildSampleText())
    hostile.profile.experience[0].link = "javascript:alert(1)"
    assert.equal(parseBackupText(JSON.stringify(hostile)).ok, false)
    const broken = JSON.parse(await buildSampleText())
    broken.cvs = "nope"
    assert.equal(parseBackupText(JSON.stringify(broken)).ok, false)
})
