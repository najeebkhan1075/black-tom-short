# Modal plan — Black Tom
- App: `black-tom-short`; volume: `black-tom-frames`.
- Repo: https://github.com/najeebkhan1075/black-tom-short (public).
- Composition: `BlackTomShort`, 1955 frames, 1440x2560 (scale 1.3333), 30 fps.
- Render: cpu=8, memory=16384, 40 chunks of 50 frames (last 1950-1954),
  per-frame JPEGs on volume, verified-skip resume, watchman (NO Modal schedule decorator).
- Stitch: image2, -framerate 30 before -i, mux audio/mix.wav, no -shortest.
- Cost: ~$1.1-1.3 of $30/month free credit; $0 paid.
- Corned Beef final.mp4 verified on its volume + app stopped 2026-12-07
  03:04 UTC, so Modal is free once build checks pass.
