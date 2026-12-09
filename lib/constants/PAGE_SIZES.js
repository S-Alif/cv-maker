/**
 * PAGE_SIZES.js
 * paper sizes a CV can be printed on, in millimetres.
 * the keys match the `pageSize` values allowed by the CV style schema.
 */

// pixels in one millimetre on screen (css defines 96 pixels per inch)
const PIXELS_PER_MM = 96 / 25.4

/**
 * paper dimensions by name
 * @type {Record<"A4" | "Letter", { widthMm: number, heightMm: number }>}
 */
const PAGE_SIZES = {
    A4: {
        widthMm: 210,
        heightMm: 297
    },
    Letter: {
        widthMm: 215.9,
        heightMm: 279.4
    }
}

export { PAGE_SIZES, PIXELS_PER_MM }
