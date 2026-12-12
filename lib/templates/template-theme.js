/**
 * template-theme.js
 * turns a CV style into the plain values templates use for inline styles.
 * templates use inline styles only, so the same markup prints and previews the same.
 * fonts are not part of the theme: each template uses its own (see lib/constants/TEMPLATE_FONTS.js).
 */

/**
 * @param {object} style - the CV style (see styleSchema)
 * @returns {{
 *   accent: string,
 *   fontSize: string,
 *   lineHeight: number,
 *   marginMm: number,
 *   sidePercent: number
 * }}
 */
function createTheme(style) {
    return {
        accent: style.accentColor,
        fontSize: `${style.fontSizePt}pt`,
        lineHeight: style.lineSpacing,
        marginMm: style.marginMm,
        sidePercent: style.sideColumnPercent
    }
}

export { createTheme }
