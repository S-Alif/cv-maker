/**
 * cv-style-panel.jsx
 * the Style tab of the CV editor: accent color, fonts, text size and spacing, and the photo.
 * every change goes through the CV's own edit history, so undo and redo cover it.
 * a photo chosen from the device is shrunk, saved in the images store, and used by this CV.
 * for a linked CV the first photo also becomes the master profile default photo.
 */
import { useId, useState } from "react"
import Button from "../ui/button.jsx"
import RangeField from "../ui/range-field.jsx"
import { useCv } from "./cv-provider.jsx"
import { useProfile } from "../profile/profile-provider.jsx"
import { ACCENT_PRESETS, BODY_FONTS, HEADING_FONTS } from "../../lib/constants/FONT_OPTIONS.js"
import { resetStyle, setPhotoField, setStyleField } from "../../lib/cv/cv-edits.js"
import { getPhotoImageId } from "../../lib/cv/cv-resolve.js"
import { setDefaultPhoto } from "../../lib/profile/profile-edits.js"
import { imageStore } from "../../lib/storage/stores.js"
import { getContrastRatio } from "../../lib/utils/color.js"
import { resizePhoto } from "../../lib/utils/image-resize.js"

// shared look of selects
const selectClass = "min-h-11 w-full rounded-lg border border-edge bg-panel px-3"

/**
 * @param {{ title: string, children: import("react").ReactNode }} props - a titled group of controls
 */
function Group({ title, children }) {
    return (
        <section className="flex flex-col gap-5 rounded-xl border border-hairline bg-panel p-6">
            <h2 className="text-lg font-semibold">{title}</h2>
            {children}
        </section>
    )
}

