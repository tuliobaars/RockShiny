# RockShiny

**Turn Rocksmith 2014 `.psarc` archives (or MIDI files) into a 60 fps 3D note highway, a sing-and-score karaoke stage, and a full song-making studio — all in R/Shiny and zero-dependency browser JS, with standalone offline HTML exports.**

[![RockShiny in one minute: the highway, piano, karaoke, the home page and the Creator](creator/docs/video/rockshiny-teaser-poster.jpg)](creator/docs/video/rockshiny-teaser.mp4)

▶ **[RockShiny in one minute](creator/docs/video/rockshiny-teaser.mp4)** (teaser) · ▶ **[The Creator, a guided tour](creator/docs/video/creator-tour.mp4)** (~3 min) · **[Full 34-Screenshot Gallery](docs/GALLERY.md)**

## Why RockShiny?

- **Four instruments, synced within a frame:** Play **guitar, bass, 3D piano, or 10-hole harmonica** on a 60 fps note highway driven by an audio-master clock with Web Audio output-latency compensation.
- **Sing-and-score Karaoke:** Syllable-by-syllable lyric wipes, real-time AudioWorklet vocal suppression, live pitch scoring, and automatic **LRCLIB** lyric fetching & sync for songs without embedded vocals.
- **Built-in Song Creator studio:** Open any `.psarc` or audio file to edit beat grids, charts, Dynamic Difficulty levels, stems, and lyrics — verified byte-identical on round-trip saves.
- **Zero-server offline HTML exports:** Export single karaoke songs, 100-song folders, 800+ song searchable catalogs, or the entire Song Creator studio into standalone HTML that opens right from disk.
- **Streaming-style library at any scale:** Browse by artist, album, MusicBrainz genre, or playlist. Folders of 800+ `.psarc` files (6 GB+) index in a moment and reload in 0.1 s, with a 30 s quick-start audio clip so playback begins immediately.

## Quick Start

```r
renv::install(c("xml2", "openssl")); renv::snapshot()
shiny::runApp()              # full app: Home · Instrument · Karaoke · Creator
shiny::runApp("creator")     # Song Creator studio on its own
```

Audio playback of `.psarc` files requires **`vgmstream-cli` + `ffmpeg`** on `PATH` (FFmpeg alone cannot decode Wwise `.wem`; without them the highway runs silently or with guide tones). Want standalone offline karaoke without R? See **[Standalone Karaoke Exports & Python CLI](docs/KARAOKE_EXPORT.md)**.

---

## Instrument Mode — 3D Note Highway

Play guitar or bass with real bend curves, vibrato, tremolo, harmonics, mutes, legato, and a ghost fretboard — or switch any part (or `.mid` file) to a color-coded **3D piano highway** or **10-hole harmonica** (best harp key chosen automatically with blow/draw/bend tab and synthesized guide tones).

- **Two zero-dependency renderers:** Canvas 2D and HTML/SVG, switchable at runtime with an in-browser benchmark.
- **Practice tools:** Loop any section range with lead-in countdown, slow-down, auto speed-up per pass, and Dynamic Difficulty.
- **Live microphone scoring (beta):** AudioWorklet onset/spectrum verifier judges real guitar or bass (including chords) alongside keyboard input (`D/F/J/K`), saving per-section accuracy and personal bests.

| | |
|---|---|
| ![Note highway](docs/features/01-highway.jpg)<br>**3D Note Highway**: *Sultans of Swing* lead with chord frames, album art, tuning, lyrics, and section timeline. | ![Piano](docs/features/04-piano.jpg)<br>**3D Piano & Harmonica**: any guitar/bass/MIDI part mapped to a color-coded keyboard or 10-hole harmonica tab. |

---

## Karaoke Mode — Sing & Score

Switch to **Karaoke** in the navbar (or click *Sing along* from any song) for big stage or lyric-sheet views synced to the exact same latency-compensated clock.

- **Real-time vocal suppression:** Dial down or mute the original singer (center-channel vocal-range AudioWorklet) while lines are sung.
- **Live singing judge:** Pitch lane, real-time score, line ratings, results breakdown, and personal bests (synthetic benchmark: ~9,850/10,000 for right melody vs. 2,500–5,700 for wrong notes).
- **Web lyrics auto-synced:** Songs missing embedded lyrics pull from a sibling `.lrc` or **LRCLIB** and align syllable-by-syllable automatically (`≈` badge).

