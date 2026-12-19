const test = require("node:test");
const assert = require("node:assert/strict");
const app = require("../server");

test("serves the voting application and disables caching", async (t) => {
    const server = app.listen(0);
    t.after(() => server.close());

    await new Promise((resolve, reject) => {
        server.once("listening", resolve);
        server.once("error", reject);
    });

    const { port } = server.address();

    const page = await fetch(`http://127.0.0.1:${port}/`);
    assert.equal(page.status, 200);
    assert.equal(page.headers.get("cache-control"), "no-store, no-cache, must-revalidate, proxy-revalidate");
    assert.match(await page.text(), /<!DOCTYPE html>/i);

    const bundle = await fetch(`http://127.0.0.1:${port}/dist/app.bundle.js`);
    assert.equal(bundle.status, 200);
});
