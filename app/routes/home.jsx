/**
 * home.jsx
 * public page "Home": what the tool is, how it works in three steps, the privacy promise
 * and a first look at the templates. prerendered.
 */
import { Link } from "react-router"
import LinkButton from "../../components/ui/link-button.jsx"
import TemplateExample from "../../components/public/template-example.jsx"
import { ROUTES } from "../../lib/constants/ROUTES.js"
import { SITE } from "../../lib/constants/SITE.js"

/**
 * page title and description for the browser tab and search engines
 */
export function meta() {
    return [
        { title: `${SITE.name}: free CV maker that keeps your data in your browser` },
        { name: "description", content: "Make a CV for free. Fill in your details once, make as many CVs as you need, and save them as PDF. Your details never leave your browser." }
    ]
}

// the three steps shown under the hero
const steps = [
    {
        title: "Write your details once",
        text: "Your master profile holds everything: jobs, education, skills, projects. Fill in what you have, leave the rest empty."
    },
    {
        title: "Make a CV for each job",
        text: "Pick the sections and entries that fit, reorder them, and reword a line for one CV without touching the others."
    },
    {
        title: "Print or save as PDF",
        text: "The PDF is made by your browser, so the text stays selectable and application systems can read it."
    }
]

/**
 * Home page
 */
export default function Home() {
    return (
        <div>
            {/* hero */}
            <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-12 md:px-12 md:py-20 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="flex flex-col items-start gap-6">
                    <h1 className="font-display text-5xl leading-[1.05] md:text-6xl">A free CV maker that keeps your data in your browser</h1>
                    <p className="max-w-xl text-xl text-warm-soft">
                        No account, no payment and no upload. Your details are saved on your own device, and you can download them as a backup whenever you like.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <LinkButton to={ROUTES.appProfile}>Start your CV</LinkButton>
                        <LinkButton
                            to={ROUTES.templates}
                            variant="secondary"
                        >
                            See the templates
                        </LinkButton>
                    </div>
                </div>
                {/* a real template with example details */}
                <div className="mx-auto w-full max-w-md">
                    <TemplateExample templateId="sidebar" />
                </div>
            </section>
            {/* how it works */}
            <section className="border-y border-warm-hairline bg-warm-panel">
                <div className="mx-auto max-w-6xl px-6 py-14 md:px-12 md:py-20">
                    <h2 className="font-display text-4xl">How it works</h2>
                    <ol className="m-0 mt-10 grid list-none gap-10 p-0 md:grid-cols-3">
                        {steps.map((step, index) => (
                            <li key={step.title} className="flex flex-col gap-3">
                                <span className="font-display text-5xl text-warm-soft">{index + 1}</span>
                                <h3 className="text-xl font-semibold">{step.title}</h3>
                                <p className="text-lg text-warm-soft">{step.text}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>
            {/* privacy promise */}
            <section className="mx-auto max-w-3xl px-6 py-14 md:px-12 md:py-20">
                <h2 className="font-display text-4xl">Your details stay with you</h2>
                <p className="mt-5 text-lg leading-relaxed text-warm-soft">
                    Everything you type is stored in your browser. There is no database behind this site, so there is nothing for anyone to leak, sell or lose. The price of that is that you look after your own data, so download a backup now and then.{" "}
                    <Link to={ROUTES.privacy} className="font-semibold text-warm-ink underline">Read the privacy details</Link>
                </p>
            </section>
        </div>
    )
}
