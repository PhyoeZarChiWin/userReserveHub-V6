---
name: ReserveHub - High-End Hospitality
colors:
  primary: '#7A1F2B'
  primary-hover: '#8F2433'
  primary-dark: '#5C141E'
  deep-surface: '#1A0D10'
  accent: '#C59B6D'
  accent-light: '#F4E8D8'
  background: '#FAF8F5'
  surface-soft: '#F4EFEA'
  ink: '#1A1514'
  text-muted: '#665C57'
  success: '#059669'
  warning: '#D97706'
typography:
  display:
    fontFamily: Manrope
    fontSize: 'clamp(28px, 4vw, 42px)'
    fontWeight: '800'
    lineHeight: '1.15'
  heading:
    fontFamily: Manrope
    fontSize: '26px-32px'
    fontWeight: '700'
  body:
    fontFamily: Inter
    fontSize: '14.5px'
    fontWeight: '400'
  label:
    fontFamily: Inter
    fontSize: '11px-13px'
    fontWeight: '600-800'
rounded:
  sm: '8px'
  md: '12px'
  lg: '16px'
  xl: '20px'
  2xl: '24px'
  full: '9999px'
spacing:
  base: '4px'
  xs: '8px'
  sm: '12px'
  md: '16px'
  lg: '24px'
  xl: '32px'
---

# ReserveHub Design System

## Brand and Style

ReserveHub is a polished, high-end hospitality interface. It uses a burgundy and gold brand palette over warm cream surfaces, with dark glass hero treatments and compact, information-dense booking components.

## Typography

Headings use Manrope. Body text and controls use Inter. The type scale is tokenized in `css/variables.css`, with compact labels and larger display headings for the home hero.

## Components

- Cards and panels use the existing `--r-*` radius tokens and the existing subtle shadow tokens.
- The U01 hero uses the `.hero-top-grid`, `.hero-perk`, `.hero-hub-card`, and `.hero-searchbar` patterns from `css/screens.css`; restaurant discovery belongs in the lower homepage sections and U02 search.
- Buttons, chips, icons, loading, and navigation reuse the existing classes and inline SVG icon system.
- Responsive changes are scoped to the owning component and must preserve the existing 375px, 768px, and 1440px layouts.
