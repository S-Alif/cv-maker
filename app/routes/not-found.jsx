/**
 * not-found.jsx
 * catch all page for urls that match no route. browser only, noindex.
 */
import LinkButton from "../../components/ui/link-button.jsx"
import { ROUTES } from "../../lib/constants/ROUTES.js"

/**
 * page title and noindex for the browser tab
 */
export function meta() {
    return [
        { title: "Page not found" },
        { name: "robots", content: "noindex" }
    ]
}

/**
 * NotFound page
 */
export default function NotFound() {
    return (
        <main id="main-content" className="mx-auto max-w-xl px-6 py-16">
            {/* not found message */}
            <h1 className="text-2xl font-medium">Page not found</h1>
            <p className="mt-3 text-ink-2">That address does not match any page. Your saved CVs are safe in this browser.</p>
            <div className="mt-6">
                <LinkButton to={ROUTES.home}>Back to home</LinkButton>
            </div>
        </main>
    )
}
