---
name: Solis
colors:
  # Base Palette (sampled from the day photos: night, sun, noon sky)
  surface: "#ffffff"
  surface-dim: "#e6eff9"
  surface-bright: "#ffffff"
  surface-container-lowest: "#ffffff"
  surface-container-low: "#e9f1fa"
  surface-container: "#dbe8f5"
  surface-container-high: "#c8cdd2"
  surface-container-highest: "#8b9198"
  on-surface: "#07143a"
  on-surface-variant: "#43507a"
  outline: "#93a5c4"
  outline-variant: "#d3e0ef"
  surface-tint: "#07143a"

  # Semantic Tokens (graphite + light grey accent, replace per template)
  primary: "#07143a"
  accent: "#ffc72c"
  on-primary: "#f2f7fd"
  primary-container: "#ffe9a6"
  on-primary-container: "#07143a"
  secondary: "#030b26"
  on-secondary: "#f2f7fd"
  secondary-container: "#dcebfa"
  on-secondary-container: "#07143a"
  tertiary: "#ffc72c"
  on-tertiary: "#07143a"
  tertiary-container: "#cfe4f8"
  on-tertiary-container: "#07143a"
  error: "#ef4444"
  on-error: "#ffffff"
  error-container: "#fee2e2"
  on-error-container: "#7f1d1d"
  success: "#15803d"
  on-success: "#ffffff"
  success-container: "#dcfce7"
  on-success-container: "#14532d"
  warning: "#b45309"
  on-warning: "#ffffff"
  warning-container: "#fef3c7"
  on-warning-container: "#78350f"
  info: "#07143a"
  on-info: "#ffffff"
  info-container: "#dcebfa"
  on-info-container: "#07143a"
  background: "#f2f7fd"
  on-background: "#07143a"
  
  # Brand Compatibility Tokens (neutral placeholders, replace per template)
  brand-primary: "#ffc72c"
  brand-accent: "#d9481f"
  brand-dark: "#07143a"
  brand-light: "#f2f7fd"
  brand-cream: "#f2f7fd"

typography:
  display:
    fontFamily: 'Golos Text Variable, sans-serif'
    fontSize: 48px
    fontWeight: "400"
    lineHeight: 1.1
    letterSpacing: -0.02em
  headline:
    fontFamily: 'Golos Text Variable, sans-serif'
    fontSize: 32px
    fontWeight: "400"
    lineHeight: 1.2
  title:
    fontFamily: 'Golos Text Variable, sans-serif'
    fontSize: 20px
    fontWeight: "600"
    lineHeight: 1.4
  body:
    fontFamily: 'Golos Text Variable, sans-serif'
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 1.5
  label:
    fontFamily: 'Golos Text Variable, sans-serif'
    fontSize: 14px
    fontWeight: "600"
    lineHeight: 1

rounded:
  sm: 0.375rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1.25rem
  xl: 2rem
  full: 9999px

spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  container-px: "clamp(1.25rem, 0.5rem + 4.5vw, 6rem)"
  frame-px: "clamp(0.5rem, 0.25rem + 0.8vw, 1rem)"
  container-max: "110rem"
  frame-max: "90rem"
  section-py: "5rem"

elevation:
  soft: "0 1px 2px rgb(21 24 28 / 0.05), 0 8px 24px -14px rgb(21 24 28 / 0.22)"
  strong: "0 2px 4px rgb(21 24 28 / 0.06), 0 24px 48px -20px rgb(21 24 28 / 0.3)"

ui:
  text-on-light: "#15181c"
  text-on-light-subtle: "rgba(21, 24, 28, 0.72)"
  type-lead-tracking: "normal"
  type-lead-leading: "1.6"
  type-body-leading: "1.6"
  type-heading-tracking: "-0.02em"
  button-radius: "9999px"
  button-hover-effect: "lift"
  bg-base: "var(--color-surface-container-low)"
  bg-page: "var(--color-brand-light)"
  bg-surface: "var(--color-surface)"
  bg-accent: "var(--color-brand-primary)"

fonts:
  sans: 'Golos Text Variable, sans-serif'
  heading: 'Familjen Grotesk Variable, sans-serif'

animations:
  scroll: "scroll 30s linear infinite"
---

# Solis Design System

One house seen through one day. Night blue text and panels, sun yellow for actions, sky colours taken from the photos. Photos run edge to edge and the interface stays in flat blocks around them.

## 🚫 Banned UI Patterns
- **Pulsing Accent Dots**: Never use `animate-pulse` on small decorative dots or notification markers. They are considered distracting and unprofessional.
