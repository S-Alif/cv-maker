/**
 * public-layout.jsx
 * shell for the public pages (home, templates, guides, about, privacy): header, content, footer with the free notice.
 * uses the warm color ramp from the design.
 */
import { Link, NavLink, Outlet } from "react-router"
import { SITE } from "../../lib/constants/SITE.js"
import { ROUTES } from "../../lib/constants/ROUTES.js"
import FreeNotice from "./free-notice.jsx"

// header menu items
const menuItems = [
    { label: "Templates", to: ROUTES.templates },
    { label: "Guides", to: ROUTES.guides },
    { label: "Privacy", to: ROUTES.privacy }
]

/**
 * menu link style, the active page is bold
 * @param {{ isActive: boolean }} state
 */
function menuLinkClass({ isActive }) {
    return `py-3 ${isActive ? "font-semibold text-warm-ink" : "text-warm-soft hover:text-warm-ink"}`
}

export default function PublicLayout() {
    return (
        <div className="flex min-h-screen flex-col bg-warm-page text-base text-warm-ink">
            {/* public header */}
            <header className="flex flex-wrap items-center gap-6 px-6 py-4 md:px-12">
                <Link to={ROUTES.home} className="py-3 text-lg font-semibold">{SITE.name}</Link>
                <nav aria-label="Main" className="ml-auto flex gap-6">
                    {menuItems.map((item) => (
                        <NavLink key={item.to} to={item.to} className={menuLinkClass}>
                            {item.label}
                        </NavLink>
                    ))}
                </nav>
            </header>
            {/* page content */}
            <main id="main-content" className="flex-1">
                <Outlet />
            </main>
            {/* free notice footer */}
            <footer className="border-t border-warm-hairline px-6 py-6 text-warm-soft md:px-12">
                <FreeNotice />
            </footer>
        </div>
    )
}
