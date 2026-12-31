/**
 * react-router.config.js
 * static hosting setup: no server, public pages are prerendered to html for seo,
 * app pages run in the browser only. the build also writes __spa-fallback.html,
 * point your host's "not found" rule at it so /app/cvs/some-id opens directly.
 * BASE_PATH is the folder the site is served from, such as "/cv-maker/" on GitHub Pages.
 * leave it unset for a site at the root of a domain (and for npm run dev).
 */
import { PRERENDER_PATHS } from "./lib/constants/ROUTES.js"

export default {
    // sub folder hosting, must end with a slash, must match `base` in vite.config.js
    basename: process.env.BASE_PATH ?? "/",
    // no server rendering at request time
    ssr: false,
    // every public path, including one page per template
    prerender: PRERENDER_PATHS
}
