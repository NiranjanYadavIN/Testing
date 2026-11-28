# RevaCut: Manual Editor Fix & Upgrade Plan (CapCut-class)

> Hand this file to the coding agent (Google AI Studio / Claude Code) as the single source of truth.
> Scope: **manual editing only**. The AI modules (`:ai:api`, `:ai:provider-gemini`) are OUT OF SCOPE for this plan. Do not modify them. Keep them compiling and keep their tests green.
> Goal: RevaCut becomes a complete, smooth, professional mobile video editor comparable to CapCut / InShot. **No feature in Section 4 may be skipped.** If something is blocked, document why in `docs/KNOWN_LIMITATIONS.md` and continue with the rest.

---

## 0. How the agent must work (rules)

1. **Plan first, code second.** For every phase: write a short plan, list files to touch, then implement.
2. **Do not break the module rules** in `docs/ARCHITECTURE.md` (feature modules never depend on other features or `:data:*`; `domain:*` stays pure Kotlin).
3. **Every new editing operation goes through `TimelineEditorEngine`** (pure Kotlin, deterministic, unit-tested). UI never mutates the timeline directly.
4. **Every timeline change must be undoable** via `TimelineHistory`.
5. **Preview and export must match.** Anything visible in preview (filter, transition, text style, speed, crop...) must be rendered identically by `Media3VideoRenderer`. Do not ship a preview-only effect.
6. **Schema migration:** `TimelineState.schemaVersion` goes 1 → 2. Old projects must still load (defaults for all new fields). Add migration tests.
7. **Performance budget:** 60 fps UI while scrubbing/dragging on a mid-range phone; no full-timeline recomposition per frame (see Section 6.5).
8. After each phase: build, run unit tests, fix lint warnings, update `docs/ARCHITECTURE.md`.
9. All new strings in `strings.xml` (no hard-coded text). All icon buttons need `contentDescription` and a min touch target of 48dp.

---

## 1. Current state (verified by reading the code)

### What exists
- Clean multi-module architecture, Room + DataStore persistence, Media3 playback + Transformer export, undo/redo, autosave.
- Timeline model: `videoClips`, `textOverlays`, `graphicOverlays`, `audioTracks`.
- `VideoClip` has: trim (`sourceStartMs/EndMs`), `speed` (field only), audio on/off + gain, fade in/out, `ClipMotion` (zoom/pan).
- Tools in UI: trim (buttons), split, move left/right, duplicate, delete, 5 text presets, SRT import / manual captions, 4 graphic shapes (arrow, circle, box, highlight), zoom/pan motion, one background-music track with gain/fade.
- Export screen with quality, storage warning, progress, cancel, share.

### What is wrong (must be fixed)

| # | Problem | Where |
|---|---------|-------|
| U1 | The whole editor is **one vertically scrolling Column** (preview, banners, transport, timeline, tool panel). Preview scrolls away. | `EditorScreen.kt` |
| U2 | Everything is wrapped in bordered **Surface cards** (transport card, timeline card, tool card, status banners). Looks like a settings page, not an editor. | `EditorScreen.kt`, `EditorTimelinePanel.kt`, `EditorToolPanels.kt`, `StudioComponents.kt` |
| U3 | Timeline clips are **plain coloured boxes**: no thumbnails, no waveform, no drag-to-trim handles, no pinch-zoom (button cycles zoom), no draggable playhead, no snapping, no drag-reorder. | `EditorTimelinePanel.kt` (no `pointerInput` / drag / transform gestures anywhere) |
| U4 | A separate **Slider** is used as scrubber; timeline is not the scrubber. | `TransportBar` |
| U5 | Tools live in a **ScrollableTabRow** with form-style panels (buttons for trim +/-). Not a mobile editor toolbar. | `EditorToolPanels.kt` |
| U6 | Trim is done with +/- buttons instead of dragging clip edges. | `ClipToolSection` |
| F1 | `VideoClip.speed` exists but **there is no UI** for speed. Verify the renderer + player actually honour it. | model only |
| F2 | Missing tools entirely (see Section 4): filters, adjust, transitions, crop/rotate/flip, reverse, freeze, volume keyframes, voiceover, stickers/emoji, PiP/overlay video, masks, canvas background, keyframes, effects, animations, text styling depth, etc. | whole app |
| F3 | Only **one** video track (clips are sequential). No overlay/PiP tracks. | `TimelineState` |
| F4 | Only **one** background audio track and no sound effects, no voiceover, no extract-audio. | `TimelineState`, UI |
| F5 | `TrackType` enum is `VIDEO, TEXT, AUDIO` but the timeline UI has 4 lanes (graphics is separate) - model and UI are inconsistent. | `TimelineModels.kt` |
| F6 | Text overlays: only 5 presets, limited styling, only position by fraction; no drag-on-preview, no pinch/rotate, no fonts, no stroke/shadow/animation. | `TextOverlayItem` |
| F7 | Overlays (text/graphics) cannot be moved/scaled/rotated directly on the preview. | `EditorScreen.kt` |

