# Stable release gates

- [ ] Exact candidate commit passes all five CI jobs.
- [ ] Verify deployed GitHub Pages version and run a smoke test.
- [ ] Independently review dependency advisories, integrity and licenses.
- [ ] Choose and publish a project license with maintainer approval.
- [ ] Verify physical iOS and Android QR scans (including styled and logo variants).
- [ ] Measure real-device frame rate and memory at representative payload sizes.
- [ ] Open exported GLB in an independent viewer.
- [ ] Confirm browser-specific video support and documented fallback behavior.
- [ ] Verify release notes and tag against the qualified commit.

Prior evidence: 0.9.3 cross-browser CI passed; RC2 source and runtime audit jobs passed. Exact RC3 evidence is required. CDN byte comparison is now automated, but runtime SRI enforcement and license approval are still separate gates.
