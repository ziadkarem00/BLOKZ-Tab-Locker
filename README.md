# BLOKZ — Tab & App Locker

<img src="./screenshots/banner.png" alt="BLOKZ — Tab & App Locker" width="100%" />

BLOKZ is a Manifest V3 Chromium extension that adds a PIN-gated privacy overlay to selected browser tabs. It is designed to reduce accidental on-screen exposure when you step away from your laptop.

> **Security boundary:** This is a convenience screen lock, not an authentication system or encrypted vault. It cannot guarantee that pages never flash, prevent browser-native extension removal or browser administration, or secure an account against someone with access to the browser profile or device. Use the operating system's screen lock and the site's own authentication for sensitive data.

## Features

- Choose protected domains and unlock their on-page blur/overlay with a four-digit PIN; the content script runs at `document_start`.
- Lock again when switching tabs or after a configurable interval.
- PIN-gated toolbar popup to configure domains; attempts to enter the browser's extension manager are redirected to an in-extension security-question screen where the browser permits.
- Pause existing media and replace the visible title and favicon while the overlay is locked.
- `Alt+L` requests a lock on the current tab; `Alt+Shift+L` requests a lock on all protected tabs. Browser shortcut conflicts may need adjustment.

## Install from source

No build step is needed.

```bash
git clone https://github.com/ziadkarem00/BLOKZ-Tab-Locker.git
```

1. Open `chrome://extensions` (Chrome), `brave://extensions` (Brave), or `edge://extensions` (Edge).
2. Enable Developer mode, select **Load unpacked**, and choose the folder containing `manifest.json`.
3. Open the toolbar popup; set a PIN and security answer. Do not reuse real account credentials.
4. Test on a non-sensitive website before relying on it as a convenience overlay.

## Screens

Existing project illustrations:

<img src="./screenshots/lock-screen.png" alt="PIN overlay concept" width="90%" />
<img src="./screenshots/popup-settings.png" alt="PIN-gated popup concept" width="90%" />
<img src="./screenshots/brave-guard.png" alt="Extension manager guard concept" width="90%" />

## Permissions and architecture

The extension requests `storage`, `tabs`, `activeTab`, `scripting`, `alarms` and broad `<all_urls>` host access because it handles arbitrary selected sites, tab lifecycle, overlays and relock timers. Its service worker hashes the PIN and answer using SHA-256 and saves configuration through Chrome sync storage with a local fallback. A four-digit PIN is not a strong cryptographic secret; neither the hash nor the overlay protects the underlying page data. Browser-restricted pages and native controls are outside the guarantees of content scripts.

| File | Purpose |
| --- | --- |
| `manifest.json` | MV3 permissions, content scripts, commands |
| `background.js` | Settings, verification, tab sessions and timer/guard logic |
| `content.js` | Page overlay, media pause and visible page styling |
| `popup.*` | Settings and PIN-gated interface |
| `guard.html`, `guard.js` | Best-effort extension-manager redirect screen |

### Development

Run `node --check` on each JavaScript file. Reload the unpacked extension after changes and exercise the PIN, tab-switch relock, manual lock and disabled state on a test page. Browser-specific manager behavior and race-free rendering need real-browser testing.

Built by [ziadkarem00](https://github.com/ziadkarem00).

## Licensing

First-party extension source code is available under the [MIT License](LICENSE). Third-party components, icons, attribution imagery, branding, screenshots and other visual assets are not relicensed; their applicable rights and notices remain unchanged.