---

## 2. Target UX: the new Editor screen

### 2.1 Layout (portrait, phone)

```
┌──────────────────────────────────────────┐
│ ✕ Close      [Ratio ▾]  ↶  ↷       Export│  <- slim top bar (no card), 48dp
├──────────────────────────────────────────┤
│                                          │
│              PREVIEW (fixed)             │  <- ~38-42% of screen height, never scrolls
│        (overlay handles on selection)    │
│                                          │
├──────────────────────────────────────────┤
│ 00:03 / 00:42   ◀◀  ▶/❚❚  ▶▶    ⛶ full │  <- thin transport row, no card
├──────────────────────────────────────────┤
│ ruler ───────────┼────────────────────── │
│ [🎞 clip][🎞 clip][ + ]                  │  <- main track with thumbnails
│  overlay/PiP track(s)                    │
│  text/caption track                      │
│  sticker/effect track                    │  <- TIMELINE fixed center playhead,
│  ♪ audio waveform track(s)               │     vertical scroll for many tracks
├──────────────────────────────────────────┤
│ Edit  Audio  Text  Sticker  Overlay  Effects  Filters  Adjust  Canvas  ... │ <- bottom toolbar, horizontal scroll
└──────────────────────────────────────────┘
```

Rules:
- **Preview is fixed at top. Timeline + toolbar are fixed at bottom.** Only the timeline scrolls internally (horizontal time, vertical tracks).
- **No bordered cards.** Use full-bleed dark panels separated by 1px dividers. Remove `Surface(border=...)` wrappers from editor screens. Status messages become a transient **snackbar/toast**, not a permanent banner card.
- **Fixed centered playhead** (CapCut style): the timeline content scrolls under a static playhead; scrolling = scrubbing. Remove the separate Slider.
- **Contextual toolbar**: tapping a clip/text/sticker/audio replaces the bottom toolbar with that item's tool row (with a back arrow to return to the main toolbar). Tapping empty space deselects.
- **Pinch-zoom** on the timeline (two-finger), **long-press + drag** to reorder clips, **drag edge handles** to trim, **snap** to playhead / clip edges / markers with haptic tick.
- **Fullscreen preview** toggle (landscape playback).
- **Bottom sheets** (not tab cards) for fine-tuning (sliders for speed, volume, adjust values). Keep sheets short; dismiss by tapping preview.
- Haptics on snap, split, delete, and range limits.
- Home screen: project **grid with thumbnails**, big "New project" button, no list-of-cards look. Long-press / overflow menu for rename, duplicate, delete.

### 2.2 Bottom toolbar tree (every item must exist)

**Main toolbar (nothing selected):**
`Edit`, `Audio`, `Text`, `Captions`, `Stickers`, `Overlay`, `Effects`, `Filters`, `Adjust`, `Canvas`, `Aspect ratio`, `Templates(later, placeholder hidden)`

**When a main-track video clip is selected:**
`Split`, `Trim-left`, `Trim-right` (to playhead), `Speed`, `Volume`, `Animations`, `Transition` (after clip), `Delete`, `Duplicate`, `Reverse`, `Freeze`, `Rotate`, `Mirror`, `Flip`, `Crop`, `Transform` (scale/pos/rot), `Opacity`, `Mask`, `Chroma key`, `Blend`, `Filters`, `Adjust`, `Effects`, `Keyframe ◆`, `Fade`, `Extract audio`, `Replace`, `Stabilize(optional)`, `Background (canvas) for this clip`

**When an overlay/PiP clip is selected:** same as above plus `Layer order` (forward/back), `Mask`, `Blend`, `Chroma key`.

**When a text is selected:** `Edit text`, `Font`, `Style` (fill, stroke, shadow, background), `Format` (align, spacing, line height, bold/italic/underline), `Animation` (in/out/loop), `Effects/Glow`, `Opacity`, `Duplicate`, `Split`, `Delete`, `Keyframe ◆`, `Layer order`.

**When a sticker/emoji is selected:** `Animation`, `Opacity`, `Flip`, `Duplicate`, `Delete`, `Keyframe ◆`, `Layer order`.

**When an audio item is selected:** `Volume`, `Fade in/out`, `Speed`, `Split`, `Trim`, `Duplicate`, `Delete`, `Voice change(optional)`, `Beat markers (manual)`, `Mute`.

**Text track item = caption item:** same as text plus `Apply style to all captions`.

---

## 3. Domain model changes (`:domain:editing`, schema v2)

Keep everything backward compatible with defaults. All values validated in `init {}` like existing classes.

### 3.1 New / changed models

