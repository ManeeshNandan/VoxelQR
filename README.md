# VoxelQR

**Turn a QR code into a miniature voxel world — and back.**

[Launch VoxelQR](https://maneeshnandan.github.io/VoxelQR/) · [CI results](https://github.com/ManeeshNandan/VoxelQR/actions) · [Changelog](CHANGELOG.md)

**Status:** 1.0.0-rc6, feature-frozen release candidate. Not yet a qualified stable release.

## Features

- Eleven procedural voxel scenes, customizable palettes, seasonal particles and camera controls.
- Seven payload types: URL, text, email, phone, Wi-Fi, SMS and vCard.
- Four QR module styles, local logo overlay and decoder validation.
- Nine exports: PNG, JPG, SVG QR, artwork PNG, transparent PNG, GIF, WebM, MP4 and GLB.
- Responsive interface, dark mode, pinch zoom, reduced motion and expanded preview.
- Client-side generation without a QR server. URL design links contain the encoded URL and styling; do not share confidential URLs.

## Getting started

Open the live studio, select a content type, enter your content and generate. Choose a scene, transform it to a flat QR, validate and download. The 3D artwork is decorative, not itself a scannable QR.

For local development run:

```sh
python3 -m http.server 8000
```

Visit http://localhost:8000. The application loads pinned third-party scripts from jsDelivr.

## Testing

```sh
node --test tests/*.test.cjs
npm install --no-save --package-lock=false @playwright/test@1.51.1
npx playwright install chromium firefox webkit
npx playwright test
```

Install FFmpeg and platform browser prerequisites first. Chromium exercises all export paths (video formats depend on runtime support); Firefox and mobile-emulated WebKit exercise core QR, GIF and interface paths. See [release criteria](RELEASE_CHECKLIST.md) for qualification boundaries.

## Compatibility and privacy

WebGL is optional for the preview but required for native artwork, transparent artwork and GLB. MP4/WebM depend on MediaRecorder. GIF is 320 px with a fixed palette. SVG uses classic modules and does not support logos. QR images containing Wi-Fi or personal details must be handled as sensitive data. Browser-side generation is not a claim of offline operation; the pinned CDN scripts execute locally.

## Deployment

GitHub Pages: deploy from main, repository root. No backend or build step required. The Live Pages smoke workflow verifies deployed QR generation and decoding independently and logs the observed version; run it manually after deployment.

## Dependencies

qrcode-generator 1.4.4 (MIT), Three.js 0.160.1 (MIT), jsQR 1.4.0 (Apache-2.0). Test tooling: Playwright and FFmpeg. Runtime dependency inventory is pinned in package.json; CI runs npm audit for high/critical runtime advisories. All three CDN scripts use browser-enforced SHA-384 Subresource Integrity (SRI). CI compares CDN bytes to pinned npm distributions and checks the HTML integrity attributes against the computed digests. RC3's dependency audit reported zero known runtime vulnerabilities; this is not a comprehensive security guarantee. Independent license review and exact-commit qualification remain release gates.

Report security issues privately using GitHub's private vulnerability reporting if enabled; avoid posting sensitive payloads publicly.
