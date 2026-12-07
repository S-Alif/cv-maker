/**
 * react-router.config.js
 * static hosting setup: no server, public pages are prerendered to html for seo,
 * app pages run in the browser only. the build also writes __spa-fallback.html,
 * point your host's "not found" rule at it so /app/cvs/some-id opens directly.
 */
import { PRERENDER_PATHS } from "./lib/constants/ROUTES.js"

export default {
    // no server rendering at request time
    ssr: false,
    // template and guide detail pages are added here in part 8
    prerender: PRERENDER_PATHS
}
