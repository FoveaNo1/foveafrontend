// The one place the landing page's "Download for Mac" points. Fovea 1.0 isn't hosted yet; until it
// is, the button takes the current beta build (macOS 14+, Apple silicon). Swap DMG_URL for the 1.0
// URL when it's up. /download keeps its own copy for now.

export const DMG_URL = "https://updates.hellofovea.com/beta/fovea-mac/releases/latest.dmg";

/** The Gaze Collector, for "Help train it" in the Next section. */
export const GAZE_COLLECTOR_URL =
  "https://updates.hellofovea.com/beta/fovea-gaze-collect/releases/latest.dmg";

/** Shown under every Download button. */
export const REQUIREMENTS = "macOS 14 or later · Apple silicon";

/** Fovea Gaze, the eye-tracking app on its own: at the top of /download and on /download/gaze. The newest release
 *  is always at this address. Emptied, both places say "Download coming soon" instead. Not Fovea's DMG. */
export const GAZE_DMG_URL: string =
  "https://updates.hellofovea.com/fovea-gaze-app/releases/latest.dmg";

/** Whether the Fovea Gaze address is filled in: an https address, nothing else. */
export const gazeReady = (url: string) => /^https:\/\/\S+$/.test(url.trim());

/** Shown under the Fovea Gaze download. */
export const GAZE_REQUIREMENTS = "macOS 15 or later · Apple silicon · Built-in camera required";
