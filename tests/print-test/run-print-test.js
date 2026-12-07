/**
 * run-print-test.js
 * prints print-test.html to pdf in Chromium for A4 and Letter and checks the result.
 *
 * usage: node tests/print-test/run-print-test.js
 * checks per paper size
 *   1. page count is exactly 2
 *   2. the sidebar color is present on every page (needs the `pdftoppm` tool, skipped if missing)
 *   3. text is real selectable text and the last entry is complete (needs `pdftotext`, skipped if missing)
 * exit code is 0 only when every check that ran passed.
 * firefox, safari and edge still need a manual print check, see docs/print-testing.md.
 */
import { createRequire } from "node:module"
import { execFileSync } from "node:child_process"
import { mkdtempSync, readFileSync, writeFileSync, readdirSync } from "node:fs"
import { tmpdir } from "node:os"
import { join, dirname } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const require = createRequire(import.meta.url)
const { chromium } = require("playwright")
const { PDFDocument } = require("pdf-lib")

const pageUrl = pathToFileURL(join(dirname(fileURLToPath(import.meta.url)), "print-test.html")).href
const paperSizes = ["A4", "Letter"]
// sidebar bottle green #1F5C46 as rgb
const sidebarRgb = [31, 92, 70]

/**
 * runs one external tool and returns its stdout, or null when the tool is not installed
 * @param {string} command - tool name
 * @param {string[]} args - tool arguments
 * @returns {Buffer | null}
 */
function runTool(command, args) {
    try {
        return execFileSync(command, args)
    } catch (error) {
        if (error.code === "ENOENT") return null
        throw error
    }
}

/**
 * reads the pixel at 5 percent from the left and 50 percent from the top of a ppm image
 * @param {Buffer} ppmBuffer - binary ppm (P6) file
 * @returns {number[]} rgb values
 */
function sampleSidebarPixel(ppmBuffer) {
    // header is "P6\n<width> <height>\n255\n"
    const header = ppmBuffer.toString("latin1", 0, 40).split(/\s+/)
    const width = Number(header[1])
    const height = Number(header[2])
    const headerLength = ppmBuffer.toString("latin1", 0, 40).match(/^P6\s+\d+\s+\d+\s+255\s/)[0].length
    const x = Math.floor(width * 0.05)
    const y = Math.floor(height * 0.5)
    const offset = headerLength + (y * width + x) * 3
    return [ppmBuffer[offset], ppmBuffer[offset + 1], ppmBuffer[offset + 2]]
}

/**
 * runs every check for one paper size
 * @param {import("playwright").Page} page - playwright page with the test html loaded
 * @param {string} format - "A4" or "Letter"
 * @returns {Promise<string[]>} list of failure messages, empty when all passed
 */
async function checkPaperSize(page, format) {
    const failures = []
    const pdfBuffer = await page.pdf({ format, printBackground: true })
    const pageCount = (await PDFDocument.load(pdfBuffer)).getPageCount()
    if (pageCount !== 2) failures.push(`${format}: expected 2 pages, got ${pageCount}`)

    const workDir = mkdtempSync(join(tmpdir(), "print-test-"))
    const pdfPath = join(workDir, "out.pdf")
    writeFileSync(pdfPath, pdfBuffer)

    // sidebar color on every page
    const rendered = runTool("pdftoppm", ["-r", "30", pdfPath, join(workDir, "page")])
    if (rendered === null) {
        console.log(`${format}: pdftoppm not found, sidebar color check skipped`)
    } else {
        const images = readdirSync(workDir).filter((file) => file.endsWith(".ppm")).sort()
        images.forEach((file, index) => {
            const [red, green, blue] = sampleSidebarPixel(readFileSync(join(workDir, file)))
            const close = Math.abs(red - sidebarRgb[0]) + Math.abs(green - sidebarRgb[1]) + Math.abs(blue - sidebarRgb[2]) < 30
            if (!close) failures.push(`${format}: sidebar color missing on page ${index + 1}, got rgb(${red}, ${green}, ${blue})`)
        })
    }

    // selectable text and a complete last entry
    const text = runTool("pdftotext", [pdfPath, "-"])
    if (text === null) {
        console.log(`${format}: pdftotext not found, text check skipped`)
    } else {
        // pdftotext wraps lines, so collapse whitespace before searching
        const extracted = text.toString("utf8").replace(/\s+/g, " ")
        if (!extracted.includes("Experience")) failures.push(`${format}: heading text is not selectable`)
        if (!extracted.includes("Role number 13, Example Company 13")) failures.push(`${format}: last entry heading is missing`)
        if (!extracted.includes("without asking for help")) failures.push(`${format}: an entry was cut off`)
    }
    return failures
}

const browser = await chromium.launch()
const page = await browser.newPage()
await page.goto(pageUrl)
const allFailures = []
for (const format of paperSizes) {
    const failures = await checkPaperSize(page, format)
    console.log(`${format}: ${failures.length === 0 ? "pass" : "FAIL"}`)
    allFailures.push(...failures)
}
await browser.close()

allFailures.forEach((message) => console.error(message))
process.exit(allFailures.length === 0 ? 0 : 1)
