# VoxelQR

Browser-based artistic QR studio. Paste an HTTP(S) URL, select a voxel scene, and transform it into a conventional QR code. Seven visual palettes, PNG/JPG/SVG QR export, PNG artwork, and WebM morph export on compatible browsers.

## Run
Serve this directory with `python3 -m http.server 8000` and open http://localhost:8000. Internet access is needed to load the pinned qrcode-generator CDN dependency. No URL is sent to a QR generation server.

## Deploy
Push the files to a new GitHub repository. In Settings → Pages, select Deploy from a branch, main, /(root).

## Limitations
The preview uses a lightweight isometric Canvas renderer rather than WebGL. The flattened QR has a four-module quiet zone and H-level error correction. Artwork is decorative, not intended for scanning. PNG artwork uses preview resolution. WebM support depends on the browser; GIF/GLB export is not implemented. Browser and physical scanner qualification is pending. Third-party QR dependency: qrcode-generator (MIT).