```kotlin
// Tracks
enum class TrackType { MAIN_VIDEO, OVERLAY_VIDEO, TEXT, STICKER, EFFECT, AUDIO }

data class TrackState(
  val id: String, val type: TrackType, val index: Int,
  val locked: Boolean = false, val hidden: Boolean = false, val muted: Boolean = false
)

// Common transform used by video, overlay, text, sticker
data class Transform2D(
  val positionX: Float = 0.5f, val positionY: Float = 0.5f,   // 0..1 of canvas
  val scale: Float = 1f,                                       // 0.05..10
  val rotationDeg: Float = 0f,
  val flipH: Boolean = false, val flipV: Boolean = false,
  val opacity: Float = 1f                                      // 0..1
)

// VideoClip additions (all defaulted)
data class VideoClip(
  /* existing fields ... */
  val trackId: String,                         // MAIN or OVERLAY track
  val transform: Transform2D = Transform2D(),
  val crop: CropRect? = null,                  // normalized l,t,r,b
  val rotationQuarterTurns: Int = 0,           // 0..3
  val reversed: Boolean = false,
  val speedCurve: List<SpeedPoint> = emptyList(), // empty = constant speed
  val freezeFrames: List<FreezeFrame> = emptyList(),
  val adjust: AdjustParams = AdjustParams(),
  val filter: FilterRef? = null,               // id + intensity 0..1
  val effects: List<EffectRef> = emptyList(),
  val mask: MaskSpec? = null,
  val chromaKey: ChromaKeySpec? = null,
  val blendMode: BlendMode = BlendMode.NORMAL,
  val transitionOut: TransitionSpec? = null,   // transition into the NEXT clip
  val animationIn: AnimationSpec? = null,
  val animationOut: AnimationSpec? = null,
  val animationLoop: AnimationSpec? = null,
  val volumeKeyframes: List<Keyframe<Float>> = emptyList(),
  val keyframes: ClipKeyframes = ClipKeyframes(), // position/scale/rotation/opacity
  val canvasBackground: CanvasBackground? = null,  // per-clip override, else project-level
  val stabilize: Boolean = false
)

data class SpeedPoint(val timeFraction: Float, val speed: Float) // speed 0.1..100
data class FreezeFrame(val atSourceMs: Long, val durationMs: Long)
data class CropRect(val left: Float, val top: Float, val right: Float, val bottom: Float)

data class AdjustParams(
  val brightness: Float = 0f, val contrast: Float = 0f, val saturation: Float = 0f,
  val sharpness: Float = 0f, val highlight: Float = 0f, val shadow: Float = 0f,
  val temperature: Float = 0f, val tint: Float = 0f, val hue: Float = 0f,
  val fade: Float = 0f, val vignette: Float = 0f, val grain: Float = 0f
) // each -1..1 (or 0..1 for vignette/grain), 0 = neutral

data class FilterRef(val filterId: String, val intensity: Float = 1f)
data class EffectRef(val effectId: String, val params: Map<String, Float> = emptyMap(),
                     val startMs: Long? = null, val endMs: Long? = null)

enum class BlendMode { NORMAL, MULTIPLY, SCREEN, OVERLAY, DARKEN, LIGHTEN, ADD }
data class MaskSpec(val shape: MaskShape, val feather: Float, val inverted: Boolean,
                    val centerX: Float, val centerY: Float, val width: Float, val height: Float, val rotationDeg: Float)
enum class MaskShape { LINEAR, MIRROR, CIRCLE, RECTANGLE, HEART, STAR }
data class ChromaKeySpec(val colorArgb: Long, val intensity: Float, val shadow: Float)

data class TransitionSpec(val transitionId: String, val durationMs: Long) // 100..2000ms
data class AnimationSpec(val animationId: String, val durationMs: Long)

data class Keyframe<T>(val timeMs: Long, val value: T, val easing: MotionEasing)
data class ClipKeyframes(
  val position: List<Keyframe<Pair<Float,Float>>> = emptyList(),
  val scale: List<Keyframe<Float>> = emptyList(),
  val rotation: List<Keyframe<Float>> = emptyList(),
  val opacity: List<Keyframe<Float>> = emptyList()
)

// Project-level canvas
sealed interface CanvasBackground {
  data class Color(val argb: Long): CanvasBackground
  data class Blur(val radius: Float): CanvasBackground
  data class Image(val uriString: String): CanvasBackground
  data class Gradient(val colors: List<Long>, val angleDeg: Float): CanvasBackground
}

// Text (extend TextOverlayItem)
data class TextOverlayItem(
  /* existing ... */
  val fontId: String = "default",
  val transform: Transform2D = Transform2D(),
  val strokeColorArgb: Long? = null, val strokeWidth: Float = 0f,
  val shadow: ShadowSpec? = null, val glowColorArgb: Long? = null,
  val letterSpacing: Float = 0f, val lineHeight: Float = 1f,
  val align: TextAlign = TextAlign.CENTER,
  val isItalic: Boolean = false, val isUnderline: Boolean = false,
  val backgroundCornerRadius: Float = 0.2f, val backgroundPadding: Float = 0.3f,
  val animationIn: AnimationSpec? = null, val animationOut: AnimationSpec? = null, val animationLoop: AnimationSpec? = null,
  val keyframes: ClipKeyframes = ClipKeyframes(), val trackId: String
)

// Stickers / emoji / shapes
data class StickerItem(
  val id: String, val trackId: String, val source: StickerSource, // BUNDLED id | EMOJI char | IMAGE uri
  val startMs: Long, val endMs: Long, val transform: Transform2D = Transform2D(),
  val animationIn: AnimationSpec? = null, val animationOut: AnimationSpec? = null, val animationLoop: AnimationSpec? = null,
  val keyframes: ClipKeyframes = ClipKeyframes()
)

// Audio
data class AudioTrackItem(
  /* existing ... */
  val trackId: String, val kind: AudioKind, // MUSIC, SFX, VOICEOVER, EXTRACTED
  val speed: Float = 1f, val pitchSemitones: Float = 0f,
  val volumeKeyframes: List<Keyframe<Float>> = emptyList(),
  val beatMarkersMs: List<Long> = emptyList()
)

// Timeline-level
data class TimelineState(
  val schemaVersion: Int = 2,
  /* existing ... */
  val tracks: List<TrackState>,
  val stickers: List<StickerItem> = emptyList(),
  val markers: List<Long> = emptyList(),
  val canvasBackground: CanvasBackground = CanvasBackground.Color(0xFF000000),
  val globalAdjust: AdjustParams? = null, val globalFilter: FilterRef? = null // "adjustment layer" option
)
```

