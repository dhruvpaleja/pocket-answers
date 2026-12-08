// Answer-first help articles, rewritten from Pocket's own docs (docs.heypocketai.com)
// and setup guide (guide.heypocket.com). One question per article, so a person or an
// AI support agent can quote the first line and stop there.
const D = "https://docs.heypocketai.com/docs";

export const KB = [
  {
    id: "white-light",
    q: "Why is my Pocket showing a white light?",
    a: "White means your recording is paused, not stopped. Press the side button once (or twice) and it turns amber again and keeps recording into the same file.",
    steps: [
      "Solid white = paused. Solid amber = recording.",
      "To resume: press the side button once or double-press it. The light goes back to amber.",
      "To finish: stop it from the app, or resume and then press once to stop.",
      "Don't see pause in the app? Pause needs Pocket firmware 1.8 or later. Update in Settings → Pocket Device → Firmware.",
    ],
    tags: ["light", "recording", "paused", "white", "stopped"],
    src: [`${D}/features/productivity/pause-recording`, `${D}/getting-started/status-light`],
  },
  {
    id: "double-press",
    q: "What does double-pressing the side button do?",
    a: "While Pocket is recording, a double-press pauses it (white light). The status light page also lists double-press as the quick battery check (green, amber or red).",
    steps: [
      "Recording (amber)? Double-press = pause. The light turns white.",
      "Paused (white)? A single or double press resumes.",
      "Battery check: the status light page says double-press shows green (full), amber (about half) or red (low).",
      "The app's home screen also shows the battery level whenever Pocket is connected.",
    ],
    open: "The docs list double-press for both pause and the battery check, and no page says which one happens when. One line on the status light page would settle it, for example: \"Not recording? Double-press shows battery. Recording? Double-press pauses.\" I'd confirm the real behaviour with the team before publishing it.",
    tags: ["button", "battery", "light", "double", "click", "tap", "pause"],
    src: [`${D}/getting-started/status-light`, `${D}/features/productivity/pause-recording`],
  },
  {
    id: "stuck-solid-blue",
    q: "Pairing is stuck: Pocket is solid blue but the app won't move on",
    a: "The app connected, but the screen didn't move on. Close the app on every phone you're signed in on, reset Pocket, then pair again and stay on the pairing screen.",
    steps: [
      "Force-close the Pocket app on every phone where you're signed in.",
      "Reset Pocket: triple-click the side button. When the light blinks red, press and hold until the red blinking stops. Let go when it's breathing blue.",
      "Open the app and pair again. Stay on the pairing screen until it moves on.",
      "Still stuck? Turn Bluetooth off and on, or restart the phone, then repeat.",
    ],
    tags: ["pairing", "bluetooth", "connect", "stuck", "blue", "setup"],
    src: [`${D}/getting-started/troubleshooting`, `${D}/getting-started/pairing`],
  },
  {
    id: "app-cant-find",
    q: "The app can't find my Pocket",
    a: "Make sure Pocket is blinking blue, then give the app the phone permissions it needs. On Android that's Nearby devices and Location.",
    steps: [
      "Blinking blue means ready to pair. No light? Hold the side button for 5 seconds. Still nothing? Charge it for 10 minutes first.",
      "iPhone: Settings → Pocket → allow Bluetooth and Local Network.",
      "Android: Settings → Apps → Pocket → Permissions → allow Nearby devices and Location.",
      "Forget any old \"Pocket\" entry in your phone's Bluetooth list, then pair from inside the Pocket app, not from phone settings.",
      "Keep the phone close, away from other Bluetooth gear, and switch Airplane Mode on and off once.",
    ],
    tags: ["pairing", "android", "iphone", "connect", "find", "permissions", "bluetooth"],
    src: [`${D}/getting-started/troubleshooting`, `${D}/features/device/wifi-sync-troubleshooting`],
  },
  {
    id: "missing-recording",
    q: "A recording is missing or stuck after syncing",
    a: "If it's still on Pocket, pull it again: home screen → three-dot menu → Resync From Device → pick the recording → Resync.",
    steps: [
      "Make sure Pocket shows as connected. Resync only appears when it is.",
      "Home screen → three-dot menu → Resync From Device → choose the recording → Resync.",
      "Keep the app open on screen until it finishes. Turn off VPN, iCloud Private Relay, Low Data Mode and battery saver while it syncs.",
      "Quick Transfer stuck? Wait a minute, stop it, reopen the app, restart Pocket (hold 5 seconds, wait 10, hold again), then retry.",
      "Same file keeps failing over Wi-Fi? Sync it over Bluetooth instead.",
    ],
    tags: ["sync", "wifi", "missing", "lost", "transfer", "recording", "upload"],
    src: [`${D}/features/device/wifi-sync-troubleshooting`, `${D}/features/device/syncing`],
  },
  {
    id: "battery-charging",
    q: "How do I charge Pocket and check the battery?",
    a: "Charge it with any USB-C cable. A blinking green light means it's charging and solid green means it's full.",
    steps: [
      "Blinking green = charging. Solid green = full (while still plugged in).",
      "The app's home screen shows the battery level when Pocket is connected.",
      "Won't turn on? Use a known-good USB-C cable and plug, charge for 30 minutes, then hold the side button for 5 seconds.",
      "Uploading over Wi-Fi uses more battery than standing by, so charge after long recording days.",
    ],
    tags: ["battery", "charging", "light", "charge", "dead", "power", "green"],
    src: [`${D}/getting-started/status-light`, `${D}/getting-started/troubleshooting`, `${D}/features/device/wifi-upload`],
  },
  {
    id: "transcript-missing",
    q: "My transcript or summary hasn't shown up",
    a: "Open the app with internet on so the recording can upload. If you signed in with a different email than the one you bought with, sign in with your purchase email.",
    steps: [
      "Check the phone is online and open the Pocket app. Opening it starts the upload.",
      "Long recordings take longer. Keep the app open on screen.",
      "Signed in with Apple or Google under another email? Sign out and use the email you bought Pocket with. Your plan and recordings follow that email.",
      "Still missing? Check that the recording synced (see \"A recording is missing\").",
    ],
    tags: ["transcription", "account", "transcript", "summary", "notes", "email", "login"],
    src: [`${D}/getting-started/troubleshooting`],
  },
  {
    id: "returns-warranty",
    q: "How do returns and the warranty work?",
    a: "You can return Pocket within 30 days of delivery. It also has a one-year warranty. For either one, email hey@heypocket.com with your order number.",
    steps: [
      "Return: within 30 days from delivery. Email hey@heypocket.com and the team sends step-by-step instructions.",
      "Arrived damaged or not working: it's covered by the 1-year warranty. Contact support and they arrange a replacement.",
      "Include your order number, your phone model, and what the light is doing.",
    ],
    tags: ["orders", "warranty", "refund", "return", "money", "broken", "damaged", "replacement", "replace"],
    src: ["https://heypocket.com/now#faq"],
  },
];

export const CONTACT_TEMPLATE = `Order number:
Phone model + OS version:
Pocket app version:
What the light is doing (colour, blinking or solid):
What I tried:
(Short screen recording attached if I can)`;
