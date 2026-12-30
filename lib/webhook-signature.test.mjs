// Self-check: node lib/webhook-signature.test.mjs
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { isValidSanitySignature } from "./webhook-signature.ts";

const secret = "test-secret";
const body = '{"_type":"piece"}';
const t = 1767225600000;
const sign = (b, s = secret) => `t=${t},v1=${createHmac("sha256", s).update(`${t}.${b}`).digest("base64url")}`;

assert.equal(isValidSanitySignature(body, sign(body), secret), true);
assert.equal(isValidSanitySignature(body, sign(body, "wrong"), secret), false);
assert.equal(isValidSanitySignature('{"_type":"other"}', sign(body), secret), false);
assert.equal(isValidSanitySignature(body, null, secret), false);
assert.equal(isValidSanitySignature(body, "garbage", secret), false);
assert.equal(isValidSanitySignature(body, sign(body), ""), false);
console.log("webhook-signature: ok");
