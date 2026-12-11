/**
 * template-detail.jsx
 * public page "CV template" at /templates/:slug. the slug is the template id.
 * shows a full page example, what the template is for, and a link to start with it.
 * one page per template is prerendered, see PRERENDER_PATHS in lib/constants/ROUTES.js.
 */
import { Link, useParams } from "react-router"
import LinkButton from "../../components/ui/link-button.jsx"
import TemplateExample from "../../components/public/template-example.jsx"
import { ROUTES } from "../../lib/constants/ROUTES.js"
import { SITE } from "../../lib/constants/SITE.js"
import { TEMPLATE_CATALOG } from "../../lib/constants/TEMPLATE_CATALOG.js"

/**
 * @param {string | undefined} slug
 * @returns {object | undefined} the template with this id
 */
function findTemplate(slug) {
    return TEMPLATE_CATALOG.find((template) => template.id === slug)
}

/**
 * page title and description for the browser tab and search engines
 * @param {{ params: { slug?: string } }} args
 */
export function meta({ params }) {
    const template = findTemplate(params.slug)
    if (!template) return [{ title: `Template not found | ${SITE.name}` }, { name: "robots", content: "noindex" }]
    return [
        { title: `${template.name} CV template | ${SITE.name}` },
        { name: "description", content: `${template.description} ${template.bestFor}` }
    ]
}

/**
 * TemplateDetail page
 */
export default function TemplateDetail() {
    const { slug } = useParams()
    const template = findTemplate(slug)

    // unknown address
    if (!template) {
        return (
            <div className="mx-auto max-w-3xl px-6 py-12 md:px-12 md:py-20">
                <h1 className="font-display text-5xl">Template not found</h1>
                <p className="mt-5 text-xl text-warm-soft">There is no template with that address.</p>
                <div className="mt-8">
                    <LinkButton to={ROUTES.templates}>See all templates</LinkButton>
                </div>
            </div>
        )
    }

    return (
        <div className="mx-auto max-w-6xl px-6 py-12 md:px-12 md:py-20">
            {/* back link */}
            <Link to={ROUTES.templates} className="inline-flex min-h-11 items-center text-warm-soft underline">All templates</Link>
            <div className="mt-6 grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
                {/* wording */}
                <div className="flex flex-col items-start gap-6">
                    <h1 className="font-display text-5xl leading-tight">{template.name}</h1>
                    <p className="text-xl text-warm-soft">{template.description}</p>
                    <div>
                        <h2 className="text-lg font-semibold">Best for</h2>
                        <p className="mt-1 text-lg text-warm-soft">{template.bestFor}</p>
                    </div>
                    <div>
                        <h2 className="text-lg font-semibold">What you get</h2>
                        <ul className="mt-2 flex list-disc flex-col gap-2 pl-6 text-lg text-warm-soft">
                            {template.details.map((detail) => (
                                <li key={detail}>{detail}</li>
                            ))}
                        </ul>
                    </div>
                    <LinkButton to={`${ROUTES.appCvs}?template=${template.id}`}>Start a CV with this template</LinkButton>
                    <p className="text-warm-soft">The example uses made up details. You can change the template at any time.</p>
                </div>
                {/* full page example */}
                <TemplateExample templateId={template.id} />
            </div>
        </div>
    )
}
