/**
 * app-profile.jsx
 * app page "Master profile": the one place to enter every detail a CV can use.
 * the editor itself is the shared ProfileForm component.
 */
import AppPage from "../../components/layout/app-page.jsx"
import ProfileForm from "../../components/profile/profile-form.jsx"

/**
 * page title for the browser tab, app pages are not indexed by search engines
 */
export function meta() {
    return [
        { title: "Master profile" },
        { name: "robots", content: "noindex" }
    ]
}

/**
 * AppProfile page
 */
export default function AppProfile() {
    return (
        <AppPage>
            {/* profile editor */}
            <ProfileForm />
        </AppPage>
    )
}
