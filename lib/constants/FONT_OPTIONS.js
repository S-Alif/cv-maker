/**
 * FONT_OPTIONS.js
 * fonts the style panel offers. every font is self hosted with @fontsource and imported in app/app.css.
 * `name` is what is saved in the CV and used in css, it must match the font family name.
 * `generic` is the css fallback family used while the font loads or when it is missing.
 * to add a font: install its @fontsource package, import the weights in app/app.css, add a line here.
 */

// fonts for titles and section headings (drawn at weight 500)
const HEADING_FONTS = [
    { name: "Fraunces", generic: "serif" },
    { name: "Newsreader", generic: "serif" },
    { name: "Playfair Display", generic: "serif" },
    { name: "Lora", generic: "serif" },
    { name: "Merriweather", generic: "serif" },
    { name: "Instrument Sans", generic: "sans-serif" },
    { name: "Poppins", generic: "sans-serif" },
    { name: "Space Grotesk", generic: "sans-serif" }
]

// fonts for the text of the CV (drawn at weight 400, bold parts at 600 or 700)
const BODY_FONTS = [
    { name: "Source Sans 3", generic: "sans-serif" },
    { name: "Inter", generic: "sans-serif" },
    { name: "Lato", generic: "sans-serif" },
    { name: "Open Sans", generic: "sans-serif" },
    { name: "Roboto", generic: "sans-serif" },
    { name: "IBM Plex Sans", generic: "sans-serif" },
    { name: "Work Sans", generic: "sans-serif" },
    { name: "Merriweather", generic: "serif" }
]

// accent colors offered as quick choices, any color can still be picked
const ACCENT_PRESETS = [
    { name: "Forest", color: "#1F5C46" },
    { name: "Navy", color: "#1E3A5F" },
    { name: "Plum", color: "#5B2A5E" },
    { name: "Brick", color: "#8A2F2F" },
    { name: "Ochre", color: "#8A5A12" },
    { name: "Teal", color: "#0F5C66" },
    { name: "Slate", color: "#37424D" },
    { name: "Ink", color: "#1A211D" }
]

export { HEADING_FONTS, BODY_FONTS, ACCENT_PRESETS }
