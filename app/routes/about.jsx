/**
 * about.jsx
 * public page "About": who made the tool and why it is free. prerendered.
 */
import PageShell, { TextSection } from "../../components/public/page-shell.jsx"
import { SITE } from "../../lib/constants/SITE.js"

/**
 * page title and description for the browser tab and search engines
 */
export function meta() {
    return [
        { title: `About ${SITE.name}` },
        { name: "description", content: `${SITE.name} is a free, open source CV maker built by MD. Shahariar Alif. Your data stays in your browser.` }
    ]
}

/**
 * About page
 */
export default function About() {
    return (
        <PageShell
            title={`About ${SITE.name}`}
            intro="A CV maker that does one job: help you write a good CV without handing your details to anyone."
        >
            <TextSection title="Free, for everyone">
                <p>{SITE.name} is free and open source, built by MD. Shahariar Alif. There are no paid plans, no watermarks and no limit on how many CVs you make or download.</p>
            </TextSection>
            <TextSection title="Why it works this way">
                <p>Most CV sites ask you to create an account and keep your details on their servers, then charge to download. Here, the whole tool runs in your browser. That keeps it free to run, and keeps your phone number and work history out of other people's databases.</p>
            </TextSection>
            <TextSection title="Help improve it">
                <p>
                    The code is public.{" "}
                    {SITE.githubUrl ? (
                        <>
                            You can report a problem, suggest a template or send a fix on{" "}
                            <a href={SITE.githubUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline">GitHub</a>.
                        </>
                    ) : (
                        "You can report a problem, suggest a template or send a fix in the project repository."
                    )}
                </p>
            </TextSection>
        </PageShell>
    )
}
