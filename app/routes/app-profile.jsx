/**
 * app-profile.jsx
 * app page "Master profile": the one place to enter every detail a CV can use.
 * the editor itself is the shared ProfileForm component.
 */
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
        <div className="mx-auto max-w-[1360px] px-6 py-8 lg:px-10 lg:py-10">
            {/* profile editor */}
            <ProfileForm />
        </div>
    )
}
