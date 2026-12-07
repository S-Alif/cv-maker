/**
 * guide-detail.jsx
 * public page "CV guide". empty for now
 */

/**
 * page title and description for the browser tab and search engines
 */
export function meta() {
    return [
        { title: "CV guide" },
        { name: "description", content: "One CV writing guide." }
    ]
}

/**
 * GuideDetail page
 */
export default function GuideDetail() {
    return (
        <div className="mx-auto max-w-5xl px-6 py-8 md:px-12">
            {/* page heading */}
            <h1 className="font-display text-4xl">CV guide</h1>
        </div>
    )
}
