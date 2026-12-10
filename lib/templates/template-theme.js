/**
 * template-theme.js
 * turns a CV style into the plain values templates use for inline styles.
 * templates use inline styles only, so the same markup prints and previews the same.
 */

import { BODY_FONTS, HEADING_FONTS } from "../constants/FONT_OPTIONS.js"

/**
 * css font stack for a font name, with the generic fallback of the known font
 * @param {{ name: string, generic: string }[]} options
 * @param {string} name
 * @param {string} defaultGeneric - used when the font is not in the list (a font from a backup)
 * @returns {string}
 */
function buildFontStack(options, name, defaultGeneric) {
    const known = options.find((option) => option.name === name)
    return `${JSON.stringify(name)}, ${known?.generic ?? defaultGeneric}`
}

/**
 * @param {object} style - the CV style (see styleSchema)
 * @returns {{
 *   accent: string,
 *   headingFont: string,
 *   bodyFont: string,
 *   fontSize: string,
 *   lineHeight: number,
 *   marginMm: number,
 *   sidePercent: number
 * }}
 */
function createTheme(style) {
    return {
        accent: style.accentColor,
        headingFont: buildFontStack(HEADING_FONTS, style.headingFont, "serif"),
        bodyFont: buildFontStack(BODY_FONTS, style.bodyFont, "sans-serif"),
        fontSize: `${style.fontSizePt}pt`,
        lineHeight: style.lineSpacing,
        marginMm: style.marginMm,
        sidePercent: style.sideColumnPercent
    }
}

export { createTheme }
