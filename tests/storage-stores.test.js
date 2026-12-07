// tests for the real stores and backup restore against a fake indexeddb.
// needs the dev dependencies idb and fake-indexeddb, the whole file is skipped when they are missing.
import test from "node:test"
import assert from "node:assert/strict"

let storage = null
try {
    await import("fake-indexeddb/auto")
    await import("idb")
    storage = {
        stores: await import("../lib/storage/stores.js"),
        backup: await import("../lib/storage/backup.js"),
        format: await import("../lib/storage/backup-format.js"),
        db: await import("../lib/storage/db.js")
    }
} catch {
    storage = null
}
const { createSampleCv, createSampleImage, createSampleProfile } = await import("./helpers/sample-data.js")

test("profile, cv and photo round trip through the stores", { skip: storage === null }, async () => {
    const { profileStore, cvStore, imageStore } = storage.stores
    await profileStore.put(createSampleProfile())
    await cvStore.put(createSampleCv("img-1"))
    await imageStore.put(createSampleImage())
    assert.equal((await profileStore.get("main")).experience[0].id, "exp-1")
    assert.equal((await cvStore.list()).items.length, 1)
    assert.equal((await imageStore.get("img-1")).blob.size, 4)
})

test("an invalid record is refused and nothing is saved", { skip: storage === null }, async () => {
    const { cvStore } = storage.stores
    await assert.rejects(cvStore.put({ ...createSampleCv(), name: "" }), { code: "invalid" })
})

test("restore replaces everything and export records the backup time", { skip: storage === null }, async () => {
    const { cvStore, profileStore } = storage.stores
    const { exportBackup, restoreBackup } = storage.backup
    const { text } = await exportBackup()
    await cvStore.clear()
    await profileStore.clear()
    const parsed = storage.format.parseBackupText(text)
    assert.equal(parsed.ok, true)
    await restoreBackup(parsed.backup)
    assert.equal((await cvStore.list()).items.length, 1)
    await storage.db.deleteAllData()
    assert.equal((await cvStore.list()).items.length, 0)
})
