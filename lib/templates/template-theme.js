/**
 * template-theme.js
 * turns a CV style into the plain values templates use for inline styles.
 * templates use inline styles only, so the same markup prints and previews the same.
 */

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
        headingFont: `${JSON.stringify(style.headingFont)}, Georgia, serif`,
        bodyFont: `${JSON.stringify(style.bodyFont)}, Arial, sans-serif`,
        fontSize: `${style.fontSizePt}pt`,
        lineHeight: style.lineSpacing,
        marginMm: style.marginMm,
        sidePercent: style.sideColumnPercent
    }
}

export { createTheme }
