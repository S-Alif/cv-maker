/**
 * TEMPLATE_FONTS.js
 * the two font stacks templates use. a template picks one stack, or both (serif headings, sans text),
 * so every design keeps the pairing it was drawn with and the styles panel has no font pickers.
 * both fonts are self hosted with @fontsource and imported in app/app.css.
 *   serif : Gelasio, a metric match for Georgia, loaded at 400, 400 italic and 700
 *   sans  : Ubuntu Sans, a variable font, so any weight from 100 to 800 works
 * the stacks fall back to common system fonts while a font loads.
 */

const FONT_STACKS = {
    serif: "'Gelasio', Georgia, 'Times New Roman', serif",
    sans: "'Ubuntu Sans Variable', 'Ubuntu Sans', system-ui, 'Segoe UI', sans-serif"
}

export { FONT_STACKS }
