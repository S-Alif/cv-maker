/**
 * cv-template-panel.jsx
 * the Template tab of the CV editor: every template as a card with a real thumbnail of this CV.
 * choosing one switches the template at once, content and style choices stay.
 */
import CvThumbnail from "./cv-thumbnail.jsx"
import { useCv } from "./cv-provider.jsx"
import { useProfile } from "../profile/profile-provider.jsx"
import { TEMPLATES } from "../templates/template-registry.jsx"
import { setTemplate } from "../../lib/cv/cv-edits.js"

export default function CvTemplatePanel() {
    const { state, edit } = useCv()
    const { state: profileState } = useProfile()
    const cv = state.cv
    const profile = profileState.profile

    return (
        <fieldset className="m-0 border-0 p-0">
            <legend className="mb-3 p-0 font-medium">Template</legend>
            {/* template cards, as many columns as fit */}
            <div className="grid grid-cols-[repeat(auto-fill,minmax(10rem,1fr))] gap-3">
                {TEMPLATES.map((template) => (
                    <label
                        key={template.id}
                        className="flex cursor-pointer flex-col gap-2 rounded-xl border border-hairline bg-panel p-2 has-checked:border-accent has-checked:bg-tint has-checked:ring-2 has-checked:ring-accent has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
                    >
                        <input
                            type="radio"
                            name="template"
                            value={template.id}
                            checked={cv.templateId === template.id}
                            onChange={() => edit((current) => setTemplate(current, template.id))}
                            className="sr-only"
                        />
                        <div className="overflow-hidden rounded-lg bg-desk px-3 pt-3">
                            <CvThumbnail
                                cv={cv}
                                profile={profile}
                                templateId={template.id}
                                isFluid
                            />
                        </div>
                        <span className="px-1 pb-1">
                            <span className="block font-medium">{template.name}</span>
                            <span className="block text-sm text-ink-3">{template.type === "ats" ? "For application systems" : "Designed"}</span>
                        </span>
                    </label>
                ))}
            </div>
        </fieldset>
    )
}
