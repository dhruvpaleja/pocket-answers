export const MAIL = "mailto:chindhru@gmail.com?subject=Pocket%20help%20center";
export const REPO = "https://github.com/dhruvpaleja/pocket-answers";
export const GUIDE = "https://guide.heypocket.com/";
export const DOCS = "https://docs.heypocketai.com/docs";

// Every light Pocket's docs list. `guide` = does the setup guide (guide.heypocket.com) list it?
export const LIGHTS = [
  { id: "blink-blue", name: "Blinking blue", color: "#2f8bff", mode: "blink", means: "Ready to pair", todo: "Open the Pocket app and pick your Pocket on the pairing screen. Blinking for more than 30 seconds? Start pairing from the app.", guide: true },
  { id: "solid-blue", name: "Solid blue", color: "#2f8bff", mode: "solid", means: "Paired and ready", todo: "Nothing to fix. Press the side button once to record. Stuck on the pairing screen while it's solid blue? See the pairing fix below.", guide: true, kb: "stuck-solid-blue" },
  { id: "amber", name: "Solid amber", color: "#ffad1f", mode: "solid", means: "Recording", todo: "It's recording. Press once to stop. Double-press to pause.", guide: true },
  { id: "white", name: "Solid white", color: "#ffffff", mode: "solid", means: "Paused", todo: "Your recording is paused, not lost. Press once (or twice) to keep recording into the same file.", guide: false, kb: "white-light" },
  { id: "blink-green", name: "Blinking green", color: "#30d158", mode: "blink", means: "Charging", todo: "Leave it on USB-C. It turns solid green when full.", guide: true, kb: "battery-charging" },
  { id: "solid-green", name: "Solid green", color: "#30d158", mode: "solid", means: "Fully charged", todo: "Full. Unplug whenever you like.", guide: true },
  { id: "blink-red", name: "Blinking red", color: "#ff453a", mode: "fast", means: "Reset started", todo: "You triple-pressed. Hold the side button while it blinks red to reset, or wait and it stops.", guide: true },
  { id: "purple", name: "Blinking purple", color: "#bf5af2", mode: "blink", means: "Updating", todo: "A firmware update is installing. Keep the app open and the phone close. Pocket restarts by itself.", guide: true },
  { id: "off", name: "No light", color: "#3a3a3c", mode: "off", means: "Off or asleep", todo: "Hold the side button for 5 seconds. Nothing? Charge for 10 minutes and try again.", guide: true },
];

export const SURFACES = [
  { where: "support.heypocketai.com", goes: "redirects to the setup guide" },
  { where: "Footer: \"Setup Guide\"", goes: "guide.heypocket.com" },
  { where: "Footer: \"Documentation\"", goes: "docs.heypocketai.com" },
  { where: "FAQ on heypocket.com", goes: "hey@heypocket.com" },
];

// From drift/report.json, checked 8 Dec 2026.
export const DRIFT = {
  guideArticles: 7,
  guideDated: "5 Oct 2025",
  missing: [
    { what: "Solid white = paused", docs: "Status light, Troubleshooting, Pause and Resume", why: "People see a light the guide doesn't explain" },
    { what: "Pause and resume", docs: "Pause and Resume (firmware 1.8+)", why: "The guide's Day 1 still says a click only starts or stops" },
    { what: "Resync From Device", docs: "Troubleshooting, Wi-Fi Sync Troubleshooting", why: "The fix for a missing recording isn't in the guide" },
    { what: "Android: Nearby devices + Location", docs: "Wi-Fi Sync Troubleshooting", why: "The guide's Wi-Fi sync steps only give the iPhone permission" },
    { what: "Wi-Fi Upload", docs: "Wi-Fi Upload", why: "No guide article" },
    { what: "Record Zoom, Teams, Meet", docs: "Record Zoom, Microsoft Teams, and Google Meet", why: "No guide article" },
    { what: "Transfer ownership", docs: "Transfer Pocket Ownership", why: "No guide article" },
  ],
  docsOnly: 22,
};

export const DRIFT_OUT = `$ node drift.mjs

Learn about the status light  (guide last updated 2025-10-05)
  + docs only   row: solid white
  + docs only   line: paused: solid white. see pause and resume.

Troubleshooting  (guide last updated 2025-10-05)
  + docs only   line: keep the app open in the foreground. if a file is
                stuck or missing, use the home screen three-dot menu
                resync from device .
  + docs only   line: solid white: paused (see pause and resume)

Pairing your Pocket  (guide last updated 2025-10-05)
  + docs only   heading: what if the app does not see my pocket?
  + docs only   heading: what if pocket turns solid blue but the app gets stuck?
  ...

Docs pages with no guide article (22): Record Zoom, Microsoft Teams,
and Google Meet, In the Box, ... Transfer Pocket Ownership,
Wi-Fi Sync Troubleshooting, Wi-Fi Upload, Pause and Resume, ...`;

export const TEST_OUT = `$ node --test test/
✔ finds the row only one site has, ignores & vs and and markup
✔ splits llms-full into pages by top-level heading
✔ norm flattens links and quotes
ℹ tests 3  ℹ pass 3  ℹ fail 0`;

export const ROLE = [
  ["Week one", "Read every ticket tag and the agent's misses. Merge the setup guide into the docs, or point it there, so customers and the agent get one answer."],
  ["Every article", "Answer in the first line, one question per page, the light colour named in words, and a source link the agent can cite."],
  ["Every week", "Run the drift check. When the docs change and the guide or the agent's knowledge doesn't, it shows up before a ticket does."],
  ["Every ticket", "Pairing, battery, sync, transcription, returns, warranty: fix it, then fix the article so the next person doesn't need to write in."],
];
