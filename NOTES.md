# Black Tom — build notes (Queue-2 #11, Modal after Corned Beef)

- Facts/sources in SCRIPT.md (Wikipedia, Smithsonian, Military.com, NYPL).
- Script 216 words, 16 sentences. Voice avocado_v2:vdc_3756 speed 135,
  65.143 s, 3.32 words/s. TOTAL 1955 frames, 30 fps, 10 shots (shots.json).
  Composition BlackTomShort. Explosion anchor 29.5 s, analogy tip 48.3 s.
- Template: richard-montgomery-short (team's own code), renamed blacktom;
  added Statue of Liberty (teal, crown, torch) + freight cars; fire/smoke/
  debris for blast; memorial toll; inquiry table; shed/bookcase analogy.
- tsc clean.
- Modal: app black-tom-short, volume black-tom-frames, cpu=8 memory=16384,
  40x50-frame chunks, per-frame JPEG saving, verified-skip resume,
  stitch image2 -framerate 30, mux audio/mix.wav, no -shortest.
  Stay inside $30/mo free credit, $0 paid.
- Parent handles numbering/delivery/Drive ("3D 2k shorts",
  jibooooo1075@gmail.com) + title/hashtags file.
- Fix rounds (stills all 10 shots, f_/g_): statue+freight into hook frame,
  boat shrunk/shifted, dock platform (no standing on water), pushK per-shot
  start frames (later cameras were collapsing to look point), fire/smoke
  NOINK + smaller (no outlined balloons / screen-filling cone), shot7
  memorial camera, analogy bookcase relocated to bank, inquiry tightened.
- Audio verified: mix.wav 65.143 s exact, -14.0 LUFS, -1.2 dBTP (cues.md).
- Modal schedule decorator REMOVED (external watchman driver only).
