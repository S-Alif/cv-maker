/**
 * app-cvs.jsx
 * app page "My CVs": every saved CV with create, rename, duplicate, fixed copy and delete.
 */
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
        <div className="mx-auto max-w-[1760px] px-6 py-8 lg:px-10 lg:py-10">
            {/* CV list */}
            <CvList />
        </div>
    )
}
