# RockShiny Visual Gallery

Every screenshot below was captured directly from the live players and Creator studio using real song data and decoded audio.

- **Player & Karaoke** (17 screenshots) — captured in headless Chromium via `tests/frontend/harness.html` and `home_harness.html` (full captions and provenance also in [DESIGN.md](DESIGN.md)).
- **RockShiny Creator** (17 screenshots) — captured from the built-in song-making studio ([creator/README.md](../creator/README.md)).

---

## Player & Karaoke (17 screenshots)

| | |
|---|---|
| ![Note highway](features/01-highway.jpg)<br>**Note highway**: *Sultans of Swing* (lead) — 3D highway with chord frames and names, album art, section, tuning, lyrics, and timeline. | ![Bass](features/02-bass.jpg)<br>**Bass**: *Sultans of Swing* (bass) — four strings, ghost neck and headstock with tuning pegs, and sustains. |
| ![Practice loop](features/03-practice-loop.jpg)<br>**Practice loop**: *Riding With The King* (lead) — solo looped at 75% with lead-in countdown, loop band on timeline, and auto speed-up per pass. | ![Piano](features/04-piano.jpg)<br>**Piano**: *Riding With The King* (rhythm) — 3D keyboard highway with color-coded hands (left blue, right green). |
| ![Harmonica](features/05-harmonica.jpg)<br>**Harmonica**: *Sultans of Swing* (lead) — 10-hole diatonic harmonica with automatically chosen harp key (C) and blow/draw/bend tab. | ![HTML/SVG renderer](features/06-html-renderer.jpg)<br>**HTML/SVG renderer**: *Riding With The King* (lead) on the zero-dependency HTML/SVG renderer — full bend and vibrato, switchable at runtime. |
| ![Karaoke](features/07-karaoke.jpg)<br>**Karaoke**: *Riding With The King* — current line wipes syllable by syllable in time with the audio; section names and sung-line timeline. | ![Karaoke as a standalone HTML page](features/08-karaoke-html.jpg)<br>**Karaoke as a standalone HTML page**: `karaoke_export_html()` — the same player in one offline page, shown here as a songbook in lyric-sheet view. |
| ![Song library](features/09-library.jpg)<br>**Song library folder**: folder dialog (*Change…* under either song list) — type a path or browse folders, subfolders optional. | ![Karaoke catalog](features/10-karaoke-catalog.jpg)<br>**Karaoke catalog (827 songs)**: one offline searchable page whose songs load on demand when picked. |
| ![Web lyrics, syllable by syllable](features/11-web-lyrics-syllables.jpg)<br>**Web lyrics, syllable by syllable**: line-timed LRC / LRCLIB lyrics wiped per syllable with estimated timing, flagged by the `≈` syllables badge. | ![Home](features/12-home.jpg)<br>**Home**: streaming-style home screen with library panel (playlists, artists, albums, genres), quick tiles, shelves, and *Open in: Instrument \| Karaoke*. |
| ![Playlist](features/13-playlist.jpg)<br>**Playlist**: mosaic cover and color-matched backdrop; Play (instrument), Sing (karaoke), shuffle, rename, delete, and drag-to-reorder. | ![Opening a song](features/14-loading.jpg)<br>**Opening a song**: upload progress in the dropzone and loading overlay on the player until the song is ready. |
| ![Singing, scored](features/15-singing.jpg)<br>**Singing, scored**: *Get Lucky* with original vocals at 30% and microphone input — pitch lane (charted melody in amber, voice dots colored by accuracy), live score, and line rating. | ![Results of a sung song](features/16-sing-results.jpg)<br>**Results of a sung song**: total score, rating, pitch and timing accuracy, lines sung, best streak, per-line bar chart, and personal best. |
| ![The original voice](features/17-voice.jpg)<br>**The original voice**: transport voice popover for real-time vocal volume (0–100%) and mute via center-channel stereo suppression. | |

