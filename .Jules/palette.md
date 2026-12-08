# Palette's Journal - Critical Learnings

## 2025-05-18 - Tab Control Semantics vs Standard Buttons

**Learning:** Adding `role="tab"` to button groups creates an explicit WAI-ARIA tab pattern contract expecting roving `tabindex`, arrow key handling (Left/Right/Up/Down), and `aria-controls`/`aria-labelledby` panel associations. When these keyboard interactions are not implemented, screen readers announce composite tab semantics that conflict with standard click/Tab-key behavior.
**Action:** Unless full keyboard roving focus and tabpanel relationships are implemented, maintain standard `<button>` semantics for tab-styled toggle groups.

## 2026-11-21 - [DESIGN] Semantic Token Consolidation & WCAG AA Contrast Floor

**Pillar:** palette (design)
**Learning:** Inline `<style>` blocks and later feature sections in `public/index.html` and `public/styles/app.css` drifted from `public/styles/tokens.css`, hardcoding `#72727d` and raw status hexes (`#34d399`, `#fbbf24`, `#fb7185`, `#b794f6`). Both `#72727d` (~3.7:1) and the original `--text-faint` (`#707a78`, ~4.0:1) fell below WCAG 2.2 AA 4.5:1 text contrast on dark charcoal surfaces, and translucent panel styles lacked `@media (forced-colors: active)` system-color fallbacks.
**Action:** Anchor all UI status, metadata, and surface styles to semantic tokens in `tokens.css` with `--text-faint` >= `#8d9996` (4.5:1+ on `--charcoal-800`/`--charcoal-900`), and pair dark-theme tokens with `@media (prefers-contrast: more)` and `@media (forced-colors: active)` fallbacks.

## 2026-12-09 - [UI] Design Reference Tablist Ergonomics & Coarse-Pointer Hitboxes

**Pillar:** palette (ui)
**Learning:** The Taste Engine's `design-reference-tabs` (`Local references` / `Community`) declared `role="tablist"` and `role="tab"` with `aria-selected`, yet omitted `aria-controls`, roving `tabindex`, keyboard arrow/Home/End handling, and `role="tabpanel"` / `aria-labelledby` containers (including the action `.button-row` outside the panel). Additionally, compact pipeline/toast controls (`.pipeline-tab`, `.pipeline-summary .summary-link`, `.menu-item`, `.toast-close`) lacked `@media (pointer: coarse)` 44px hitboxes and Forced Colors active indicators, and the toast close button violated WCAG 2.5.3 Label in Name (`aria-label="Dismiss notification"` vs visible `Close`).
**Action:** Completed the WAI-ARIA `tablist`/`tab`/`tabpanel` pattern on `design-reference-tabs` via `handleSystemTabKeydown` in `public/scripts/app.js` and `#system-panel-local` / `#system-panel-community` panels in `public/index.html`, updated the toast dismiss button to `aria-label="Close notification"`, enforced WCAG 2.2 AA `>= 24px` desktop and `>= 44px` (`@media (pointer: coarse)`) touch targets plus `@media (forced-colors: active)` `Highlight` state indicators in `public/styles/app.css`, and added assertions in `tests/frontend-static-smoke.js`.
