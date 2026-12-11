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

Prior evidence: RC2 all five jobs passed; RC3 CDN byte comparison and runtime audit passed; RC4 source and dependency jobs passed at last observation. RC4 introduced browser SRI; RC5 adds CI verification of SRI attributes. Exact RC5 evidence, independent license review and maintainer license approval remain required.