### 3.2 Engine operations to add (`TimelineEditorEngine`)
All pure, deterministic, with unit tests (happy path + boundary + invalid):

`addClipToMain(at)`, `addClipToOverlay(trackId,at)`, `splitAt(clipId, ms)`, `trimStartTo(ms)`, `trimEndTo(ms)`, `dragTrimStart/End(delta)`, `reorder(clipId, newIndex)`, `moveOverlay(clipId, newStartMs, newTrackId)`, `setSpeed(clipId, speed)`, `setSpeedCurve`, `reverse`, `freezeFrameAt(playheadMs, durationMs)`, `setCrop`, `rotate90`, `flip`, `setTransform`, `setAdjust`, `setFilter`, `addEffect/removeEffect`, `setMask`, `setChromaKey`, `setBlend`, `setTransition(clipIndex, spec)`, `setAnimation(in/out/loop)`, `addKeyframe/updateKeyframe/removeKeyframe`, `extractAudio(clipId)`, `replaceClip(clipId, newSource)`, `addSticker`, `updateSticker`, `addText`, `updateText`, `addAudio(kind)`, `splitAudio`, `setAudioVolumeKeyframes`, `addMarker/removeMarker`, `setCanvasBackground`, `changeAspectRatio`, `lockTrack/hideTrack/muteTrack`, `copy/paste item`, `bringForward/sendBackward`, `rippleDelete` (delete + close gap on main track).

Rules: main track is **magnetic** (no gaps; deleting closes the gap). Overlay/text/sticker/audio tracks are free-position. A transition's duration cannot exceed 50% of either adjacent clip.

---

## 4. COMPLETE feature checklist (nothing may be missing)

Mark each `[ ]` → `[x]` in `docs/FEATURE_PROGRESS.md` as you complete it. "P" = phase from Section 7.

### 4.1 Project, import, canvas
- [ ] (P2) Multi-select import from gallery (video + photo), reorder before creating
- [ ] (P2) **Photo support** as clips (default 3s, adjustable duration, Ken-Burns via keyframes)
- [ ] (P2) "+" button at end of main track to add more clips (video/photo) inside editor
- [ ] (P2) Aspect ratios: 9:16, 16:9, 1:1, 4:5, 3:4, 4:3, 21:9, 2:3, 3:2, Original; change any time
- [ ] (P5) Canvas background: colour, blur (levels), image, gradient (per project and per clip)
- [ ] (P2) Project cover frame picker; thumbnails on Home
- [ ] (P2) Draft management: rename, duplicate, delete, sort by date/name, multi-select delete
- [ ] (P2) Autosave + crash-safe recovery (keep existing)

### 4.2 Timeline & interaction
- [ ] (P1) Fixed centred playhead; scrolling timeline = scrubbing; tap ruler to seek
- [ ] (P1) Pinch-zoom + zoom-to-fit button; zoom range 0.25x..16x with frame-level at max
- [ ] (P1) Video thumbnails on clips (cached, async, LRU); photo thumbnails
- [ ] (P1) Audio **waveform** rendering (computed once, cached in `/cache`)
- [ ] (P1) Drag clip edges to trim (live preview of the frame being trimmed)
- [ ] (P1) Long-press + drag to reorder main-track clips
- [ ] (P1) Snapping (playhead, clip edges, markers, 0) with haptic tick, toggle-able
- [ ] (P1) Multi-track vertical scroll; track labels collapse when many tracks
- [ ] (P3) Overlay (PiP) tracks, text track(s), sticker track, effect track, audio tracks (unlimited, practical cap 10 per type)
- [ ] (P3) Track controls: lock, hide, mute
- [ ] (P3) Markers (add at playhead, jump between, delete)
- [ ] (P1) Undo/redo (existing) shown in top bar; also long-history (≥100 steps)
- [ ] (P3) Copy / paste / duplicate for any item
- [ ] (P3) Select multiple items (optional but preferred) for delete/move
- [ ] (P1) Frame step ±1 frame (not only ±1s) and ±1s buttons

