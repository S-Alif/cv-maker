// tests for lib/constants/SITE.js and lib/constants/ROUTES.js
import test from "node:test"
import assert from "node:assert/strict"
import { SITE } from "../lib/constants/SITE.js"
import { ROUTES, PRERENDER_PATHS } from "../lib/constants/ROUTES.js"

test("free notice text and link label are the agreed wording", () => {
    assert.equal(
        `${SITE.noticeText} ${SITE.noticeLinkLabel}`,
        "openCV is free and open source, built by MD. Shahariar Alif. You never need to pay to use it. Get it on GitHub"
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
