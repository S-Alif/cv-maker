/**
 * vite.config.js
 * vite plugins: react router (routing and build) and tailwind css 4.
 * base is the folder the built site is served from (BASE_PATH, see react-router.config.js).
 */
import { reactRouter } from "@react-router/dev/vite"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "vite"

export default defineConfig({
    base: process.env.BASE_PATH ?? "/",
    plugins: [tailwindcss(), reactRouter()]
})