### 4.3 Video clip tools
- [ ] (P1) Split at playhead, Delete, Ripple delete, Duplicate
- [ ] (P1) Trim to playhead (left/right) buttons plus drag handles
- [ ] (P2) **Speed**: constant 0.1x–100x, with option "keep pitch" for audio
- [ ] (P4) **Speed curve**: presets (Montage, Hero, Bullet, Jump cut, Flash in/out) + custom points
- [ ] (P2) **Reverse**
- [ ] (P2) **Freeze frame** (insert still of given duration at playhead)
- [ ] (P2) Rotate 90° steps, Mirror (H), Flip (V)
- [ ] (P2) **Crop**: free, ratio presets, rotate-fine (±45°) inside crop UI
- [ ] (P3) **Transform**: scale, position, rotation by on-preview gestures + numeric sheet; reset
- [ ] (P3) Opacity
- [ ] (P3) Blend modes
- [ ] (P4) Masks: linear, mirror, circle, rectangle, heart, star; feather, invert, position/rotate/scale on preview
- [ ] (P4) Chroma key (colour picker on preview, intensity, shadow)
- [ ] (P4) Stabilize (basic, optional - if unsupported, document)
- [ ] (P2) Volume (0–200%), mute, fade in/out
- [ ] (P4) Volume keyframes (audio envelope)
- [ ] (P2) Extract audio (creates AUDIO item, mutes clip)
- [ ] (P2) Replace clip (keep timing)
- [ ] (P3) Layer ordering for overlays (bring forward / send backward)
- [ ] (P4) **Keyframes** (position, scale, rotation, opacity) with ◆ add/remove button, easing per keyframe, jump prev/next keyframe
- [ ] (P4) Existing zoom/pan `ClipMotion` is migrated into keyframes (scale+position) so old projects keep working

### 4.4 Transitions
- [ ] (P4) Transition between main-track clips, duration 0.1–2s, apply-to-all option
- [ ] (P4) Minimum set (each must render in preview + export): Fade, Dip-to-black, Dip-to-white, Dissolve, Slide L/R/U/D, Push, Wipe L/R/U/D, Zoom in, Zoom out, Spin, Blur, Glitch, Flash, Circle open/close, Mirror, Shake, Pull-in/out
- [ ] (P4) Implementation: custom `GlShaderProgram`-based transition compositing two sequences (see 6.3)

### 4.5 Filters, adjust, effects, animations
- [ ] (P4) **Filters**: ≥ 30 LUT-based filters in categories (Basic, Portrait, Food, Scenery, Retro, Film, B&W, Cinematic), intensity slider, apply to clip / to all / as timeline adjustment layer. Use bundled small LUTs (`SingleColorLut`, 33³ or 16³ PNG/CUBE) stored in `assets/`
- [ ] (P4) **Adjust**: brightness, contrast, saturation, sharpness, highlight, shadow, temperature, tint, hue, fade, vignette, grain, each with reset; "apply to all"
- [ ] (P5) **Effects** (time-ranged on effect track or per clip), ≥ 25: Blur, Radial blur, Glitch, RGB split, Shake, Zoom pulse, Flash, Vignette pulse, Film grain, VHS, Retro TV, Pixelate, Mosaic, Mirror, Kaleidoscope, Fisheye, Lens flare, Light leak, Snow, Rain, Sparkle, Confetti(bitmap sequence), Duotone, Edge glow, Black&White flicker
- [ ] (P4) **Animations** In / Out / Loop for video/overlay/text/stickers: Fade, Slide (4), Zoom in/out, Spin, Bounce, Pop, Wobble, Swing, Pulse, Flip, Typewriter(text), Wave(text)
- [ ] (P5) Beauty/face tools: out of scope for now (document)

### 4.6 Text & captions (manual)
- [ ] (P3) Add text; on-preview drag, pinch-scale, two-finger rotate, delete via handle; double-tap to edit
- [ ] (P3) **Fonts**: bundle ≥ 25 fonts (Latin + Devanagari + a few display fonts); font picker with live preview
- [ ] (P3) Style: fill colour (palette + custom picker + eyedropper), stroke, shadow, glow, background box (colour, opacity, radius, padding), gradient fill (optional)
- [ ] (P3) Format: align L/C/R, bold, italic, underline, letter spacing, line height, case (UPPER/lower)
- [ ] (P3) Text presets / styles gallery (keep existing 5 and add ≥ 20)
- [ ] (P3) Text animations In/Out/Loop incl. Typewriter
- [ ] (P3) Keyframes for text
- [ ] (P3) Manual captions: add caption line-by-line at playhead, edit list (text + time), SRT import (keep) and **SRT export**
- [ ] (P3) "Apply style to all captions"
- [ ] (P3) Safe-area guides (toggle) for 9:16 social UI overlap

