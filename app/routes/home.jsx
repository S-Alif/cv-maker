/**
 * home.jsx
 * public page "openCV: free CV maker that keeps your data in your browser".
 */

/**
 * page title and description for the browser tab and search engines
 */
export function meta() {
    return [
        { title: "openCV: free CV maker that keeps your data in your browser" },
        { name: "description", content: "Make a CV for free. Your details never leave your browser." }
    ]
}

/**
 * Home page
 */
export default function Home() {
    return (
        <div className="mx-auto max-w-5xl px-6 py-8 md:px-12">
            {/* page heading */}
            <h1 className="font-display text-4xl">A free CV maker that keeps your data in your browser</h1>
        </div>
    )
}
