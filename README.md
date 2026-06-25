# The Darkroom

An original AI image and video generation web app built around the metaphor of an analog photography darkroom — not another violet-gradient "AI tool" dashboard.

## Concept

Most AI generation products share the same visual language: cool dark backgrounds, purple-to-blue gradients, neon accents, and a sterile SaaS layout. **The Darkroom** deliberately rejects that template.

The entire experience is framed as a warm, dim developing room:

- **Writing a prompt** = loading and exposing film
- **Generating** = developing in a chemical bath — images resolve from black into clarity
- **Past generations** = prints clipped to a drying line, not flat thumbnail strips
- **The palette** = safelight amber-red and warm charcoal-brown, not cool gray or violet

This metaphor isn't decoration layered on a generic UI — it drives naming, motion, texture, and layout. The signature **developing reveal** (opacity + blur-to-sharp + fading amber wash) is the centerpiece interaction: results emerge one at a time like wet prints, not pop in with a spinner.

A **lights on** toggle switches to a softer daylight editing room while keeping the same amber accent thread — framed as a literal light switch, not a generic sun/moon icon.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

No environment variables are required — the app uses mock API routes with placeholder media.

## Folder & Component Structure

```
app/
  api/develop/route.js   — POST mock generation with simulated latency
  api/line/route.js      — GET static clothesline history
  layout.js              — fonts (Fraunces + Inter), theme bootstrap script
  page.js                — main darkroom workspace (client)
  globals.css            — theme tokens, light/dark CSS variables

components/
  Header.js              — wordmark, safelight indicator, theme toggle
  ThemeToggle.js         — literal light-switch, persists to localStorage
  ThemeProvider.js       — theme context + system preference fallback
  NegativeInput.js       — prompt textarea in film-holder styling
  ModeToggle.js          — Photo / Motion segmented control
  DevelopButton.js       — primary CTA with ripple animation
  ControlDial.js         — knob-styled select (count, ratio, model)
  CollapsibleTray.js     — accordion for advanced style presets
  TheLine.js             — clothesline history strip container
  ClothespinThumbnail.js — single tilted thumbnail on the line
  ExposuresGrid.js       — responsive results grid
  ExposureCard.js        — photo-border card + caption (memoized)
  DevelopingOverlay.js   — undeveloped film + reveal animation layer
  NoteCard.js            — clipped index-card prompt detail
  EmptyTray.js           — inviting empty state
  Tag.js                 — model/type pill badge

lib/
  api.js                 — centralized fetch wrappers (develop, fetchLine)
  theme.js               — localStorage + system theme helpers
  utils.js               — deterministic rotation hash, caption helper

styles/                  — CSS Modules for effects Tailwind can't express
  grain.module.css       — tiled SVG film grain overlay
  vignette.module.css    — enclosed-room edge darkening
  developing-reveal.module.css — keyframe develop animation + reduced motion
  clothesline.module.css — curved SVG line + scroll track
  negative.module.css    — sprocket-hole decorative border
  develop-button.module.css — chemical ripple on click
  exposure-card.module.css  — Polaroid-style photo frame
  clothespin.module.css  — peg + tilted thumbnail
  note.module.css        — index card clip styling

tailwind.config.js       — warm darkroom palette as theme tokens
```

**Rationale:** Tailwind handles layout, spacing, and responsive grids. CSS Modules own the art-directed effects — grain texture, developing keyframes, clothesline curve, sprocket holes, and inner tray shadows — because these need pseudo-elements and multi-step animations that don't belong in utility classes.

## API Contract

### `POST /api/develop`

**Request body:**

```json
{
  "prompt": "misty pier at dawn",
  "type": "image",
  "count": 2,
  "aspectRatio": "16:9",
  "model": "safelight-v1"
}
```

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `prompt` | string | yes | Rejected with 400 if empty |
| `type` | `"image"` \| `"video"` | no | Default `"image"` |
| `count` | number | no | 1–4, default 1 |
| `aspectRatio` | string | no | `1:1`, `4:3`, `3:4`, `16:9`, `9:16` |
| `model` | string | no | `safelight-v1`, `amber-process`, `darkroom-xl` |

**Success response (200):**

```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "type": "image",
      "url": "https://picsum.photos/seed/.../512/512",
      "thumbnailUrl": "https://picsum.photos/seed/.../512/512",
      "prompt": "misty pier at dawn",
      "model": "safelight-v1",
      "aspectRatio": "16:9",
      "createdAt": "2026-06-25T12:00:00.000Z"
    }
  ]
}
```

**Error responses:**

```json
{ "success": false, "error": "Prompt is required — load some film first." }
```

Status codes: `400` (validation), `500` (internal).

Simulated latency: 1.5–3 seconds per request.

### `GET /api/line`

**Success response (200):**

```json
{
  "success": true,
  "data": [
    {
      "id": "line-001-misty-pier",
      "type": "image",
      "prompt": "misty pier at dawn, amber fog",
      "thumbnailUrl": "https://picsum.photos/seed/darkroom-line-001/200/200",
      "rotation": -2
    }
  ]
}
```

`rotation` is deterministic per `id` (between -4° and 4°) so clothesline tilt stays consistent across reloads.

## Design Decisions

### Palette

Warm charcoal-brown (`#1A1410`–`#211A14`) grounds the UI in a physical darkroom. Safelight amber-red (`#C8553D` / `#B8472E`) is the primary action color — historically, darkrooms use red safelights so photographers can work without exposing paper. Muted gold (`#D9A35C`) handles highlights and borders. Text is warm off-white (`#F0E8DD`), never pure white, to avoid harsh contrast against the brown base.

### CSS Modules + Tailwind

Tailwind excels at responsive layout (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`) and consistent spacing. The developing reveal needs chained keyframes (opacity, `filter: blur()`, amber overlay fade) and `prefers-reduced-motion` fallbacks — that's CSS Module territory. Same for the SVG grain tile, vignette pseudo-layer, and sprocket-hole decorative border.

### Dark / Light modes

Both modes share the amber accent as the connecting thread. Dark mode is the default experience (the darkroom only works dark). Light mode is a desaturated "daylight editing room" (`#F5EDE3` background, charcoal text). User preference is stored in `localStorage`; system `prefers-color-scheme` is the fallback when no override exists.

### Accessibility

- Developing animation respects `prefers-reduced-motion` (opacity fade only)
- Clothesline rotation disabled under reduced motion
- Warm amber focus rings instead of default blue
- Icon-only controls have `aria-label`s
- Body text contrast: `#F0E8DD` on `#1A1410` ≈ 11.5:1 (WCAG AAA)

## Known Limitations

- **No real AI generation** — `/api/develop` returns seeded [picsum.photos](https://picsum.photos) placeholders after artificial delay
- **Video is a static placeholder** — returns a public sample MP4 + thumbnail; real video generation is out of scope
- **No persistence or auth** — history on The Line is static seed data plus in-session additions; nothing is saved to a database
- **Style presets are UI-only** — selecting a preset does not affect the mock API response

## Tech Stack

- Next.js (App Router) + JavaScript
- Tailwind CSS v4 + CSS Modules
- `next/image` for all raster images
