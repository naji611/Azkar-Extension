# 🌙 Azkar Reminder

A lightweight Chrome extension that gently reminds you to remember Allah throughout your day — with short Azkar/Dhikr phrases delivered on a schedule you control.

![manifest](https://img.shields.io/badge/Manifest-V3-4fd8b8) ![license](https://img.shields.io/badge/license-MIT-blue)

## Features

- ⏰ **Flexible scheduling** — pick from 5 minutes up to 6 hours, or set any custom interval (1–1440 minutes)
- 🎴 **Two reminder styles**
  - **Custom in-page card** — a styled glass card that slides in on the current webpage, with a live drain-timer and dismiss button
  - **Native OS notification** — the standard Chrome/system notification
  - Automatically falls back to the native notification if the custom card can't be shown (e.g. on `chrome://` pages)
- ✏️ **Editable Azkar list** — full options page to edit, delete, or add your own Azkar; reset to the default list anytime
- 🔔 **"Show one now"** button to preview instantly
- 🌗 On/off toggle, no account, no internet connection required — everything runs locally

## Installation

Since this isn't published on the Chrome Web Store, install it manually:

1. Download or clone this repository
2. Open Chrome and go to `chrome://extensions`
3. Enable **Developer mode** (top-right toggle)
4. Click **Load unpacked**
5. Select the `azkar-reminder` folder
6. Click the extension icon in your toolbar to configure it

> After any update to the extension, reload it from `chrome://extensions` **and refresh any tabs** you have open — Chrome only injects the reminder card into tabs loaded after the reload.

## Usage

1. Click the extension icon to open the popup
2. Toggle reminders **on/off**
3. Choose a **popup style** — custom card or native notification
4. Pick a **reminder interval**, or choose "Custom…" to enter your own number of minutes
5. Click **"Edit azkar list"** to customize which phrases show up

## Project structure

```
azkar-reminder/
├── manifest.json       # Extension config (MV3)
├── background.js       # Schedules alarms, decides how to show each reminder
├── content.js           # Renders the in-page custom card
├── content.css           # Styling for the in-page card
├── azkar-data.js        # Default list of Azkar phrases
├── popup.html/js/css    # Toolbar popup — settings and preview
├── options.html/js/css  # Full-page Azkar list editor
└── icons/                # Extension icons
```

## How it works

- `chrome.alarms` schedules the recurring reminder — this is used instead of `setInterval` because Manifest V3 background service workers can be unloaded when idle; alarms persist and wake the worker reliably.
- When an alarm fires, `background.js` either sends a message to the active tab's content script (custom card) or calls `chrome.notifications.create` (native).
- Settings are stored in `chrome.storage.sync`, so they follow you across devices signed into the same Chrome profile.
- Your custom Azkar list (if you've edited it) is stored under `customAzkarList` and takes priority over the built-in default list everywhere in the extension.

## Customizing the Azkar list

You don't need to touch any code — use the **"Edit azkar list"** page from the popup. If you'd rather edit the defaults directly in the source, they live in `azkar-data.js`.

## Permissions used

| Permission | Why it's needed |
|---|---|
| `alarms` | Schedule recurring reminders |
| `notifications` | Show native OS notifications |
| `storage` | Save your settings and custom Azkar list |
| `tabs` | Send the reminder to your currently active tab for the in-page card |

No data leaves your browser. No analytics, no network requests, no external services.

## Contributing

Pull requests welcome — feel free to add new reminder styles, prayer-time-based scheduling, or additional Azkar categories.

## License

MIT
