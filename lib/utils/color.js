/**
 * color.js
 * small color helpers for templates. input is a six digit hex color such as #1F5C46.
 */

/**
 * relative luminance as defined by WCAG, 0 is black and 1 is white
 * @param {string} hex - six digit hex color
 * @returns {number}
 */
function getLuminance(hex) {
    const channels = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255)
    const [red, green, blue] = channels.map((value) => (value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4))
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue
}

/**
 * contrast ratio between two colors, 1 to 21
 * @param {string} firstHex
 * @param {string} secondHex
 * @returns {number}
 */
function getContrastRatio(firstHex, secondHex) {
    const [lighter, darker] = [getLuminance(firstHex), getLuminance(secondHex)].sort((a, b) => b - a)
    return (lighter + 0.05) / (darker + 0.05)
}

/**
 * white or near black text, whichever reads better on the background
 * @param {string} backgroundHex - six digit hex color
 * @returns {string} hex color of the text
 */
function pickReadableColor(backgroundHex) {
    const light = "#FFFFFF"
    const dark = "#1A211D"
    return getContrastRatio(backgroundHex, light) >= getContrastRatio(backgroundHex, dark) ? light : dark
}

/**
 * a lighter version of a color, mixed with white
 * @param {string} hex - six digit hex color
 * @param {number} whiteRatio - 0 keeps the color, 1 gives white
 * @returns {string} six digit hex color
 */
function mixWithWhite(hex, whiteRatio) {
    const channels = [1, 3, 5].map((start) => {
        const value = parseInt(hex.slice(start, start + 2), 16)
        return Math.round(value + (255 - value) * whiteRatio).toString(16).padStart(2, "0")
    })
    return `#${channels.join("").toUpperCase()}`
}

/**
 * a hex color as rgba text, for lines and meters that sit on a colored background
 * @param {string} hex - "#RRGGBB"
 * @param {number} alpha - 0 (clear) to 1 (solid)
 * @returns {string}
 */
function withAlpha(hex, alpha) {
    const value = hex.replace("#", "")
    const [red, green, blue] = [0, 2, 4].map((start) => parseInt(value.slice(start, start + 2), 16))
    return `rgba(${red}, ${green}, ${blue}, ${alpha})`
}

export { withAlpha, mixWithWhite, getLuminance, getContrastRatio, pickReadableColor }
