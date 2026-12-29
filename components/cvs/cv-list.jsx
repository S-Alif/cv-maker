/**
 * cv-list.jsx
 * the My CVs page body: loads every saved CV, and creates, renames, duplicates,
 * fixes (copies as it is now) and deletes them. needs ProfileProvider above it.
 * shows notices for CVs that cannot be read, an empty master profile and the last backup time.
 */
import { useCallback, useEffect, useState } from "react"
import { FilePlus2, Plus } from "lucide-react"
import { useSearchParams } from "react-router"
import Button from "../ui/button.jsx"
import ConfirmDialog from "../ui/confirm-dialog.jsx"
import LinkButton from "../ui/link-button.jsx"
import CvCard from "./cv-card.jsx"
import NewCvDialog from "./new-cv-dialog.jsx"
import { useProfile } from "../profile/profile-provider.jsx"
import { META_KEYS } from "../../lib/constants/STORAGE.js"
import { ROUTES } from "../../lib/constants/ROUTES.js"
import { TEMPLATE_CATALOG } from "../../lib/constants/TEMPLATE_CATALOG.js"
import { SECTION_TYPES } from "../../lib/constants/SECTION_TYPES.js"
import { createCv, createFixedCopy, duplicateCv } from "../../lib/cv/cv-factory.js"
import { renameCv } from "../../lib/cv/cv-edits.js"
import { summarizeSection } from "../../lib/profile/section-summary.js"
import { subscribeToChanges } from "../../lib/storage/broadcast.js"
import { getMeta } from "../../lib/storage/meta-store.js"
import { cvStore } from "../../lib/storage/stores.js"