| | |
|---|---|
| ![Karaoke](docs/features/07-karaoke.jpg)<br>**Karaoke Stage**: syllable-by-syllable wipes, intro/solo count-ins, click-to-jump lines, slow-down, and timing fine-tune. | ![Singing, scored](docs/features/15-singing.jpg)<br>**Sing & Score**: vocal suppression + live microphone pitch lane, accuracy dots, and line-by-line ratings. |

---

## How It Works

R unpacks, parses, and caches each song once; the browser runs everything that happens 60 times a second on one shared audio-master clock.

![How RockShiny works](docs/images/architecture.svg)

---

## RockShiny Creator — Built-In Song Studio

**[creator/](creator/README.md)** is a self-contained song-making studio (built-in codec for PSARC, SNG, Wwise audio, and DDS in plain JS). Open any `.psarc` or drop in an MP3/WAV/FLAC/OGG to build a song from scratch, or load the built-in *Night Drive* demo song.

- **Timeline & editing:** Beat grid detection, sections, tablature editing with undo, automatic or hand-edited **Dynamic Difficulty** levels, and chart-guided instrument stems.
- **Ear-assisted tools:** Voice-model lyrics auto-sync (0.08 s median line error across test songs), rough chord/bass drafting by ear, and live guitar-tuner note entry.
- **Verified round-trip accuracy:** Re-packs 18/18 sample archives and 64/64 SNGs byte-identically; XML → SNG compiler matches the community toolkit on 99.986% of 2.49M fields.
- **Runs anywhere:** Inside RockShiny, standalone via `shiny::runApp("creator")`, or offline from disk via **`creator/RockShinyCreator.html`**.

| | |
|---|---|
| ![The studio](creator/docs/screenshots/01-studio.jpg)<br>**Studio Timeline**: waveform, tablature charts, syllable lyrics, sections, and beat grid on one timeline. | ![Chart editing](creator/docs/screenshots/02-chart-editing.jpg)<br>**Chart & Lyrics Editing**: draw, stretch, quantize, edit techniques & difficulty levels, and sync lyrics over detected voice. |

New to charting? Start with **[The Creator Tutorial](creator/TUTORIAL.md)** (also built into the app's **?** help and spotlight tour). Full accuracy benchmarks and known limits are in **[creator/README.md](creator/README.md)**.

---

## Library, Home & Offline Exports

Open to a streaming-style **Home** screen organized by artist, album, genre (manual or MusicBrainz), playlists, and recently played — or point *Change…* at any folder of `.psarc` files.

Export any song, folder, or 800+ song library into a zero-server offline karaoke page with `karaoke_export_html()`, `karaoke_export_library()`, or `tools/karaoke_export_html.py` (no R required).

| | |
|---|---|
| ![Home](docs/features/12-home.jpg)<br>**Home & Library**: browse artists, albums, genres, and playlists; launch any queue in Instrument or Karaoke mode. | ![Karaoke as HTML](docs/features/08-karaoke-html.jpg)<br>**Standalone Offline HTML**: one file or folder with lyrics, album art, vocal mute, and singing score — no server needed. |

---

## Documentation

| Guide | What's inside |
|---|---|
| **[docs/GUIDE.md](docs/GUIDE.md)** | Short guide: setup, controls, and where everything lives |
| **[docs/GALLERY.md](docs/GALLERY.md)** | Full 34-screenshot tour (17 Player/Karaoke + 17 Creator Studio) |
| **[docs/KARAOKE_EXPORT.md](docs/KARAOKE_EXPORT.md)** | Standalone HTML songbooks, catalogs, Python CLI, audio tools & delivery formats |
| **[docs/IMPLEMENTATION_GUIDE.md](docs/IMPLEMENTATION_GUIDE.md)** | Deep architecture, module walkthrough, and verification results |
| **[creator/README.md](creator/README.md)** & **[creator/TUTORIAL.md](creator/TUTORIAL.md)** | Creator studio technical reference, benchmarks, limits, and step-by-step tutorial |
| **[docs/DESIGN.md](docs/DESIGN.md)** | Taiga / Lumen design system tokens and Shiny · Quarto · HTML delivery spec |

## License

MIT — see [LICENSE.md](LICENSE.md) (copyright holder and year in `LICENSE`, as required by `DESCRIPTION`). Rocksmith archives and their audio are not part of this license: use only songs you own.
