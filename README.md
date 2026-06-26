# Lumora — AI Image & Video Generator

Lumora is a production-quality AI Image and Video Generator web application. It features a merged-design concept inspired by the UI patterns of industry-leading generation tools, providing a cohesive, minimalist, and responsive user experience.

---

## Merged-Design Rationale

Lumora integrates distinct design elements from leading AI interfaces into a single harmonious canvas:
1. **Left Icon-Rail (Krea)**: A fixed vertical toolbar for workspace switches (Generate, Brush, Enhance, Video, Library). This preserves horizontal workspace and provides clean mode transitions.
2. **Top Model Bar (Higgsfield)**: Keeps model selection and credits remaining visible and centralized.
3. **Right Settings Panel (OpenArt)**: Collapsible sidebar structure housing parameters (Format, Styles, Seeds, Steps) in collapsible sections.
4. **Large Centered Canvas (Magnific)**: Gives center stage to the active artwork, with subtle styling shadows and hover actions.

---

## Project Structure

```bash
/app
  ├── api/                # Mock APIs (Develop, Assist, Drying Line)
  ├── globals.css         # Custom tokens, global easing transitions, custom scrollbars
  └── layout.js           # Document structure, metadata, Inter font loader
  └── page.js             # Master state orchestrator (drawing canvas, comparison slider, history)
/components
  ├── theme/
  │     ├── ThemeProvider.jsx   # Next.js App Router context theme switcher
  │     └── ThemeToggle.jsx     # Animated Sun/Moon theme toggle button
  ├── layout/
  │     ├── IconRail.jsx        # Left navigation side rail & mobile/tablet alternatives
  │     ├── TopBar.jsx          # Header with model dropdown and credits
  │     ├── SettingsPanel.jsx   # Right 340px parameter panel (collapsible)
  │     └── PromptBar.jsx       # Bottom sticky auto-growing textarea and CTAs
  ├── canvas/
  │     ├── EmptyState.jsx      # Minimal SVG prompt instruction helper
  │     ├── ResultViewer.jsx    # Centered generation viewer and batch thumbnails
  │     ├── ImageActions.jsx    # Download, upscale, variation, and delete overlays
  │     └── LoadingShimmer.jsx  # Pulsing skeleton corresponding to selected aspect ratio
  ├── settings/
  │     ├── AspectRatioSelector.jsx # Ratio buttons with responsive format icons
  │     ├── StylePresetRow.jsx      # Horizontal scrollable visual style chips
  │     └── AdvancedSettings.jsx    # Random seed, steps, and guidance sliders
  └── ui/
        ├── Button.jsx          # Reusable action triggers (scale animations)
        ├── Chip.jsx            # Selection tokens (default, selectable, active)
        ├── Dropdown.jsx        # Pill-shaped custom selector dropdown
        ├── Slider.jsx          # Range selector with dynamic track fills
        ├── Toggle.jsx          # Boolean switch indicator
        ├── Tooltip.jsx         # Accessibility descriptive tooltips
        └── Avatar.jsx          # User dropdown panel profile button
/lib
  ├── api.js              # Fetch wrappers for endpoints
  ├── theme.js            # Sync helpers for localStorage class theme switches
  └── utils.js            # Format and math helpers
/styles
  └── shimmer.module.css  # CSS Module animation for generation shimmer
```

---

## Design Decisions & Color Mapping

Lumora implements a tailored 5-step cream-to-forest-green ramp (`--ramp-50` to `--ramp-900`) representing a vintage darkroom reimagined for high-tech generation:
- **Light Mode (`:root`)**: Warm cream background (`#FAF8EC` and `#F4F1D7`) with deep forest green text (`#33432A`). This prevents stark whites and offers a soft print-making feeling.
- **Dark Mode (`.dark`)**: Deep forest-black background (`#1A2117` and `#212B1C`) with tan (`#C7B292`) and sage (`#9BB585`) text elements. Sage is mapped to the accent color, offering high contrast and legibility without introducing unrelated colors.
- **Theme Easing**: A global `200ms ease-in-out` transition is applied to `background-color`, `color`, and `border-color` to provide fluid theme switches. Non-layout changes avoid any layout reflow jank.

---

## How to Run

### Install Dependencies
```bash
npm install
```

### Run Local Development Server
```bash
npm run dev
```

### Build Production Bundle
```bash
npm run build
```

---

## How to Extend

### 1. Adding a new tool to the Icon Rail
1. Open [IconRail.jsx](file:///c:/Users/Administrator/OneDrive/Desktop/BonusTask/components/layout/IconRail.jsx).
2. Add your new tool to the `tools` array inside the component:
   ```javascript
   { id: "new-tool", label: "Custom Tool", icon: Wrench, tooltip: "Open Wrench Tools" }
   ```
3. Open [page.js](file:///c:/Users/Administrator/OneDrive/Desktop/BonusTask/app/page.js) and add a handler for `"new-tool"` inside the canvas renderer block in the layout:
   ```javascript
   {activeTool === "new-tool" && <YourNewToolComponent />}
   ```

### 2. Adding a new Aspect Ratio Option
1. Open [AspectRatioSelector.jsx](file:///c:/Users/Administrator/OneDrive/Desktop/BonusTask/components/settings/AspectRatioSelector.jsx).
2. Insert your ratio option into the `RATIOS` array:
   ```javascript
   { value: "21:9", label: "21:9 UltraWide", icon: Monitor }
   ```
3. Update the quick cycle aspect ratio list in [page.js](file:///c:/Users/Administrator/OneDrive/Desktop/BonusTask/app/page.js#L182-186) to include the new ratio.
