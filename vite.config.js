/**
 * vite.config.js
 * vite plugins: react router (routing and build) and tailwind css 4.
 */
import { reactRouter } from "@react-router/dev/vite"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "vite"

export default defineConfig({
    plugins: [tailwindcss(), reactRouter()]
})
