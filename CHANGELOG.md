# Changelog

## 1.0.0
First stable-version source publication at maintainer request following successful RC6 CI and reported user testing. All 11 themes, seven payload types and nine export paths retained. Professional README and automated screenshot capture added. Exact final commit qualification and formal release tag remain separate.

## 1.0.0-rc6
Add independent deployed-site smoke workflow and version reporting. RC4 passed all five qualification jobs. Physical device, license and independent GLB viewer gates remain open.

## 1.0.0-rc5
CI checks browser integrity attributes against verified package bytes and rejects unexpected external script counts. Synchronize release documentation and version metadata.

## 1.0.0-rc4
Enforce verified SHA-384 SRI on all three CDN scripts with anonymous cross-origin loading.

## 1.0.0-rc3
Compare CDN assets byte-for-byte against pinned npm distributions in CI, log SHA-384 digests, use original QR generator distribution and synchronize package/version metadata. Browser-enforced SRI remains pending.

## 1.0.0-rc2
Pinned dependency inventory, runtime advisory audit, non-persistent CI checkout credentials and privacy regression tests. CDN integrity and independent license review remain pending.

## 1.0.0-rc1
Feature freeze candidate: restricted resource policy, share provenance and fragment validation, stale animation cancellation, logo race protection, release checklist.

## Version 0.9.3
Cross-browser CI projects for Chromium, Firefox and mobile-emulated WebKit. Firefox and WebKit run core QR, raster/SVG, GIF and UI tests; Chromium retains the full WebGL and video suite. Improved download anchor compatibility, clipboard fallback and image decoding fallback. Mobile WebKit emulation is not physical iOS Safari qualification. New CI results remain subject to verification.

## Version 0.9.2
Previous 0.9.1 source and Chromium jobs passed. Expanded tests decode the actual PNG/JPEG/SVG downloads, decode GIF and supported video formats with FFmpeg, check native artwork dimensions and transparent alpha, and inspect GLB headers and buffer bounds. Software WebGL is enabled for CI. GLB viewer interoperability, physical QR scans and real device performance remain pending. FFmpeg must be installed for local browser tests. New tests require successful CI before qualification.

## Version 0.9.1
Pin CI to Ubuntu 24.04 to resolve the Playwright 1.51.1 runner incompatibility. Add PNG/JPG/SVG signature checks and GIF header, dimensions and trailer checks. Reject empty exports and handle video recorder errors. These checks are not full media decoding or physical scanner qualification.

## Version 0.9
UTF-8 encoding, stale QR clearing after failed generation, raster export sample validation, video final-frame hold, WebGL context-loss fallback, lower mobile shadow resolution and improved winter tree geometry. Playwright Chromium smoke tests cover QR generation and decoding, three static downloads, Unicode, invalid input and mobile UI. Run `npm install --no-save --package-lock=false @playwright/test@1.51.1`, `npx playwright install chromium`, then `npx playwright test`. Tests are not evidence of passing until CI succeeds. Physical scans and other export formats still require qualification.

## Version 0.8
SMS and vCard payloads, pinch zoom, pointer-captured rotation, reset camera, dark mode, expanded preview, selectable morph duration, additional share settings and UTF-8 encoder selection. Tests cover the new payload types. Expanded preview uses a CSS overlay instead of browser fullscreen for mobile compatibility. Browser and export qualification remain pending.

## Version 0.7
Five payload types, local raster logo overlays, refined responsive controls and Node payload tests. Run `node --test tests/*.test.cjs`. GitHub Actions checks syntax and payload tests. Logo overlays require scanner validation; SVG logo export is unsupported. Share links support URL designs only and omit logos. Do not share QR images containing private credentials with untrusted recipients.

## Version 0.6
GIF morph (320 px, 25 frames, fixed 256-color palette), static GLB model, transparent and native-resolution artwork PNG via WebGL, configurable artwork background, and experimental rounded/circular/diamond QR modules. SVG retains square modules; validate styled raster QR before use. GPU limits and browser compatibility apply. Logo integration was added in 0.7.

## Version 0.5
Heart, Castle, Pyramid and Flower sculptures; MP4 recording where supported by MediaRecorder; shareable design links containing the URL and palette in the fragment. Artwork can be upscaled to the selected export resolution (not native high-resolution rendering). The new sculpture themes require WebGL for their detailed appearance.

## Version 0.4
Optional live weather (leaves, rain, snow), breeze and cinematic orbit; idle effects are capped at approximately 20 FPS and disabled by default. Time-based morph and reduced-motion support. Validate QR uses jsQR 1.4.0 to decode a locally rendered sample and compare its payload. Physical scanner and exported-file checks are still needed.

