/**
 * template-card.jsx
 * one card of the templates gallery: a real example, the name, the type and one line about it.
 * the whole card is a link to the template page.
 */
import { Link } from "react-router"
import TemplateExample from "./template-example.jsx"
import { ROUTES } from "../../lib/constants/ROUTES.js"

/**
 * @param {{ template: { id: string, name: string, type: "ats" | "designed", description: string } }} props
 */
export default function TemplateCard({ template }) {
    return (
        <li className="list-none">
            <Link
                to={`${ROUTES.templates}/${template.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-warm-hairline bg-warm-panel"
            >
                {/* example */}
                <div className="bg-warm-page px-8 pt-8">
                    <TemplateExample
                        templateId={template.id}
                        maxHeightRatio={0.8}
                    />
                </div>
                {/* name and wording */}
                <div className="flex flex-col gap-2 p-6">
                    <h2 className="font-display text-2xl group-hover:underline">{template.name}</h2>
                    <p>
                        <span className="inline-block rounded-full border border-warm-hairline px-3 py-1 text-sm text-warm-soft">
                            {template.type === "ats" ? "For application systems" : "Designed"}
                        </span>
                    </p>
                    <p className="text-warm-soft">{template.description}</p>
                </div>
            </Link>
        </li>
    )
}
