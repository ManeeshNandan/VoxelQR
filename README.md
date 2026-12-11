<div align="center">

# ◈ VoxelQR

### Turn QR codes into miniature voxel worlds.

Create, customize, animate and export artistic QR codes — entirely in your browser.

[**Launch VoxelQR →**](https://maneeshnandan.github.io/VoxelQR/)

[![Version](https://img.shields.io/badge/version-1.0.0-2563eb)](CHANGELOG.md)
[![CI](https://github.com/ManeeshNandan/VoxelQR/actions/workflows/validate.yml/badge.svg)](https://github.com/ManeeshNandan/VoxelQR/actions/workflows/validate.yml)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-black?logo=threedotjs)

</div>

## A new way to experience QR codes

VoxelQR transforms ordinary QR codes into interactive 3D sculptures. Choose a theme, customize the palette and camera, and watch the sculpture transform into a conventional, scannable QR code.

![VoxelQR desktop studio](docs/screenshots/studio.png)

## Gallery

| Sakura | Scannable QR |
| :---: | :---: |
| ![Sakura sculpture](docs/screenshots/sakura.png) | ![Flat QR](docs/screenshots/qr.png) |
| Winter | Cyberpunk |
| ![Winter sculpture](docs/screenshots/winter.png) | ![Cyberpunk sculpture](docs/screenshots/cyberpunk.png) |

<details>
<summary>Mobile dark mode</summary>

<img src="docs/screenshots/mobile.png" width="320" alt="VoxelQR mobile dark mode">

</details>

Screenshots are captured from the running application by the [screenshot workflow](.github/workflows/screenshots.yml), not concept renderings.

## Features

| Studio | QR customization |
| --- | --- |
| 11 procedural voxel themes | 7 content types |
| 3D rotation and pinch zoom | 4 module styles |
| Animated artwork-to-QR transformation | Custom foreground and logo |
| Seasonal particles and palettes | Local QR decoder validation |
| Dark mode and responsive layout | Shareable URL designs |

**Themes:** Sakura, Autumn, Summer, Cyberpunk, Island, Winter, Galaxy, Heart, Castle, Pyramid and Flower.

**Content:** Website, plain text, email, telephone, Wi-Fi, SMS and vCard.

## Export your creation

| Format | Purpose |
| --- | --- |
| PNG / JPG / SVG | Scannable QR code |
| PNG artwork | Decorative scene image |
| Transparent PNG | Compositing and design |
| GIF | Animated transformation |
| WebM / MP4 | Video transformation on supported browsers |
| GLB | Static 3D sculpture |

## Quick start

1. [Open the studio](https://maneeshnandan.github.io/VoxelQR/).
2. Select a content type and enter the value.
3. Generate your QR and choose a sculpture theme.
4. Customize colors, atmosphere and camera.
5. Transform to the flat QR, validate it and download.

The artwork itself is decorative; scan the flat QR instead.

## Run locally

```bash
git clone https://github.com/ManeeshNandan/VoxelQR.git
cd VoxelQR
python3 -m http.server 8000
```

Visit http://localhost:8000. No backend, database or compilation step is needed. Internet access is required for the pinned CDN dependencies.

## Architecture

```mermaid
flowchart LR
 A[Content input] --> B[QR encoder]
 B --> C[QR matrix]
 C --> D[WebGL voxel scene]
 C --> E[Flat QR renderer]
 D --> F[Artwork and animation exports]
 E --> G[Decoder validation]
 G --> H[QR downloads]
```

JavaScript, Canvas 2D, Three.js, qrcode-generator and jsQR. Canvas fallback is available for preview when WebGL is unavailable.

## Privacy and compatibility

QR generation happens locally. URL share links include the URL and styling; never share confidential URLs or QR images containing private information. Third-party scripts are pinned and protected with SHA-384 SRI.

Native high-resolution artwork, transparent PNG and GLB require WebGL; artwork PNG can fall back to upscaling. Video formats depend on MediaRecorder support. SVG uses square modules and does not support logos. GIF is 320 px. Test customized and printed codes on your intended scanner.

## Testing

```bash
npm install --ignore-scripts
node --test tests/*.test.cjs
npx playwright install chromium firefox webkit
npx playwright test
```

Install FFmpeg and browser prerequisites for media tests. Chromium covers advanced export paths; Firefox and mobile-emulated WebKit cover core QR, GIF and interface functionality.

The RC6 baseline passed all five CI jobs and the maintainer reports successful user testing. See [release evidence](RELEASE_CHECKLIST.md) for remaining verification boundaries.

## License and credits

Project licensing is pending maintainer selection. Third-party dependencies retain their respective licenses: qrcode-generator (MIT), Three.js (MIT), jsQR (Apache-2.0).

[Changelog](CHANGELOG.md) · [Report an issue](https://github.com/ManeeshNandan/VoxelQR/issues) · [CI](https://github.com/ManeeshNandan/VoxelQR/actions)
