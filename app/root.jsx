/**
 * root.jsx
 * document shell for the whole app: html tag, head, skip link, error boundary.
 * every page renders inside <Outlet /> below this file.
 */
import { Links, Meta, Outlet, Scripts, ScrollRestoration, isRouteErrorResponse } from "react-router"
import "./app.css"

/**
 * html document wrapper used by react router for every page
 * @param {{ children: import("react").ReactNode }} props
 */
export function Layout({ children }) {
    return (
        <html lang="en">
            <head>
                <meta charSet="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
                <Meta />
                <Links />
            </head>
            <body>
                {/* skip link, first tab stop so keyboard users can jump past the menu */}
                <a
                    href="#main-content"
                    className="absolute left-4 top-2 z-50 -translate-y-20 rounded-lg bg-accent px-4 py-3 font-semibold text-white focus:translate-y-0"
                >
                    Skip to content
                </a>
                {children}
                <ScrollRestoration />
                <Scripts />
            </body>
        </html>
    )
}

/**
 * root component, renders the matched route
 */
export default function App() {
    return <Outlet />
}

/**
 * shown while the browser app starts (spa mode renders this first)
 */
export function HydrateFallback() {
    return <p className="p-6 text-ink-2">Loading</p>
}

/**
 * plain error screen for any route error, including 404 from react router
 * @param {{ error: unknown }} props
 */
export function ErrorBoundary({ error }) {
    const isRouteError = isRouteErrorResponse(error)
    const title = isRouteError && error.status === 404 ? "Page not found" : "Something went wrong"
    return (
        <main id="main-content" className="mx-auto max-w-xl p-6">
            {/* error message display */}
            <h1 className="text-2xl font-medium">{title}</h1>
            <p className="mt-2 text-ink-2">Your saved CVs are safe in this browser. Go back to the home page and try again.</p>
            <a href={import.meta.env.BASE_URL} className="mt-4 inline-block font-semibold text-accent underline">Back to home</a>
        </main>
    )
}
