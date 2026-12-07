/**
 * routes.js
 * the route table. public pages use the public layout, /app pages use the app layout.
 * to add a page: create a file in app/routes and add one line here.
 * paths come from lib/constants/ROUTES.js where they are listed.
 */
import { index, layout, route } from "@react-router/dev/routes"

export default [
    // public pages, prerendered for seo
    layout("../components/layout/public-layout.jsx", [
        index("routes/home.jsx"),
        route("templates", "routes/templates.jsx"),
        route("templates/:slug", "routes/template-detail.jsx"),
        route("guides", "routes/guides.jsx"),
        route("guides/:slug", "routes/guide-detail.jsx"),
        route("about", "routes/about.jsx"),
        route("privacy", "routes/privacy.jsx")
    ]),

    // app pages, browser only
    layout("../components/layout/app-layout.jsx", [
        route("app/profile", "routes/app-profile.jsx"),
        route("app/cvs", "routes/app-cvs.jsx"),
        route("app/cvs/:cvId", "routes/app-cv-editor.jsx"),
        route("app/settings", "routes/app-settings.jsx")
    ]),

    // anything else
    route("*", "routes/not-found.jsx")
]
