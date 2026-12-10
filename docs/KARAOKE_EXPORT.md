# Standalone Karaoke Exports & Audio Prerequisites

RockShiny's karaoke player runs inside Shiny **and** exports to self-contained offline HTML pages — either from R or with zero R installation via the byte-identical Python CLI.

## Export from R

```r
for (f in list.files("R", full.names = TRUE)) source(f)

# Single song -> one self-contained HTML file (lyrics, album art, audio embedded)
karaoke_export_html("songs/Dire-Straits_Sultans-of-Swing_v443_m.psarc", "sultans.html")

# A folder (up to 100 songs) -> standalone karaoke folder (index.html + index_files/*.m4a)
karaoke_export_html("songs", "karaoke/index.html", audio_format = "m4a")

# Only include songs that already have embedded lyrics in the .psarc
karaoke_export_html("songs", "karaoke/index.html", lyrics_only = TRUE)

# A large library (100+ songs) -> searchable offline catalog; songs load on demand
karaoke_export_library("~/Music/Rocksmith", "karaoke/index.html")
```

You can also click **Download as HTML** directly inside the Shiny Karaoke view.

## Export without R (Python CLI)

`tools/karaoke_export_html.py` produces byte-identical output without requiring R. With no arguments it builds `karaoke/` from `songs/`:

```bash
pip install wem2ogg                       # audio decoder (unless vgmstream-cli is installed)
python3 tools/karaoke_export_html.py      # songs/ -> karaoke/index.html + karaoke/index_files/ (m4a)

python3 tools/karaoke_export_html.py ~/Music/Rocksmith \
  -o karaoke/index.html --audio-format m4a --lyrics-only

# Large library: searchable catalog that builds songs on demand when opened
python3 tools/karaoke_export_html.py --library ~/Music/Rocksmith --serve
```

## Standalone Folder vs. Single-File Export

- **Standalone karaoke folder** (`karaoke/index.html` + `karaoke/index_files/<artist-title>.m4a`): up to 100 songs, with no library index or catalog overhead. Copy the `karaoke/` folder anywhere — it needs nothing outside itself. Songs without embedded lyrics look up a sibling `.lrc`, query **LRCLIB**, or fetch on open; pass `lyrics_only = TRUE` / `--lyrics-only` to skip songs without embedded lyrics.
- **Serving locally for Web Audio features**: opening `karaoke/index.html` directly from `file://` plays audio and wipes lyrics normally, but browser security restricts reading external sibling audio samples for **vocal suppression** and **auto-syncing web lyrics**. Serve the folder locally to unlock both:
  ```bash
  python3 -m http.server -d karaoke
  ```
- **Single-file bundle** (e.g. `exports/sing-sampler.html`): embeds the audio right inside the HTML (up to ~12 songs), so vocal suppression and singing scoring work directly from `file://` with no local server.

## Audio Conversion Prerequisites

Decoding Rocksmith Wwise `.wem` audio requires **`vgmstream-cli` + `ffmpeg`** on `PATH` (for the Python CLI, `wem2ogg` can substitute for `vgmstream-cli`).

> **Note:** `ffmpeg` alone **cannot** decode `.wem` files. Delivery format (Ogg Vorbis, AAC/M4A, Opus, FLAC, or WAV) is negotiated automatically from your `ffmpeg` encoders and what your browser supports. Without these tools, the highway still renders and plays silently (or with synthesized guide tones for piano/harmonica/MIDI).

## Delivery Formats

| Format | Status | Entry point |
|---|---|---|
| **Shiny** | Shipped | `shiny::runApp()` (`app.R`); karaoke: `mod_karaoke_*()`, `karaokeOutput()` |
| **HTML (Karaoke)** | Shipped | `karaoke_export_html(songs, file)`, `karaoke_export_library(dir, file)`, or `tools/karaoke_export_html.py` |
| **Creator Studio** | Shipped (Shiny + offline HTML) | `shiny::runApp("creator")`, `mod_creator_ui()` / `mod_creator_server()`; `creator/RockShinyCreator.html` (`creator_build_html()`) |
| **HTML (Highway)** | Specified | Planned `rs_export_html(song, arrangement, instrument)` |
| **Quarto** | Specified | Planned `rs_quarto_block(song, …)` |

See [DESIGN.md](DESIGN.md) for the Taiga / Lumen design tokens and delivery specification.
