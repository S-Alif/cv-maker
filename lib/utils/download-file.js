/**
 * download-file.js
 * saves text to the person's device as a file. browser only.
 */

/**
 * @param {string} filename - name of the saved file
 * @param {string} text - file content
 * @param {string} [mimeType] - content type, json by default
 */
function downloadTextFile(filename, text, mimeType = "application/json") {
    const url = URL.createObjectURL(new Blob([text], { type: mimeType }))
    const link = document.createElement("a")
    link.href = url
    link.download = filename
    link.click()
    URL.revokeObjectURL(url)
}

export { downloadTextFile }
