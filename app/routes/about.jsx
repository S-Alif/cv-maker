/**
 * about.jsx
 * public page "About".
 */

/**
 * page title and description for the browser tab and search engines
 */
export function meta() {
    return [
        { title: "About" },
        { name: "description", content: "Why this CV maker is free and open source." }
    ]
}

/**
 * About page
 */
export default function About() {
    return (
        <div className="mx-auto max-w-5xl px-6 py-8 md:px-12">
            {/* page heading */}
            <h1 className="font-display text-4xl">About</h1>
        </div>
    )
}
