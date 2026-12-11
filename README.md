# VoxelQR

[Open the studio](https://maneeshnandan.github.io/VoxelQR/) · [CI results](https://github.com/ManeeshNandan/VoxelQR/actions)

Development version 0.9.3 — stabilization candidate.

Browser-based artistic QR studio. Enter a website URL, text, email, telephone number or Wi-Fi configuration, select a voxel scene, and transform it into a conventional QR code. Eleven scene themes, PNG/JPG/SVG QR export, PNG artwork, and WebM morph export on compatible browsers.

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

## Run
Serve this directory with `python3 -m http.server 8000` and open http://localhost:8000. Internet access is needed to load the pinned qrcode-generator CDN dependency. No URL is sent to a QR generation server.

## Deploy
Push the files to a new GitHub repository. In Settings → Pages, select Deploy from a branch, main, /(root).

## Limitations
Version 0.4 introduces an optional Three.js WebGL renderer with instanced voxels, dynamic shadows, rotation and zoom. Canvas rendering remains available as a fallback. Three.js 0.160.1 is loaded from a pinned CDN URL. The flattened QR has a four-module quiet zone and H-level error correction. Artwork is decorative, not intended for scanning. PNG artwork uses native WebGL resolution when available, otherwise upscaling. WebM and MP4 support depend on the browser. GIF and GLB compatibility tests remain pending. Browser, GPU performance and physical scanner qualification are pending. Third-party QR dependency: qrcode-generator (MIT).
