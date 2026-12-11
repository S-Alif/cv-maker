/**
 * page-shell.jsx
 * the common frame of the text pages (about, privacy): a narrow reading column with a large heading.
 */

/**
 * @param {{ title: string, intro?: string, children: import("react").ReactNode }} props
 */
export default function PageShell({ title, intro, children }) {
    return (
        <div className="mx-auto max-w-3xl px-6 py-12 md:px-12 md:py-20">
            {/* heading */}
            <h1 className="font-display text-5xl leading-tight">{title}</h1>
            {intro ? <p className="mt-5 text-xl text-warm-soft">{intro}</p> : null}
            {/* sections */}
            <div className="mt-12 flex flex-col gap-10 text-lg leading-relaxed">{children}</div>
        </div>
    )
}

/**
 * a titled block of text inside PageShell
 * @param {{ title: string, children: import("react").ReactNode }} props
 */
export function TextSection({ title, children }) {
    return (
        <section className="flex flex-col gap-3">
            <h2 className="font-display text-3xl">{title}</h2>
            {children}
        </section>
    )
}