### 4.7 Stickers, shapes, drawing
- [ ] (P5) Emoji picker (system emoji rendered to bitmap)
- [ ] (P5) Bundled sticker packs (≥ 100 vector/PNG stickers, offline), categories + search
- [ ] (P5) Shapes (rect, rounded, circle, triangle, star, heart, line, arrow) with fill/stroke - extend `GraphicOverlayItem` to the common `Transform2D`
- [ ] (P5) Add own image as sticker (picker), with transparency support
- [ ] (P5) Animated stickers via image sequence/APNG/WebP where feasible; otherwise static + animations
- [ ] (P5) Freehand draw/doodle tool (brush, colour, size, undo) rendered as a bitmap overlay

### 4.8 Audio
- [ ] (P2) Add music from device (existing) plus **multiple** audio tracks
- [ ] (P2) Bundled royalty-free sound effects (≥ 50, offline, categories) - verify licences, list in `docs/THIRD_PARTY_NOTICES.md`
- [ ] (P2) **Voiceover** recording (mic permission requested only on tap, live level meter, record over playhead, mutes other audio optionally)
- [ ] (P2) Extract audio from video
- [ ] (P2) Per-item volume, fade in/out, speed (+ keep-pitch), split, trim, duplicate, delete
- [ ] (P1) Waveform display
- [ ] (P4) Volume keyframes
- [ ] (P5) Voice effects (pitch shift presets: Chipmunk, Deep, Robot-lite) via `AudioProcessor`
- [ ] (P3) Manual beat markers (tap-to-mark while playing)
- [ ] (P2) Audio ducking (lower music while voiceover) - simple toggle

### 4.9 Preview
- [ ] (P1) Fixed preview, fullscreen toggle, play/pause, loop toggle
- [ ] (P3) On-preview gesture handles for selected item: move, scale (pinch), rotate (two-finger), snap-to-center guides, flip, delete, duplicate
- [ ] (P1) Safe-area / grid / centre guides toggle
- [ ] (P2) Preview quality fallback (draft resolution) when device is slow

### 4.10 Export & share
- [ ] (P6) Resolution: 480p, 720p, 1080p, 2K, 4K (limited by device capability)
- [ ] (P6) Frame rate: 24, 25, 30, 50, 60
- [ ] (P6) Bitrate/quality: Low / Recommended / High, with estimated file size
- [ ] (P6) Codec H.264 / HEVC (when supported)
- [ ] (P6) Export audio only (m4a/mp3) and **export GIF** (optional)
- [ ] (P6) Save to gallery, share sheet, cancel, background-safe export (foreground service with notification so export survives app switch)
- [ ] (P6) Export a single frame as image (still)
- [ ] (P6) Export progress notification

### 4.11 Quality of life
- [ ] (P6) Onboarding hints (first-run coachmarks: pinch zoom, long-press reorder), skippable
- [ ] (P6) Tooltips for icons (long-press labels)
- [ ] (P6) Haptic feedback setting
- [ ] (P6) Light/dark theme (keep), reduce-motion respect
- [ ] (P6) Landscape support for editor (preview left, timeline right/bottom) at least for tablets/foldables
- [ ] (P6) Accessibility labels everywhere; talkback-friendly toolbar

---

## 5. Module / file changes

| Area | Action |
|------|--------|
| `:core:designsystem` | Remove card-heavy components from editor use; add `EditorToolbar`, `ToolbarItem`, `SubToolbar`, `EditorBottomSheet`, `SliderRow`, `ColorPicker`, `SegmentedChips`, `EditorSnackbar`. Keep `StudioEmptyState` for Home only. Add dark "editor" colour tokens (flat panels `#0E1014`, dividers `#1E2229`, accent teal). |
| `:domain:editing` | Section 3 models, engine ops, history, **schema v1→v2 migration**. Split `TimelineEditorEngine` (381 lines now) into focused files (`ClipOps`, `TrackOps`, `OverlayOps`, `AudioOps`, `KeyframeOps`). |
| `:data:project` | Serialization migration, thumbnail cache, waveform cache cleanup. |
| `:core:media` | `ThumbnailStripProvider` (video strip thumbnails by time, async, LRU), `WaveformExtractor` (decode → peaks → cached file), `AudioRecorder` (voiceover). |
| `:media:playback` | Support multi-track composition preview: main + overlay video (multiple players or `CompositionPlayer`), speed/reverse, per-clip effects. Evaluate **Media3 `CompositionPlayer`** (preferred, same Composition model as Transformer, gives preview/export parity). Fallback: multiple ExoPlayers with sync. |
| `:media:rendering-media3` | Build `Composition` from `TimelineState` including: speed (`SpeedChangeEffect`/audio processor), reverse (pre-render reversed temp file), crop, rotate/flip, scale/position (`ScaleAndRotateTransformation`, `Presentation`), adjust (`Brightness`, `Contrast`, `HslAdjustment`, `RgbAdjustment`, custom shader for the rest), LUT filters (`SingleColorLut`), overlays (`OverlayEffect` + bitmap/text/sticker overlays with keyframed settings), transitions (custom `GlShaderProgram`), masks/blend/chroma (custom shader). Verify every class name against the pinned Media3 version (1.11.1); write a custom `GlEffect` where Media3 has none. |
| `:feature:editor` | Rewrite screen into: `EditorScreen` (scaffold), `PreviewArea`, `TransportRow`, `TimelineView` (Canvas + pointerInput), `ToolbarHost`, `tools/` package (one file per tool: `SpeedTool`, `CropTool`, `FilterTool`, `AdjustTool`, `TransitionTool`, `TextTool`, `StickerTool`, `AudioTool`, `VoiceoverTool`, `CanvasTool`, `KeyframeTool`, `MaskTool`, `EffectsTool`...). Replace the giant parameter list with a single `EditorAction` sealed interface + `onAction(EditorAction)` and split `EditorViewModel` (839 lines) into state holders (`TimelineStateHolder`, `PlaybackStateHolder`, `SelectionStateHolder`, `ToolStateHolder`). |
| `:feature:importmedia` | Multi-select, photos, reorder; reuse picker inside editor for "+". |
| `:feature:home` | Grid with thumbnails, cover, sort, multi-select. |
| `:feature:export` | Section 4.10 options + foreground service. |
| `assets/` | `luts/`, `fonts/`, `stickers/`, `sfx/`, `transitions/` (shaders as `.glsl` or Kotlin strings). Keep APK size in check: use WebP/vector, compress SFX (aac), consider Play Asset Delivery (on-demand pack) if bundle > 150 MB. |

