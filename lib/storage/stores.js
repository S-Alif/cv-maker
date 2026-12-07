/**
 * stores.js
 * the four record stores the app uses. each has list, get, put, remove and clear.
 *   profileStore.get("main") / profileStore.put(profile)
 *   cvStore.list() / cvStore.get(id) / cvStore.put(cv) / cvStore.remove(id)
 *   templateStore : user saved templates
 *   imageStore    : photos, `put` takes { ...meta, blob }
 */
import { STORE_NAMES } from "../constants/STORAGE.js"
import { cvSchema } from "../validators/cv-schema.js"
import { storedImageSchema } from "../validators/image-schema.js"
import { profileSchema } from "../validators/profile-schema.js"
import { templateSchema } from "../validators/template-schema.js"
import { createCollectionStore } from "./collection-store.js"

const profileStore = createCollectionStore(STORE_NAMES.profile, profileSchema)
const cvStore = createCollectionStore(STORE_NAMES.cvs, cvSchema)
const templateStore = createCollectionStore(STORE_NAMES.templates, templateSchema)
const imageStore = createCollectionStore(STORE_NAMES.images, storedImageSchema)

export { profileStore, cvStore, templateStore, imageStore }
