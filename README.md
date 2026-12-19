# RRC Management PWA — GAS-embedded shell

This dedicated GitHub Pages PWA shell loads the existing River Revir Creations Google Apps Script management system in an iframe. It does not duplicate or rewrite the management interface. GitHub Pages hosts the top-level service worker and Firebase Messaging client; GAS remains the application and backend.

## Files
- `index.html` — PWA shell, embedded GAS app, notification controls.
- `sw.js` — scoped service worker and Firebase background message handler.
- `manifest.webmanifest` — installable PWA metadata.
- `icons/rrc-icon.svg` — RRC app icon.

## Required GAS integration
The GAS Index.html needs an additive `postMessage` bridge. On login/logout it sends `rrc-pwa-auth-state` to `https://riverrevircreations-cpu.github.io`. It accepts `rrc-pwa-bridge-call` messages only from that exact origin and only for `registerRrcPushDevice`, `unregisterRrcPushDevice`, and `sendRrcPushTest`, calls them through `google.script.run`, and returns `rrc-pwa-bridge-result`. The parent validates the iframe source and Google Apps Script origin.

The current GAS `doGet()` already uses `XFrameOptionsMode.ALLOWALL`, and `doPost()` already has the push actions in its allowlist. No GAS changes are included in this repository branch.

## Deployment
1. Review and merge this branch only after the GAS bridge patch is applied and tested.
2. Enable GitHub Pages from `main` / root.
3. Open the Pages URL, sign in inside the embedded RRC app, and explicitly enable notifications.
4. Verify registration in the GAS Push Devices panel before sending a test.

The existing photobooth `RRC-APP` repository is not changed.