export default function CvList() {
    const { state: profileState } = useProfile()

    // list state: loading, ready or error
    const [status, setStatus] = useState("loading")
    const [cvs, setCvs] = useState([])
    const [damagedCount, setDamagedCount] = useState(0)
    const [errorMessage, setErrorMessage] = useState("")
    const [lastBackupAt, setLastBackupAt] = useState(null)

    // a link like /app/cvs?template=margin opens the New CV dialog with that template chosen
    const [searchParams, setSearchParams] = useSearchParams()
    const requestedTemplateId = TEMPLATE_CATALOG.find((template) => template.id === searchParams.get("template"))?.id

    // dialogs
    const [isNewOpen, setIsNewOpen] = useState(requestedTemplateId !== undefined)
    const [cvToDelete, setCvToDelete] = useState(null)

    // reads every CV, newest change first
    const reload = useCallback(async () => {
        try {
            const { items, damaged } = await cvStore.list()
            setCvs([...items].sort((a, b) => b.updatedAt - a.updatedAt))
            setDamagedCount(damaged.length)
            setLastBackupAt((await getMeta(META_KEYS.lastBackupAt)) ?? null)
            setStatus("ready")
        } catch (error) {
            setErrorMessage(error.message)
            setStatus("error")
        }
    }, [])

    useEffect(() => {
        reload()
    }, [reload])

    // another tab changed the CVs
    useEffect(() => subscribeToChanges((storeName) => storeName === "cvs" && reload()), [reload])

    /**
     * runs a storage change and reloads the list, errors are shown at the top
     * @param {() => Promise<void>} action
     */
    async function run(action) {
        try {
            setErrorMessage("")
            await action()
            await reload()
        } catch (error) {
            setErrorMessage(error.message)
        }
    }

    const profile = profileState.profile
    const isProfileEmpty =
        profile !== null && SECTION_TYPES.every((type) => !summarizeSection(profile[type.id]).isFilled) && profile.customSections.length === 0

    if (status === "loading" || profileState.status === "loading") return <p role="status" className="py-10 text-ink-3">Loading your CVs</p>
    if (status === "error") return <p role="alert" className="rounded-xl bg-note p-5 text-note-ink">{errorMessage}</p>

    return (
        <div className="flex flex-col gap-8">
            {/* heading and new CV button */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h1 className="m-0 font-display text-4xl font-medium">My CVs</h1>
                    <p className="mt-1 text-ink-2">{cvs.length === 1 ? "1 CV" : `${cvs.length} CVs`}, saved only in this browser.</p>
                </div>
                <Button
                    className="inline-flex items-center justify-center gap-2"
                    onClick={() => setIsNewOpen(true)}
                >
                    <Plus aria-hidden="true" size={18} />
                    New CV
                </Button>
            </div>
            {/* notices */}
            {errorMessage ? <p role="alert" className="rounded-xl bg-note p-5 text-note-ink">{errorMessage}</p> : null}
            {damagedCount > 0 ? (
                <p role="alert" className="rounded-xl bg-note p-5 text-note-ink">
                    {damagedCount} saved CV{damagedCount === 1 ? " is" : "s are"} unreadable and hidden. They have not been changed or deleted. Download your raw data in Settings before doing anything else.
                </p>
            ) : null}
            {isProfileEmpty ? (
                <div role="status" className="flex flex-wrap items-center gap-3 rounded-xl bg-soft p-5">
                    <p className="flex-1">Your master profile is empty, so new CVs will have no content. Fill it in first.</p>
                    <LinkButton to={ROUTES.appProfile} variant="secondary">Open master profile</LinkButton>
                </div>
            ) : null}
            {/* empty state */}
            {cvs.length === 0 ? (
                <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-edge bg-panel px-6 py-16 text-center">
                    <FilePlus2 aria-hidden="true" size={40} strokeWidth={1.5} className="text-accent" />
                    <h2 className="m-0 font-display text-2xl font-medium">Make your first CV</h2>
                    <p className="m-0 max-w-md text-ink-2">Pick a template and a starting point. Everything comes from your master profile, so you only type your details once.</p>
                    <Button onClick={() => setIsNewOpen(true)}>New CV</Button>
                </div>
            ) : (
                /* list, as many columns as fit, never narrower than 17rem */
                <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(17rem,1fr))] gap-5 p-0 lg:gap-6">
                    {cvs.map((cv) => (
                        <CvCard
                            key={cv.id}
                            cv={cv}
                            profile={profile}
                            onRename={(target, name) => run(() => cvStore.put(renameCv(target, name.trim() || target.name)))}
                            onDuplicate={(target) =>
                                run(() => cvStore.put(duplicateCv(target, { id: crypto.randomUUID(), name: `${target.name} copy`, now: Date.now() })))
                            }
                            onFix={(target) =>
                                run(() =>
                                    cvStore.put(createFixedCopy(target, profile, { id: crypto.randomUUID(), name: `${target.name} fixed`, now: Date.now() }))
                                )
                            }
                            onDelete={setCvToDelete}
                        />
                    ))}
                </ul>
            )}
            {/* last backup */}
            <p className="m-0 text-ink-3">
                {lastBackupAt ? `Last backup: ${new Date(lastBackupAt).toLocaleString()}` : "You have not made a backup yet. Your CVs live only in this browser."}
            </p>
            {/* dialogs */}
            <NewCvDialog
                isOpen={isNewOpen}
                initialTemplateId={requestedTemplateId}
                onCancel={() => {
                    setIsNewOpen(false)
                    setSearchParams({})
                }}
                onCreate={(name, startingPointId, templateId) => {
                    setIsNewOpen(false)
                    setSearchParams({})
                    run(() => cvStore.put(createCv(profile, { id: crypto.randomUUID(), name, startingPointId, templateId, now: Date.now() })))
                }}
            />
            <ConfirmDialog
                isOpen={cvToDelete !== null}
                title="Delete this CV?"
                confirmLabel="Delete"
                onCancel={() => setCvToDelete(null)}
                onConfirm={() => {
                    const target = cvToDelete
                    setCvToDelete(null)
                    run(() => cvStore.remove(target.id))
                }}
            >
                {cvToDelete ? `"${cvToDelete.name}" will be removed from this browser. Your master profile is not affected.` : ""}
            </ConfirmDialog>
        </div>
    )
}