---

## RockShiny Creator Studio (17 screenshots)

| | |
|---|---|
| ![The studio](../creator/docs/screenshots/01-studio.jpg)<br>**The studio**: the mix, each chart as tablature (chords framed and named, sustains, techniques), syllable-by-syllable lyrics, sections, and beat grid on one timeline. | ![Chart editing](../creator/docs/screenshots/02-chart-editing.jpg)<br>**Chart editing**: draw, move, stretch, erase, quantize, copy, and paste with undo; fret, string, sustain, bend, slide, and every technique in the inspector or from the keyboard. |
| ![Song details](../creator/docs/screenshots/03-song.jpg)<br>**Song details and charts**: title, artist, album, volumes, album art (any image, stored as DDS); add lead, rhythm, bass, or combo charts in any tuning. | ![Lyrics](../creator/docs/screenshots/04-lyrics.jpg)<br>**Lyrics, synced to the recording**: LRCLIB, `.lrc`, or pasted text become Rocksmith syllables; auto-sync lines them up with the singing, then tap-sync, stretch, or drag. |
| ![Stems](../creator/docs/screenshots/05-stems.jpg)<br>**Instrument stems**: vocals, guitar, bass, drums, and the rest separated using the song's own charts and lyrics; mute, solo, mix, download as WAV, or keep in the library. | ![Beats](../creator/docs/screenshots/06-beats.jpg)<br>**Beats and tempo**: detected from audio or set from any beat on; drag beats, set bar starts, ×2 / ÷2, shift the chart, metronome. |
| ![New song](../creator/docs/screenshots/07-new-song.jpg)<br>**A new song from an audio file**: MP3, OGG, WAV, FLAC, M4A, or `.wem`; metadata from file name, beat grid from audio, empty charts ready to draw. | ![Save](../creator/docs/screenshots/08-save.jpg)<br>**Save for PC or Mac, checked**: unchanged files written back byte for byte, edited charts recompiled, saved into the library, and verified by RockShiny's parsers. |
| ![Difficulty levels](../creator/docs/screenshots/11-levels.jpg)<br>**Difficulty levels, kept and edited**: view any level of a chart on the timeline with omitted notes shown as dashed ghosts; add or remove a level per section or globally. | ![Automatic levels](../creator/docs/screenshots/12-auto-levels.jpg)<br>**Easier levels, created automatically**: *Create easier levels* builds levels from the full chart (strongest beats first, chords on fewer strings) for RockShiny's difficulty slider. |
| ![Help](../creator/docs/screenshots/13-help.jpg)<br>**Help built in**: capabilities, limits, how difficulty levels work, and every keyboard shortcut (the **?** button or key). | ![Tour](../creator/docs/screenshots/14-tour.jpg)<br>**A guided tour**: interactive spotlight walking over each part of the studio with explanatory cards. |
| ![Lyrics over the voice](../creator/docs/screenshots/15-voice-sync.jpg)<br>**Lyrics over the voice**: detected singing energy drawn under the lyrics; *Sync each line* fits lyrics from another take line by line. | ![Draft](../creator/docs/screenshots/16-draft.jpg)<br>**A chart drafted by ear**: chords placed on every beat heard in the recording in shapes for the chart's tuning (rough starting point: ~half right). |
| ![Tuner](../creator/docs/screenshots/17-tuner.jpg)<br>**Play it in with the tuner**: guitar into the microphone; each note or strum enters the chart at the playhead or live as you play along. | ![In RockShiny](../creator/docs/screenshots/09-in-rockshiny.jpg)<br>**Integrated in RockShiny**: Home · Instrument · Karaoke · Creator, all in one Shiny app. |
| ![Offline](../creator/docs/screenshots/10-offline.jpg)<br>**One offline HTML file**: `creator/RockShinyCreator.html` opens from disk — reads, decodes (including Wwise `.wem`), edits, and writes `.psarc` files with no server. | |