---

## 6. Technical guidance

### 6.1 Timeline view (Compose)
- Draw the timeline in a **custom `Canvas`/`Layout`** with `pointerInput` (`detectTransformGestures` for pinch, `detectDragGesturesAfterLongPress` for reorder, per-handle `detectHorizontalDragGestures` for trim). Do not use hundreds of nested Boxes per clip.
- Keep a `TimelineViewport(pxPerMs, scrollMs)` state; derive visible range; **only compose/draw visible items**.
- Fixed centre playhead: `scrollMs` is the source of truth while the user is scrolling (paused); during playback, `scrollMs` follows player position. While dragging/scrubbing, seek the player with throttling (≥ 30 ms) and use `seekTo` with closest-sync mode for smoothness, exact seek on release.
- Thumbnails: request by `(sourceId, timeBucket)` → `LruCache<Bitmap>` + disk cache; generate off main thread with `MediaMetadataRetriever.getScaledFrameAtTime`, batch by visible range, cancel on scroll.
- Waveform: decode once with `MediaExtractor` + `MediaCodec`, store peaks (e.g. 100 peaks/sec as `ByteArray`) per audio source in cache; draw as bars.

### 6.2 Gestures on preview
- Selected overlay shows a bounding box with handles (corner = scale/rotate, edge = crop for video/mask, top-right = delete, etc.). Use `Transform2D` in canvas-fraction units so preview and export use the same math.
- Snap to centre lines and to 0/90/180/270° rotation with haptic tick.

### 6.3 Rendering parity (most important engineering risk)
- Define one `RenderGraph` builder in `:media:rendering-api` (pure Kotlin) that converts `TimelineState` → neutral list of render items with resolved per-time parameters (keyframes interpolated). Both the **preview** and the **exporter** consume this same graph.
- Transitions: render the outgoing and incoming clip with overlap and blend in a shader using progress `t` (0..1). If Transformer sequences cannot overlap natively, pre-compose overlap regions via a custom `VideoCompositorSettings`/`Compositor` or render the transition segment to a temp file and splice. Pick one approach, spike it in Phase 4 week 1, document decision in `docs/DECISIONS.md`.
- Reverse: transcode the source range reversed into a cache temp file (background job with progress UI), reference it from the clip; delete on cleanup.
- Speed: apply to video via `SpeedChangeEffect` and to audio via `SonicAudioProcessor`/speed provider so A/V stay in sync; for speed curves use `SpeedProvider` with segments.
- Freeze frame: generate a still segment (single frame held for N ms).
- Text/sticker/draw overlays: render to bitmaps per keyframe state or use `OverlayEffect` with a `TextureOverlay` that updates per presentation time (so animations work in export).
- Add golden-image tests (Robolectric/instrumented) that render a frame at t from the graph and compare to a reference with tolerance.

### 6.4 State architecture
- Single immutable `TimelineState` → history stack stores diffs or snapshots (snapshots OK up to a few MB; compress if needed).
- Gestures that stream (drag, slider) update a **transient** state and commit **one** history entry on release.
- UI state split so that playback position ticks (every ~16–33 ms) only recompose the playhead/time text, not the whole editor.

### 6.5 Performance rules
- Hoist `playbackPosition` reads into the smallest composables (use `derivedStateOf`, lambdas `() -> Long`).
- Stable/immutable model annotations (`@Immutable` / `kotlinx.collections.immutable`) for list parameters.
- Avoid allocating in draw loops. Pre-size caches.
- Test on a low-end (3 GB RAM) device profile; if too slow, reduce preview resolution (draft mode) automatically.
- Baseline Profile for the editor screen.

