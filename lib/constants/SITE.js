/**
 * SITE.js
 * one place for the product name, the repo and site urls and the free notice wording.
 *
 * OWNER: paste your urls below, nothing else in the project needs editing.
 * renaming the product? change `name` only, the notice text follows it.
 */

// product name shown in the header, titles and the free notice
const name = "CvMaker"

// paste the github repo url here, example "https://github.com/your-name/your-repo"
// while empty, the free notice shows plain text instead of a dead link
const githubUrl = "https://github.com/S-Alif/cv-maker.git"

// paste the live site url here, used later for canonical links and the sitemap
const siteUrl = ""

// first part of the free notice, never remove it, it is how people learn the tool is free
const noticeText = `${name} is free and open source, built by MD. Shahariar Alif. You never need to pay to use it.`

// text of the notice link that points to the repo
const noticeLinkLabel = "Get it on GitHub"

/**
 * all site level settings in one object
 * @type {{ name: string, githubUrl: string, siteUrl: string, noticeText: string, noticeLinkLabel: string }}
 */
const SITE = {
    name,
    githubUrl,
    siteUrl,
    noticeText,
    noticeLinkLabel
}

export { SITE }
