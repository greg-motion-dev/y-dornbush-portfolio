// Self-check: node lib/safe-url.test.mjs
import assert from "node:assert/strict";
import { safeUrl } from "./safe-url.ts";

assert.equal(safeUrl("https://example.com/a"), "https://example.com/a");
assert.equal(safeUrl("http://example.com"), "http://example.com");
assert.equal(safeUrl("javascript:alert(1)"), null);
assert.equal(safeUrl("data:text/html,hi"), null);
assert.equal(safeUrl("not a url"), null);
assert.equal(safeUrl(null), null);
console.log("safe-url: ok");
