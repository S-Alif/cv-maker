/**
 * safe-url.js
 * the one place that decides which links are allowed. user text and imported backups
 * can hold any string, so every link is checked here before it is saved or rendered.
 */

// protocols allowed for links in a CV
const ALLOWED_PROTOCOLS = ["https:", "http:", "mailto:", "tel:"]

/**
 * true when the value is an absolute url with an allowed protocol
 * @param {string} value - link text typed by a person or read from a file
 * @param {string[]} [allowedProtocols] - protocols to accept, for example ["https:"] for image links
 * @returns {boolean}
 */
function isSafeUrl(value, allowedProtocols = ALLOWED_PROTOCOLS) {
    try {
        return allowedProtocols.includes(new URL(value).protocol)
    } catch {
        return false
    }
}

/**
 * returns the link when it is safe, otherwise an empty string. use this when rendering.
 * @param {string} value - link text
 * @returns {string}
 */
function safeUrl(value) {
    return isSafeUrl(value) ? value : ""
}

export { 
    isSafeUrl, 
    safeUrl, 
    ALLOWED_PROTOCOLS 
}
