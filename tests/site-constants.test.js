// tests for lib/constants/SITE.js and lib/constants/ROUTES.js
import test from "node:test"
import assert from "node:assert/strict"
import { SITE } from "../lib/constants/SITE.js"
import { ROUTES, PRERENDER_PATHS } from "../lib/constants/ROUTES.js"

test("free notice text and link label are the agreed wording", () => {
    assert.equal(
        `${SITE.noticeText} ${SITE.noticeLinkLabel}`,
        "CvMaker is free and open source, built by MD. Shahariar Alif. You never need to pay to use it. Get it on GitHub"
    )
})

test("notice text starts with the product name so a rename is one edit", () => {
    assert.ok(SITE.noticeText.startsWith(SITE.name))
})

test("prerender paths are static public paths only", () => {
    for (const path of PRERENDER_PATHS) {
        assert.ok(path.startsWith("/"), `${path} must start with a slash`)
        assert.ok(!path.includes(":"), `${path} must not have params`)
        assert.ok(!path.startsWith("/app"), `${path} must not be an app page`)
    }
})

test("every route path is unique", () => {
    const paths = Object.values(ROUTES)
    assert.equal(new Set(paths).size, paths.length)
})

test("every template in the catalog has its own prerendered page", async () => {
    const { TEMPLATE_CATALOG } = await import("../lib/constants/TEMPLATE_CATALOG.js")
    for (const template of TEMPLATE_CATALOG) {
        assert.ok(PRERENDER_PATHS.includes(`/templates/${template.id}`))
    }
    assert.equal(new Set(TEMPLATE_CATALOG.map((template) => template.id)).size, TEMPLATE_CATALOG.length)
})

test("example CV uses the template and the example profile", async () => {
    const { createExampleCv } = await import("../lib/templates/example-cv.js")
    const { buildCvDocument } = await import("../lib/cv/cv-document.js")
    const { cv, profile } = createExampleCv("sidebar")
    assert.equal(cv.templateId, "sidebar")
    assert.equal(buildCvDocument(cv, profile).header.name, "Nadia Rahman")
})
