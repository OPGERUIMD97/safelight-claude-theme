// Claude Theme — warm dark theme for Safelight
// Palette:
//   Crail   #C15F3C  — warm rust-orange (accent)
//   Pampas  #F4F3EE  — off-white (primary text)
//   Cloudy  #B1ADA1  — light grey (muted text)
//   Stone   #1C1917  — darkest background
//
// Built for Safelight 3.x theming tokens
// (docs/dev/api/components.md → Theming tokens).

export function activate(api) {
  api.registerTheme({
    id: "claude-theme.dark",
    name: "Claude Theme",
    colorScheme: "dark",
    vars: {
      // Surfaces (0 = deepest, 4 = hover/highlight)
      "--color-surface-0":      "#1C1917",
      "--color-surface-1":      "#292524",
      "--color-surface-2":      "#3C3836",
      "--color-surface-3":      "#504A47",
      "--color-surface-4":      "#615A56",

      // Borders
      "--color-border":         "#57534E",
      "--color-border-subtle":  "#3C3836",

      // Text
      "--color-text-primary":   "#F4F3EE",
      "--color-text-secondary": "#B1ADA1",
      "--color-text-muted":     "#78716C",

      // Accent — Crail
      "--color-accent":         "#C15F3C",
      "--color-accent-hover":   "#D4744F",

      // Slider
      "--color-slider-fill":    "#C15F3C",

      // Text / icons on accent and slider-fill fills (Safelight 3.x)
      "--color-on-accent":      "#FFFFFF",

      // Dialogue, notice and menu colours. Safelight 3.2.9 reads these.
      // Older builds ignore them. Selected rows stay on the preference:
      // accent at 20%, or surface 3 when Neutral is chosen.
      "--color-danger": "#C1453C",
      "--color-warning": "#D9A05B",
      "--color-scrim": "rgb(28 25 23 / 0.72)",
      "--shadow-menu": "0 20px 25px -5px rgb(0 0 0 / 0.55), 0 8px 10px -6px rgb(0 0 0 / 0.45)",
      "--shadow-overlay": "0 10px 15px -3px rgb(0 0 0 / 0.4), 0 4px 6px -4px rgb(0 0 0 / 0.35)",
      "--sl-row-selected": "color-mix(in oklab, var(--color-accent) 20%, transparent)",

      // Rating (Library — star rating)
      "--color-rating":         "#D9A05B",

      // Flags (Library — Pick / Reject)
      "--color-flag-pick":      "#7A9B76",
      "--color-flag-reject":    "#C1453C",

      // Catalog labels
      "--color-label-red":      "#C1453C",
      "--color-label-yellow":   "#D9A05B",
      "--color-label-green":    "#7A9B76",
      "--color-label-blue":     "#6B8CAE",
      "--color-label-purple":   "#9B7AA3",

      // Interface font: leave unset so Preferences ▸ Interface font
      // (Afacad / JetBrains Mono) keeps working. In Safelight 3.x,
      // --font-mono is the UI font, not monospace.
      //
      // Monospace for code / EXIF / metadata panels:
      "--font-code": "'SF Mono', 'Cascadia Code', 'Fira Code', Consolas, ui-monospace, monospace",
    },
  });

  api.registerStylesheet?.({
    id: "claude-theme.row-selected",
    css: "html.sl-row-selected-neutral { --sl-row-selected: var(--color-surface-3) !important; }",
  });
}

export function deactivate() {}