export default function CvStylePanel() {
    const { state, edit } = useCv()
    const { state: profileState, edit: editProfile } = useProfile()
    const headingId = useId()
    const bodyId = useId()
    const shapeId = useId()
    const fileId = useId()
    const colorId = useId()
    const [photoError, setPhotoError] = useState("")
    const [isBusy, setIsBusy] = useState(false)

    const cv = state.cv
    const style = cv.style
    const hasPhoto = getPhotoImageId(cv, profileState.profile) !== null
    const isHardToRead = getContrastRatio(style.accentColor, "#FFFFFF") < 4.5

    /**
     * @param {string} field
     * @returns {(value: string | number) => void} change handler for one style field
     */
    const changeStyle = (field) => (value) => edit((current) => setStyleField(current, field, value), `style.${field}`)

    /**
     * @param {string} field
     * @returns {(value: string | number | boolean) => void} change handler for one photo field
     */
    const changePhoto = (field) => (value) => edit((current) => setPhotoField(current, field, value), `photo.${field}`)

    /**
     * shrinks and saves the chosen photo, then points this CV at it
     * @param {File | undefined} file
     */
    async function handleFile(file) {
        if (!file) return
        setPhotoError("")
        setIsBusy(true)
        try {
            const { blob, width, height, mimeType } = await resizePhoto(file)
            const imageId = crypto.randomUUID()
            await imageStore.put({
                id: imageId,
                mimeType,
                width,
                height,
                source: "device",
                sourceUrl: "",
                createdAt: Date.now(),
                blob
            })
            edit((current) => setPhotoField(setPhotoField(current, "imageId", imageId), "isHidden", false))
            if (!cv.isFixed && profileState.profile?.defaultPhotoId == null) editProfile((profile) => setDefaultPhoto(profile, imageId))
        } catch (error) {
            setPhotoError(error.message)
        } finally {
            setIsBusy(false)
        }
    }

    return (
        <div className="flex flex-col gap-6">
            {/* color */}
            <Group title="Color">
                <div className="flex flex-wrap gap-3">
                    {ACCENT_PRESETS.map((preset) => (
                        <button
                            key={preset.color}
                            type="button"
                            aria-label={preset.name}
                            aria-pressed={style.accentColor.toLowerCase() === preset.color.toLowerCase()}
                            onClick={() => changeStyle("accentColor")(preset.color)}
                            style={{ background: preset.color }}
                            className="size-11 rounded-full border-2 border-white outline-offset-2 aria-pressed:outline-2 aria-pressed:outline-ink"
                        />
                    ))}
                </div>
                <div className="flex items-center gap-3">
                    <label htmlFor={colorId} className="font-medium">Any color</label>
                    <input
                        id={colorId}
                        type="color"
                        value={style.accentColor}
                        onChange={(event) => changeStyle("accentColor")(event.target.value.toUpperCase())}
                        className="h-11 w-16 rounded-lg border border-edge bg-panel"
                    />
                    <span className="text-ink-2">{style.accentColor}</span>
                </div>
                {isHardToRead ? <p className="rounded-lg bg-note p-3 text-note-ink">This color is light, so names and headings may be hard to read on white paper. Choose a darker one.</p> : null}
            </Group>
            {/* fonts */}
            <Group title="Fonts">
                <div className="flex flex-col gap-2">
                    <label htmlFor={headingId} className="font-medium">Headings</label>
                    <select
                        id={headingId}
                        value={style.headingFont}
                        onChange={(event) => changeStyle("headingFont")(event.target.value)}
                        className={selectClass}
                    >
                        {HEADING_FONTS.map((font) => (
                            <option key={font.name} value={font.name}>{font.name}</option>
                        ))}
                    </select>
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor={bodyId} className="font-medium">Text</label>
                    <select
                        id={bodyId}
                        value={style.bodyFont}
                        onChange={(event) => changeStyle("bodyFont")(event.target.value)}
                        className={selectClass}
                    >
                        {BODY_FONTS.map((font) => (
                            <option key={font.name} value={font.name}>{font.name}</option>
                        ))}
                    </select>
                </div>
            </Group>
            {/* size and spacing */}
            <Group title="Size and spacing">
                <RangeField label="Text size" value={style.fontSizePt} min={8} max={14} step={0.5} unit=" pt" onChange={changeStyle("fontSizePt")} />
                <RangeField label="Line spacing" value={style.lineSpacing} min={1} max={2} step={0.05} onChange={changeStyle("lineSpacing")} />
                <RangeField label="Page margin" value={style.marginMm} min={5} max={40} step={1} unit=" mm" onChange={changeStyle("marginMm")} />
                <RangeField label="Side column width (Margin template)" value={style.sideColumnPercent} min={25} max={45} step={1} unit="%" onChange={changeStyle("sideColumnPercent")} />
            </Group>
            {/* photo */}
            <Group title="Photo">
                <div className="flex flex-wrap items-center gap-3">
                    <label htmlFor={fileId} className="inline-flex min-h-11 cursor-pointer items-center rounded-lg bg-accent px-5 font-semibold text-white hover:bg-accent-dark">
                        {isBusy ? "Saving photo" : hasPhoto ? "Change photo" : "Choose photo"}
                    </label>
                    <input
                        id={fileId}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        disabled={isBusy}
                        onChange={(event) => {
                            handleFile(event.target.files[0])
                            event.target.value = ""
                        }}
                        className="sr-only"
                    />
                    {cv.photo.imageId !== null ? <Button variant="secondary" onClick={() => changePhoto("imageId")(null)}>Remove photo</Button> : null}
                </div>
                <p className="text-ink-3">The photo is shrunk and saved only in this browser. Many employers prefer CVs without photos, so you can hide it for a CV.</p>
                {photoError ? <p role="alert" className="rounded-lg bg-note p-3 text-note-ink">{photoError}</p> : null}
                {hasPhoto ? (
                    <>
                        <label className="flex min-h-11 items-center gap-3">
                            <input
                                type="checkbox"
                                checked={cv.photo.isHidden}
                                onChange={(event) => changePhoto("isHidden")(event.target.checked)}
                                className="size-5 accent-accent"
                            />
                            Hide the photo in this CV
                        </label>
                        <div className="flex flex-col gap-2">
                            <label htmlFor={shapeId} className="font-medium">Shape</label>
                            <select
                                id={shapeId}
                                value={cv.photo.shape}
                                onChange={(event) => changePhoto("shape")(event.target.value)}
                                className={selectClass}
                            >
                                <option value="circle">Circle</option>
                                <option value="square">Square</option>
                                <option value="rounded">Rounded square</option>
                                <option value="arch">Arch</option>
                            </select>
                        </div>
                        <RangeField label="Size" value={cv.photo.sizeMm} min={15} max={60} step={1} unit=" mm" onChange={changePhoto("sizeMm")} />
                        <RangeField label="Move photo left or right" value={cv.photo.cropXPercent} min={0} max={100} step={1} unit="%" onChange={changePhoto("cropXPercent")} />
                        <RangeField label="Move photo up or down" value={cv.photo.cropYPercent} min={0} max={100} step={1} unit="%" onChange={changePhoto("cropYPercent")} />
                    </>
                ) : null}
            </Group>
            {/* reset */}
            <div>
                <Button variant="secondary" onClick={() => edit((current) => resetStyle(current))}>Reset color, fonts and spacing</Button>
            </div>
        </div>
    )
}
