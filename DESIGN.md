# Design Brief

## Tone & Purpose
Professional B2B showcase for elevator services across Madhya Pradesh. Conveys stability, technical expertise, and regional trust through industrial-refined aesthetics. Zero decoration — precision-engineered clarity.

## Color Palette

| Name       | OKLCH L C H     | Purpose                              |
| ---------- | --------------- | ------------------------------------ |
| Primary    | 0.35 0.08 242   | Deep slate blue; headers, navigation |
| Accent     | 0.68 0.15 65    | Warm gold; CTAs, highlights          |
| Secondary  | 0.5 0.05 240    | Muted blue; subtle backgrounds       |
| Muted      | 0.92 0.01 220   | Light gray; secondary backgrounds    |
| Background | 0.97 0.01 220   | Off-white; page background           |
| Card       | 1.0 0 0         | Pure white; content cards            |
| Foreground | 0.2 0.02 240    | Near-black; body text                |

## Typography
**Display:** Fraunces (serif) — heritage, sophistication, headlines & branding  
**Body:** DMSans (sans-serif) — modern, professional, excellent readability  
**Mono:** JetBrains Mono — technical data, city names, contact info  

## Structural Zones

| Zone       | Background       | Border       | Elevation           | Usage                              |
| ---------- | ---------------- | ------------ | ------------------- | ---------------------------------- |
| Header     | primary (dark)   | primary/90   | shadow-elevated     | Logo, nav, sticky                  |
| Hero       | muted (light)    | none         | none                | Headline, CTA, gradient overlay    |
| Card       | card (white)     | border       | shadow-card         | Value props, city grid, contact    |
| Section    | background       | none         | none                | Content wrapper                    |
| Footer     | primary (dark)   | primary/80   | shadow-elevated     | Links, copyright                   |

## Shape & Elevation
Minimal radius: 4px default, 8px on large cards. No rounded corners on buttons — precision edges. Cards use shadow-card for subtle depth; hero/header use shadow-elevated for prominence.

## Spacing & Rhythm
Dense but breathing: 2rem section gap, 1.5rem card gap. Headings 3xl–4xl; body 1rem; captions 0.875rem. Grid: 12 col responsive (1 col mobile, 2 sm, 3 md, 4 lg).

## Component Patterns
**Buttons:** btn-primary (gold bg, dark text, 4px radius) for primary actions; btn-secondary (white bg, border, dark text) for secondary. Hover states via opacity.  
**Cards:** 1rem padding, white background, shadow-card border. City cards stack 2 col mobile → 4 col desktop.  
**Navigation:** Sticky header with flex layout, logo left, nav center, CTA right.

## Motion
transition-smooth (0.3s cubic-bezier) on all interactive elements. No animations on page load — static professional presence. Hover states only.

## Differentiation
Regional coverage emphasized via structured city grid (20+ cities). Header/footer unified in dark primary, signaling infrastructure reliability. Gold accents on CTAs draw attention without distraction. Serif display font distinguishes from generic tech sites.
