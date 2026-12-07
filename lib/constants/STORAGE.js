/**
 * STORAGE.js
 * names and limits for everything saved in the browser.
 * DB_NAME and the store names are part of every user's saved data, never rename them
 * after launch. a change in the shape of stored data bumps SCHEMA_VERSION and needs a migration.
 */

// indexeddb database name, fixed even if the product is renamed
const DB_NAME = "cv-maker"

// indexeddb structure version, raise it only when stores are added or changed
const DB_VERSION = 1

// version of the saved data shape, written into every backup file
const SCHEMA_VERSION = 1

// names of the object stores
const STORE_NAMES = {
    profile: "profile",
    cvs: "cvs",
    templates: "templates",
    images: "images",
    meta: "meta"
}

// keys used inside the meta store
const META_KEYS = {
    schemaVersion: "schemaVersion",
    lastBackupAt: "lastBackupAt"
}

// tag written into backup files so other json files are rejected
const BACKUP_APP_TAG = "cv-maker-backup"

// largest backup file accepted on restore, in characters
const MAX_BACKUP_CHARS = 60 * 1024 * 1024

// the one master profile lives under this id
const PROFILE_ID = "main"

export {
    DB_NAME,
    DB_VERSION,
    SCHEMA_VERSION,
    STORE_NAMES,
    META_KEYS,
    BACKUP_APP_TAG,
    MAX_BACKUP_CHARS,
    PROFILE_ID
}
