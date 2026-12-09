/**
 * app-layout.jsx
 * shell for the /app pages: app bar with the main menu, page content, slim footer with the free notice.
 * uses the sage color ramp from the design.
 * the app bar and footer content sit in the same wide container as the editor and My CVs pages,
 * so their edges line up on large screens.
 */
import { NavLink, Outlet } from "react-router"
import { SITE } from "../../lib/constants/SITE.js"
import { ROUTES } from "../../lib/constants/ROUTES.js"
import { ProfileProvider } from "../profile/profile-provider.jsx"
import FreeNotice from "./free-notice.jsx"

// width and side space shared by the app bar and footer content
const containerClass = "mx-auto w-full max-w-[1760px] px-6 lg:px-10"

// main menu items, order is the order on screen
const menuItems = [
    { label: "Profile", to: ROUTES.appProfile },
    { label: "My CVs", to: ROUTES.appCvs },
    { label: "Settings", to: ROUTES.appSettings }
]

/**
 * menu link style, the active page gets the tint background (NavLink also sets aria-current)
 * @param {{ isActive: boolean }} state
 */
function menuLinkClass({ isActive }) {
    return `rounded-lg px-4 py-3 ${isActive ? "bg-tint font-semibold text-accent-dark" : "text-ink-2 hover:bg-soft"}`
}

export default function AppLayout() {
    return (
        <div className="flex min-h-screen flex-col bg-page text-ink">
            {/* app bar */}
            <header className="border-b border-hairline bg-panel">
                <div className={`${containerClass} flex flex-wrap items-center gap-4 py-3`}>
                    <strong className="mr-4 text-xl font-semibold">{SITE.name}</strong>
                    <nav aria-label="Main" className="flex gap-1">
                        {menuItems.map((item) => (
                            <NavLink key={item.to} to={item.to} className={menuLinkClass}>
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>
                    <span className="ml-auto text-ink-3">Saved in this browser</span>
                </div>
            </header>
            {/* page content */}
            <main id="main-content" className="flex-1">
                <ProfileProvider>
                    <Outlet />
                </ProfileProvider>
            </main>
            {/* free notice footer */}
            <footer className="border-t border-hairline bg-panel py-4 text-ink-2">
                <div className={containerClass}>
                    <FreeNotice />
                </div>
            </footer>
        </div>
    )
}
