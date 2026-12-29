/**
 * app-layout.jsx
 * shell for the /app pages.
 *   desktop (lg and up): a fixed left sidebar with the brand, the three main pages,
 *     the save status and the free notice. the page scrolls next to it.
 *   phone and tablet: a slim top bar with the brand, and a tab bar fixed at the bottom
 *     with the same three pages, so the main menu is always under the thumb.
 * the page content has no width limit here, each page sets its own max width.
 * uses the sage color ramp from app/app.css.
 */
import { FileText, Globe, HardDrive, Settings, UserRound } from "lucide-react"
import { Link, NavLink, Outlet } from "react-router"
import { SITE } from "../../lib/constants/SITE.js"
import { ROUTES } from "../../lib/constants/ROUTES.js"
import { ProfileProvider } from "../profile/profile-provider.jsx"
import FreeNotice from "./free-notice.jsx"

// main menu items, order is the order on screen
const menuItems = [
    {
        label: "My CVs",
        to: ROUTES.appCvs,
        Icon: FileText
    },
    {
        label: "Master profile",
        to: ROUTES.appProfile,
        Icon: UserRound
    },
    {
        label: "Settings",
        to: ROUTES.appSettings,
        Icon: Settings
    }
]

/**
 * sidebar link style. the active page gets the tint background and a bar on the left
 * (NavLink also sets aria-current="page" for screen readers)
 * @param {{ isActive: boolean }} state
 */
function sidebarLinkClass({ isActive }) {
    const base = "flex min-h-12 items-center gap-3 rounded-lg px-3 text-base no-underline"
    return isActive
        ? `${base} bg-tint font-semibold text-accent-dark shadow-[inset_3px_0_0_var(--color-accent)]`
        : `${base} text-ink-2 hover:bg-soft hover:text-ink`
}

/**
 * bottom tab style, an icon above a label. every tab is at least 56px tall
 * @param {{ isActive: boolean }} state
 */
function tabLinkClass({ isActive }) {
    const base = "flex min-h-14 flex-col items-center justify-center gap-0.5 text-xs no-underline"
    return isActive ? `${base} font-semibold text-accent-dark` : `${base} text-ink-2`
}

/**
 * the brand name, links back to the public site
 */
function Brand() {
    return (
        <Link
            to={ROUTES.home}
            className="font-display text-2xl font-medium text-ink no-underline"
        >
            {SITE.name}
        </Link>
    )
}

export default function AppLayout() {
    return (
        <div className="min-h-screen bg-page text-ink lg:flex">
            {/* desktop sidebar */}
            <aside className="hidden w-64 shrink-0 flex-col gap-6 border-r border-hairline bg-panel px-4 py-6 lg:sticky lg:top-0 lg:flex lg:h-screen lg:overflow-y-auto">
                <div className="px-3">
                    <Brand />
                </div>
                {/* main menu */}
                <nav aria-label="Main">
                    <ul className="m-0 flex list-none flex-col gap-1 p-0">
                        {menuItems.map(({ label, to, Icon }) => (
                            <li key={to}>
                                <NavLink to={to} className={sidebarLinkClass}>
                                    <Icon aria-hidden="true" size={20} strokeWidth={1.75} />
                                    {label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>
                {/* save status, link to the site and the free notice */}
                <div className="mt-auto flex flex-col gap-4">
                    <Link
                        to={ROUTES.home}
                        className="flex min-h-12 items-center gap-3 rounded-lg px-3 text-ink-2 no-underline hover:bg-soft hover:text-ink"
                    >
                        <Globe aria-hidden="true" size={20} strokeWidth={1.75} />
                        Website
                    </Link>
                    <p className="m-0 flex items-start gap-2 px-3 text-ink-3">
                        <HardDrive aria-hidden="true" size={18} strokeWidth={1.75} className="mt-0.5 shrink-0" />
                        Saved in this browser only
                    </p>
                    <div className="rounded-lg bg-soft p-3 text-ink-2">
                        <FreeNotice />
                    </div>
                </div>
            </aside>

            <div className="flex min-w-0 flex-1 flex-col">
                {/* phone top bar */}
                <header className="flex min-h-14 items-center justify-between border-b border-hairline bg-panel px-4 lg:hidden">
                    <Brand />
                    <span className="text-sm text-ink-3">Saved in this browser</span>
                </header>

                {/* page content, room at the bottom on phones for the tab bar */}
                <main id="main-content" className="flex-1 pb-20 lg:pb-0">
                    <ProfileProvider>
                        <Outlet />
                    </ProfileProvider>
                </main>

                {/* phone footer with the free notice */}
                <footer className="border-t border-hairline bg-panel px-4 py-4 pb-24 text-ink-2 lg:hidden">
                    <FreeNotice />
                </footer>
            </div>

            {/* phone tab bar */}
            <nav
                aria-label="Main"
                className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-panel lg:hidden"
                style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
            >
                <ul className="m-0 grid list-none grid-cols-3 p-0">
                    {menuItems.map(({ label, to, Icon }) => (
                        <li key={to}>
                            <NavLink to={to} className={tabLinkClass}>
                                <Icon aria-hidden="true" size={22} strokeWidth={1.75} />
                                {label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    )
}
