# Black Tom Explosion - soundtrack cue sheet

All sound is original: synthesized in numpy/scipy by `sfx_gen.py` / `instruments.py`, placed by `sfx.py` / `music.py`, mixed by `mix.py`.
Voice = `voice/voice.wav`, gain only (no EQ, no compression, no pitch).

## Files
| file | content |
|---|---|
| `mix.wav` | final mix, 48 kHz, stereo, 24-bit, 3,126,850 samples = 65.143 s |
| `stem_voice.wav` / `stem_music.wav` / `stem_sfx.wav` | stems at mix gain (they sum to the mix before the master limiter) |

## Master loudness (own BS.1770-4 meter)
- Integrated **-14.0 LUFS**, true peak **-1.2 dBTP**, LRA 2.9 LU, max momentary -8.5 LUFS, max short-term -11.1 LUFS
- Stems: voice -13.7 LUFS, music -24.6 LUFS, sfx -29.0 LUFS (voice gain +5.54 dB, same gain on every stem)
- Master limiter (4x oversampled look-ahead, ceiling -1.2 dBTP): max gain reduction 5.48 dB, active (>0.1 dB) on 15.34 % of samples, >0.5 dB on 7.32 %

ffmpeg ebur128 cross-check:
```
Summary:
  Integrated loudness:
    I:         -14.0 LUFS
    Threshold: -24.1 LUFS
  Loudness range:
    LRA:         2.9 LU
    Threshold: -34.2 LUFS
    LRA low:   -15.5 LUFS
    LRA high:  -12.6 LUFS
  True peak:
    Peak:       -1.2 dBFS
```

## Voice on top: per-section loudness (LUFS, integrated per stem, at mix gain)
bed = music + sfx. margin = voice - bed (integrated over the section). speech median / p10 = median and 10th percentile of the 400 ms momentary margin (voice - bed) over windows centred on spoken words.

| section (shots) | time s | voice | music | sfx | bed | margin LU | speech median LU | speech p10 LU |
|---|---|---|---|---|---|---|---|---|
| hook | 0.00-10.09 | -13.1 | -22.6 | -42.8 | -22.6 | 9.5 | 10.3 | 6.6 |
| setting | 10.09-19.41 | -12.9 | -23.4 | -30.9 | -22.7 | 9.8 | 9.5 | 4.5 |
| action | 19.41-27.93 | -13.7 | -27.2 | -39.0 | -29.6 | 15.9 | 26.4 | 15.1 |
| burst (dropout) | 27.93-35.20 | -14.7 | -25.0 | -25.4 | -22.3 | 7.6 | 7.6 | 3.7 |
| return | 35.20-42.76 | -13.9 | -25.9 | -30.9 | -25.1 | 11.2 | 9.6 | 5.8 |
| bowl | 42.76-50.31 | -14.6 | -26.1 | -29.4 | -25.3 | 10.7 | 10.5 | 5.3 |
| consequence | 50.31-58.69 | -14.8 | -25.3 | -42.8 | -25.2 | 10.4 | 11.1 | 5.1 |
| callback | 58.69-65.14 | -14.1 | -26.0 | -39.0 | -27.9 | 13.8 | 24.1 | 13.9 |

## Music map (original march, Bb major, 120 bpm: quarter note = footfall)
Music target per section, LU under the voice (after a -3 dB speech duck keyed from words.json): hook -9.5, setting -10.5, action -10.0, return -12.0, bowl -11.5, consequence -10.5, callback -11.0. Applied section gains (dB): hook -9.3, setting -7.1, action -6.9, return -8.9, bowl -9.2, consequence -9.2, callback -6.8, dropout -6.9.

Rides (music only, dB): 5.90-6.50 s -3.0, 23.70-24.30 s -4.0, 58.20-59.10 s -3.0 - so quiet sentence-final words stay on top and the band blooms in the gaps after them.

| time s | frame | music |
|---|---|---|
| 0.00 | 0 | hook: theme A1-A2 tutti, 7 whistlers, tuba/after-beats/snare; snare fill 3.0-3.95 under 'killed eight people.' |
| 6.90 | 207 | setting: theme A1-A2 light (glock + fife, tuba on 1/3, horns on 2/4, light snare) |
| 8.40 | 252 | full band: theme A3-A4 (cymbal) under the great vat holding thousands of barrels of porter |
| 16.00 | 480 | action: soft oompah as Crick watches the hoop, snare roll crescendo into the dead stop |
| 18.10 | 543 | DEAD STOP on the burst - music silent through the burst, the wave and the deadpan |
| 42.35 | 1270 | warm return: pad Bb - Eb/Bb - Bb - F7, soft low brass, vibes on 'Luckily, the brewery survived...' |
| 54.50 | 1635 | balloon: music-box theme A1 over the balloon analogy |
| 57.00 | 1710 | consequence: march returns soft, 6 whistlers, theme A1-A2 |
| 63.40 | 1902 | callback: relaxed swung version, laid-back vibes melody, walking pizzicato bass, brushes |
| 67.20 | 2016 | final Bb chord on 'drowned in beer', rings out, faded to silence at 67.60 |