---

## 7. Phased delivery (do in order)

### Phase 1: Editor shell & timeline feel (fixes U1-U6)
**Tasks:** new layout (fixed preview/timeline/toolbar), remove cards & banners, slim top bar, thin transport row, fixed centre playhead scrubbing, pinch-zoom, thumbnails, waveform, drag-trim handles, drag-reorder, snapping + haptics, bottom toolbar + contextual sub-toolbar framework, `EditorAction` refactor, Home grid with thumbnails.
**Done when:** editing a 5-clip project feels like CapCut: preview never moves, timeline scrolls smoothly at 60 fps, trim by dragging works with live frame, no bordered cards remain in the editor, all old features still reachable from the new toolbar, all old tests pass.

### Phase 2: Core clip & audio tools
Speed, reverse, freeze, rotate/mirror/flip, crop, volume/fade (move to sheets), extract audio, replace, photo clips, "+" add clip, multi-import, aspect ratio switch, multi audio tracks, SFX library, voiceover, ducking, draft management.
**Done when:** each tool works in preview **and** exported MP4 matches.

### Phase 3: Multi-track, overlays, text
Track model v2 + migration, overlay video (PiP), transform with preview gestures, opacity, blend, layer order, lock/hide/mute, markers, copy/paste, full text system (fonts, styles, formats, animations basic, drag/pinch/rotate on preview), manual captions + SRT export, safe-area guides.

### Phase 4: Look & motion
Filters (LUT), Adjust, Transitions (≥ 22), Animations (in/out/loop), Keyframes (+ migrate old `ClipMotion`), Masks, Chroma key, Speed curves, Volume keyframes, Stabilize (if feasible).

### Phase 5: Creative content
Effects (≥ 25), Stickers/emoji/shapes/own image, Doodle, Canvas background (blur/colour/image/gradient), Voice effects.

### Phase 6: Export & polish
All export options, foreground export service, audio-only/GIF/frame export, onboarding hints, tooltips, haptic settings, landscape layout, accessibility pass, performance pass (Baseline Profile), crash/ANR pass, APK size pass.

---

## 8. Testing & acceptance

- **Unit (pure Kotlin):** every engine op (normal + edge cases), migration v1→v2 (load a fixture JSON of a v1 project), keyframe interpolation, snapping math, transition duration limits, ripple delete, speed/duration maths (timeline duration with speed + curve).
- **UI tests (Compose):** toolbar navigation, contextual toolbar switching, selection/deselection, undo/redo after each tool.
- **Render tests:** one golden test per transition, filter, effect, mask, blend, chroma; export a 3-clip sample and verify duration, resolution, audio presence.
- **Manual QA checklist** (`docs/QA_CHECKLIST.md`): every checkbox in Section 4 with a "how to verify" line.
- **Regression:** open a project saved by the current app version; it must load, play, and export identically.
- **Definition of Done for the whole plan:** all Section 4 boxes checked (or documented limitation), no Surface-card look in editor, preview/export parity verified, 60 fps scrubbing on mid-range device, no crashes in a 30-minute monkey run.

---

## 9. Things to be careful about

1. **Preview/export mismatch** is the #1 way editors lose trust. Never add an effect to only one side.
2. **Memory:** thumbnails and waveforms must be cached and bounded; never hold full-res bitmaps for timeline strips.
3. **Large files / 4K:** check `ExportCapabilityProfile` before offering 4K/60/HEVC; show disabled options with the reason.
4. **Permissions:** keep the zero-permission philosophy (Photo Picker/SAF). Ask `RECORD_AUDIO` only when the user taps Voiceover. Foreground service for export needs the proper type + notification permission handling on Android 13+.
5. **Licences:** bundled fonts, SFX, stickers, LUTs must be royalty-free/commercial-OK; list them in `docs/THIRD_PARTY_NOTICES.md`.
6. **APK size:** assets can grow quickly. Prefer on-demand asset packs for stickers/SFX/fonts beyond a core set.
7. **Backward compatibility:** every new field has a default; unknown keys must be ignored (`ignoreUnknownKeys = true`).
8. **Do not touch** `:ai:*` modules. If AI UI entry points exist in the editor top bar, hide the AI button behind a `BuildConfig`/feature flag for now (do not delete the code).

---

## 10. First actions for the agent (copy-paste checklist)

1. Read `docs/ARCHITECTURE.md`, `EditorScreen.kt`, `EditorTimelinePanel.kt`, `EditorToolPanels.kt`, `TimelineEditorEngine.kt`, `Media3VideoRenderer.kt`, `Media3PlaybackController.kt`.
2. Write `docs/MANUAL_EDITOR_PLAN.md` summarising this file in your own words with a file-by-file task list for **Phase 1 only**.
3. Create `docs/FEATURE_PROGRESS.md` from Section 4 (all unchecked).
4. Implement Phase 1, build, test, update docs. Stop and report before starting Phase 2.
