import assert from "node:assert/strict";
import { test } from "node:test";
import { readProjectFile } from "./load-ts.mjs";

// /refund (Dec 16): opened from Fovea Gaze's account menu, so its address must stay. It says the rule, and gives the
// way to ask both as a button and as an address to copy.
const page = readProjectFile("app/(landing)/refund/page.tsx");

test("the refund page says the rule and how to ask", () => {
  assert.match(page, /within 14 days of your first payment/);
  assert.match(page, /Address = "hello@hellofovea\.com"/);
  assert.match(page, /href=\{Mail\}>Request a refund/);
  assert.match(page, /Or write to \{Address\}/);
});

test("it writes to the address in the site's foot", () => {
  assert.match(readProjectFile("components/book/SiteFoot.tsx"), /mailto:hello@hellofovea\.com/);
});
