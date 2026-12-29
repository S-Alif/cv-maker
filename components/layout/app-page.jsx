/**
 * app-page.jsx
 * the page container of every /app page except the CV editor (which fills the whole screen itself).
 * it has no maximum width: the page uses all the space next to the sidebar, so My CVs,
 * the master profile and Settings line up. change the side space for all of them here.
 */

/**
 * @param {{ children: import("react").ReactNode }} props
 */
export default function AppPage({ children }) {
    return <div className="w-full px-4 py-6 sm:px-6 lg:px-10 lg:py-10">{children}</div>
}
