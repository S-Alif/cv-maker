/**
 * app-cv-editor.jsx
 * app page "CV editor" at /app/cvs/:cvId. the provider is keyed by id so moving
 * from one CV to another starts with a clean state.
 */
import { useParams } from "react-router"
import CvEditorScreen from "../../components/cvs/cv-editor-screen.jsx"
import { CvProvider } from "../../components/cvs/cv-provider.jsx"

/**
 * page title for the browser tab, app pages are not indexed by search engines
 */
export function meta() {
    return [
        { title: "CV editor" },
        { name: "robots", content: "noindex" }
    ]
}

/**
 * AppCvEditor page
 */
export default function AppCvEditor() {
    const { cvId } = useParams()

    return (
        <div className="mx-auto max-w-[1760px] px-6 py-8 lg:px-10 lg:py-10">
            {/* CV editor */}
            <CvProvider
                key={cvId}
                cvId={cvId}
            >
                <CvEditorScreen />
            </CvProvider>
        </div>
    )
}
