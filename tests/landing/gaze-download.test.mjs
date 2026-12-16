import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { loadTs, readProjectFile } from "./load-ts.mjs";

// Fovea Gaze's download (Dec 15): one address in lib/download.ts, read by its own page (/download/gaze) and by an
// entry above Fovea's download on /download. Empty, both say "Download coming soon" and offer nothing to click or
// count; filled with an https address, both are the download.
const { GAZE_DMG_URL, gazeReady, DMG_URL, GAZE_COLLECTOR_URL } = loadTs("lib/download.ts");
const gaze = loadTs("components/book/get/GazeDownload.tsx");
const GazeDownload = gaze.default;
const render = (url, C = GazeDownload) => renderToStaticMarkup(createElement(C, url === undefined ? {} : { url }));

test("only an https address counts as filled in", () => {
  for (const empty of ["", "  ", "http://example.com/a.dmg", "example.com/a.dmg", "https://"]) assert.equal(gazeReady(empty), false, empty);
  assert.equal(gazeReady("https://updates.example.com/FoveaGaze.dmg"), true);
  assert.equal(gazeReady("  https://updates.example.com/FoveaGaze.dmg "), true);
});

test("the address is Fovea Gaze's own, never Fovea's or the Gaze Collector's", () => {
  assert.equal(typeof GAZE_DMG_URL, "string");
  assert.notEqual(GAZE_DMG_URL.trim(), DMG_URL);
  assert.notEqual(GAZE_DMG_URL.trim(), GAZE_COLLECTOR_URL);
  if (GAZE_DMG_URL.trim()) assert.ok(gazeReady(GAZE_DMG_URL), "a filled-in address must be https");
});

for (const [where, C, track] of [["/download/gaze", GazeDownload, "gaze-page"], ["/download", gaze.GazeEntry, "gaze-download-page"]]) {
  test(`${where}, empty: 'Download coming soon', not a link and not counted`, () => {
    const html = render("", C);
    assert.match(html, /<button[^>]*disabled[^>]*>Download coming soon<\/button>/);
    assert.doesNotMatch(html, /<a /);
    assert.doesNotMatch(html, /data-download/);
    assert.match(html, /Fovea Gaze/);
    assert.match(html, /macOS 15 or later · Apple silicon · Built-in camera required/);
  });

  test(`${where}, filled in: a link to that address, counted as ${track}`, () => {
    const url = "https://updates.example.com/FoveaGaze.dmg";
    const html = render(url, C);
    assert.match(html, new RegExp(`<a [^>]*href="${url.replace(/[.]/g, "\\.")}"[^>]*data-download="${track}"`));
    assert.match(html, /Download Fovea Gaze/);
    assert.doesNotMatch(html, /coming soon/);
    assert.doesNotMatch(html, /<button/);
  });

  test(`${where} follows lib/download.ts`, () => {
    assert.equal(render(undefined, C), render(GAZE_DMG_URL, C));
  });
}

test("/download shows the entry first, above Fovea's download", () => {
  const get = readProjectFile("components/book/get/GetFovea.tsx");
  assert.match(get, /<main>\s*<GazeEntry \/>\s*<section className="gp-dl"/);
});
