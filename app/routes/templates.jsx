/**
 * templates.jsx
 * public page "CV templates": a gallery with a real example of every template. prerendered.
 */
import TemplateCard from "../../components/public/template-card.jsx"
import { SITE } from "../../lib/constants/SITE.js"
import { TEMPLATE_CATALOG } from "../../lib/constants/TEMPLATE_CATALOG.js"

/**
 * page title and description for the browser tab and search engines
 */
export function meta() {
    return [
        { title: `CV templates: free, plain and designed | ${SITE.name}` },
        { name: "description", content: "Plain CV templates that application systems read cleanly, and designed ones for people. Free, and you can change colors, fonts and spacing." }
    ]
}

/**
 * Templates page
 */
export default function Templates() {
    return (
        <div className="mx-auto max-w-6xl px-6 py-12 md:px-12 md:py-20">
            {/* page heading */}
            <h1 className="font-display text-5xl leading-tight">CV templates</h1>
            <p className="mt-5 max-w-2xl text-xl text-warm-soft">
                Every template is free. Pick a plain one when software reads your CV first, and a designed one when a person will. You can switch at any time without retyping anything.
            </p>
            {/* template cards */}
            <ul className="m-0 mt-12 grid gap-8 p-0 md:grid-cols-2 lg:grid-cols-3">
                {TEMPLATE_CATALOG.map((template) => (
                    <TemplateCard
                        key={template.id}
                        template={template}
                    />
                ))}
            </ul>
        </div>
    )
}
