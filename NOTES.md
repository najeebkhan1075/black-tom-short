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
