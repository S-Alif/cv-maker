/**
 * ROUTES.js
 * every url path used by the app, so links and the route table never drift apart.
 * public paths are prerendered for seo, paths under /app are browser only.
 */

// public pages, prerendered at build time
const home = "/"
const templates = "/templates"
const guides = "/guides"
const about = "/about"
const privacy = "/privacy"

// app pages, rendered in the browser only and marked noindex
const appProfile = "/app/profile"
const appCvs = "/app/cvs"
const appSettings = "/app/settings"

/**
 * path strings for every static route
 * @type {Record<string, string>}
 */
const ROUTES = {
    home,
    templates,
    guides,
    about,
    privacy,
    appProfile,
    appCvs,
    appSettings
}

/**
 * static public paths handed to react router `prerender`.
 * template and guide detail pages are added in part 8 once their slugs exist.
 * @type {string[]}
 */
const PRERENDER_PATHS = [home, templates, guides, about, privacy]

export { ROUTES, PRERENDER_PATHS }