## SFX events
Level convention: every EVENT has a naive level (LU vs the voice stem, as the event's max momentary loudness); applied = naive - 6 dB (standard mix rule) + distance/intensity offsets. BEDS are integrated loudness, not reduced. 'mix LUFS' = the event's max momentary loudness in the final mix (voice stem = -13.7 LUFS integrated).

| # | time s | frame | cue | what | naive LU | applied LU | mix LUFS | pan |
|---|---|---|---|---|---|---|---|---|
| 1 | 0.000 | 0.0 | amb_farm (bed, integrated) | Bombay harbour air: water, breeze, dock sounds (hook-setting) | -29 | -29.0 | -42.7 | +0.00 |
| 2 | 10.089 | 302.7 | family_murmur | dock crowd murmur | -10 | -16.0 | -29.9 | +0.00 |
| 3 | 19.406 | 582.2 | warning_clank | waiting ship: metal clank on dock | -7 | -13.0 | -26.7 | +0.00 |
| 4 | 27.925 | 837.8 | amb_blast (bed, integrated) | explosion rumble bed through blast and wreckage | -18 | -18.0 | -31.7 | +0.00 |
| 5 | 27.925 | 837.8 | doors_smash | firefighters water rush | -5 | -11.0 | -24.7 | +0.00 |
| 6 | 29.500 | 885.0 | fall_whistle | smoke/fire whoosh below deck | -6 | -12.0 | -25.7 | +0.00 |
| 7 | 29.500 | 885.0 | impact_boom | EXPLOSION: deep boom, then quiet | -4 | -10.0 | -23.7 | +0.00 |
| 8 | 29.500 | 885.0 | release_clank | first explosion: heavy boom + debris | -3 | -9.0 | -22.7 | +0.00 |
| 9 | 30.200 | 906.0 | exploded_hit | second blast debris thud | -6 | -12.0 | -25.7 | +0.00 |
| 10 | 35.203 | 1056.1 | amb_farm2 (bed, integrated) | quiet harbour returns (deadpan-analogy-callback) | -30 | -30.0 | -43.7 | +0.00 |
| 11 | 35.203 | 1056.1 | cat_bell | gold recovered: soft metal clink | -16 | -22.0 | -35.7 | +0.20 |
| 12 | 37.000 | 1110.0 | house_wreck | debris rain across docks | -5 | -11.0 | -24.7 | +0.00 |
| 13 | 39.765 | 1193.0 | chickens_gone | hushed dock murmur | -13 | -19.0 | -33.0 | +0.00 |
| 14 | 39.965 | 1199.0 | groans | quiet groans on 'Unluckily...' | -14 | -20.0 | -34.1 | +0.00 |
| 15 | 42.757 | 1282.7 | empty_swell | smoulder swelling | -10 | -16.0 | -29.7 | +0.00 |
| 16 | 42.757 | 1282.7 | hands_strain | smouldering bale strain whoosh | -10 | -16.0 | -29.7 | +0.00 |
| 17 | 42.757 | 1282.7 | squeeze_creak | cotton bales creak beside matches | -9 | -15.0 | -28.7 | +0.00 |
| 18 | 48.300 | 1449.0 | empty_pop | match catches: soft pop + thump | -5 | -11.0 | -24.7 | +0.00 |
| 19 | 50.311 | 1509.3 | survived_clank | clearing debris clanks | -11 | -17.0 | -30.7 | +0.00 |
| 20 | 58.691 | 1760.7 | crater_steps | dredger footsteps by harbour | -16 | -22.0 | -35.7 | +0.00 |
| 21 | 59.491 | 1784.7 | theatre_step | quiet footstep 2/3 by the crater | -16 | -22.0 | -35.7 | +0.20 |
| 22 | 60.291 | 1808.7 | theatre_step | quiet footstep 3/3 by the crater | -16 | -22.0 | -35.7 | +0.00 |
| 23 | 64.243 | 1927.3 | final_chime | soft triangle chime on the final chord | -12 | -18.0 | -31.7 | +0.30 |
