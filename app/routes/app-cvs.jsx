/**
 * app-cvs.jsx
 * app page "My CVs": every saved CV with create, rename, duplicate, fixed copy and delete.
 */
import AppPage from "../../components/layout/app-page.jsx"
import CvList from "../../components/cvs/cv-list.jsx"

/**
 * page title for the browser tab, app pages are not indexed by search engines
 */
export function meta() {
    return [
        { title: "My CVs" },
        { name: "robots", content: "noindex" }
    ]
}

/**
 * AppCvs page
 */
export default function AppCvs() {
    return (
        <AppPage>
            {/* CV list */}
            <CvList />
        </AppPage>
    )
}
