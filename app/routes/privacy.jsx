/**
 * privacy.jsx
 * public page "Privacy": exactly what is stored, where, and what is not collected. prerendered.
 * keep this page true to the code: if the app starts sending data anywhere, change this page first.
 */
import PageShell, { TextSection } from "../../components/public/page-shell.jsx"
import { SITE } from "../../lib/constants/SITE.js"

/**
 * page title and description for the browser tab and search engines
 */
export function meta() {
    return [
        { title: `Privacy | ${SITE.name}` },
        { name: "description", content: `${SITE.name} saves your CV details only in your own browser. No account, no database, no upload.` }
    ]
}

/**
 * Privacy page
 */
export default function Privacy() {
    return (
        <PageShell
            title="Privacy"
            intro="The short version: what you type stays on your device."
        >
            <TextSection title="What is saved, and where">
                <p>Your master profile, your CVs and any photo you choose are saved in your browser's own storage (IndexedDB) on the device you are using. They are not sent to a server, and the site has no database or user accounts.</p>
                <p>A photo you choose is shrunk in your browser before it is saved. The original file is not kept.</p>
            </TextSection>
            <TextSection title="PDF files">
                <p>Your PDF is made by your browser's print function on your device. Nothing is uploaded to create it.</p>
            </TextSection>
            <TextSection title="What this means for you">
                <ul className="flex list-disc flex-col gap-2 pl-6">
                    <li>Nobody else can see your CVs, and nobody can recover them for you.</li>
                    <li>Clearing site data, using a private window, or changing browser or device removes or hides your CVs.</li>
                    <li>Download a backup from Settings now and then, and keep the file somewhere safe. A backup file contains everything you entered, so treat it like the CV itself.</li>
                </ul>
            </TextSection>
            <TextSection title="Fonts and other requests">
                <p>Fonts are served from this site, not from a font company. Like any website, whoever hosts this site can see ordinary request records, such as the time of a visit and the page asked for, but not what you type into the editor.</p>
            </TextSection>
            <TextSection title="Questions">
                <p>
                    {SITE.githubUrl ? (
                        <>
                            Ask on <a href={SITE.githubUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline">GitHub</a>. The code is open, so you can also check these statements yourself.
                        </>
                    ) : (
                        "The code is open, so you can check these statements yourself."
                    )}
                </p>
            </TextSection>
        </PageShell>
    )
}
