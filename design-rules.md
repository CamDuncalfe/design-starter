# Design Rules & Standards for AI Coding Tools

> A comprehensive, opinionated ruleset for producing high-quality web design. Optimized for AI coding tools (Claude, Cursor, v0, Bolt, Lovable, etc.) but applicable to any developer building for the web.
>
> **Philosophy:** Every rule is specific, actionable, and includes concrete values. No vague advice. Follow these rules and the output will look like it was designed by a professional.

---

## Table of Contents

1. [Typography](#1-typography)
2. [Spacing & Layout](#2-spacing--layout)
3. [Color](#3-color)
4. [Visual Hierarchy](#4-visual-hierarchy)
5. [Components](#5-components)
6. [Responsive Design](#6-responsive-design)
7. [Accessibility](#7-accessibility)
8. [Common AI Design Mistakes to Avoid](#8-common-ai-design-mistakes-to-avoid)

---

## 1. Typography

Typography is the single most impactful design decision you'll make. Get this right and everything else becomes easier.

### 1.1 Type Scale

Use a **modular scale** based on a ratio, not arbitrary font sizes. This creates mathematical harmony between heading and body sizes.

**Recommended ratios:**
| Ratio | Name | Best For |
|-------|------|----------|
| 1.200 | Minor Third | Compact UI, dashboards, apps |
| 1.250 | Major Third | General purpose, most websites |
| 1.333 | Perfect Fourth | Content-heavy sites, blogs |
| 1.414 | Augmented Fourth | Marketing sites with drama |
| 1.500 | Perfect Fifth | Bold, editorial layouts |

**Default scale (1.250 ratio, 16px base):**

```
--text-xs:    0.75rem   /* 12px - captions, fine print */
--text-sm:    0.875rem  /* 14px - secondary text, labels */
--text-base:  1rem      /* 16px - body text */
--text-lg:    1.125rem  /* 18px - lead text, large body */
--text-xl:    1.25rem   /* 20px - h6 or subheadings */
--text-2xl:   1.563rem  /* 25px - h5 */
--text-3xl:   1.953rem  /* 31.25px - h4 */
--text-4xl:   2.441rem  /* 39px - h3 */
--text-5xl:   3.052rem  /* 48.8px - h2 */
--text-6xl:   3.815rem  /* 61px - h1 */
--text-7xl:   4.768rem  /* 76.3px - display */
```

**Rule:** Never use arbitrary font sizes. Every size in your project should come from your scale.

*Sources: Type-Scale.com, Utopia.fyi, Material Design 3 type scale*

### 1.2 Font Selection Rules

**Sans-serif (use as default for web UI):**
- Best for: UI, dashboards, apps, marketing sites, most web contexts
- Characteristics to look for: large x-height, open apertures, multiple weights (at minimum: 400, 500, 600, 700)

**Serif (use deliberately for editorial/luxury feel):**
- Best for: long-form reading, editorial content, luxury/premium brands, headings paired with sans body
- Avoid for: small text in UI, buttons, labels, navigation

**Monospace:**
- ONLY for code blocks, terminal output, and tabular data
- Never for body text, headings, or UI elements

**Top recommended Google Fonts** (free, high-quality, multiple weights):

*Sans-serif:*
- **Inter** -- the best all-around UI font. Designed specifically for screens. Use this as your default.
- **DM Sans** -- geometric, modern, slightly more personality than Inter
- **Plus Jakarta Sans** -- contemporary, warm geometric
- **Source Sans 3** -- Adobe's workhorse, extremely legible
- **Work Sans** -- friendly, slightly quirky geometric
- **Outfit** -- clean geometric with character
- **Manrope** -- modern geometric with nice curves

*Serif:*
- **Fraunces** -- variable optical size, great for display
- **Lora** -- excellent for body text
- **Source Serif 4** -- pairs perfectly with Source Sans
- **Playfair Display** -- high contrast, editorial feel (headings only)
- **DM Serif Display** -- elegant, great for hero headings

*Monospace:*
- **JetBrains Mono** -- designed for code, excellent legibility
- **Fira Code** -- with ligatures
- **Source Code Pro** -- clean and neutral

**Rule:** Limit your project to **2 fonts maximum**. One for headings, one for body. Using a single font family with different weights is perfectly fine and often preferable.

**Rule:** Never use: Comic Sans, Papyrus, Impact, default Times New Roman, or default Arial. If you need a system font stack, use:

```css
font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
```

*Sources: Typewolf Top Google Fonts 2026, Butterick's Practical Typography, Google Fonts*

### 1.3 Font Pairing Rules

**The contrast principle:** Paired fonts should be noticeably different but share similar proportions (x-height, width).

**Safe pairing strategies:**
1. **Serif heading + Sans body** (classic, always works): Playfair Display + Source Sans 3, Fraunces + Inter, Lora + DM Sans
2. **Geometric heading + Humanist body**: Outfit + Source Sans 3, DM Sans + Inter
3. **Same family, different weights**: Inter 700 headings + Inter 400 body (simplest, hardest to mess up)
4. **Variable font with optical sizes**: Fraunces at display optical size for headings, text optical size for body

**Never pair:**
- Two sans-serifs that look almost the same (Inter + Roboto)
- Two decorative/display fonts
- Fonts with clashing x-heights
- More than 2 custom font families on one page

**Rule:** When in doubt, use **one font family** with weight variation. It always looks clean.

*Sources: Typewolf pairing guides, Google Fonts Knowledge, Butterick's Practical Typography*

### 1.4 Line Height Rules

Line height (leading) varies by context. Never use a single line-height value for everything.

```css
/* Headings: tight */
h1, h2, h3 { line-height: 1.1 - 1.2; }

/* Subheadings */
h4, h5, h6 { line-height: 1.2 - 1.3; }

/* Body text: comfortable */
p, li, td { line-height: 1.5 - 1.7; }

/* UI elements: compact */
button, label, nav a { line-height: 1.25 - 1.4; }

/* Small/caption text: slightly more open */
small, .caption { line-height: 1.4 - 1.6; }
```

**Key rules:**
- Butterick's rule: **120-145% of font size** for body text (1.2 to 1.45)
- WCAG recommends: **at least 1.5x** font size for body text for accessibility
- Larger text needs less line height (proportionally)
- Wider columns need more line height
- Use **unitless values** (`line-height: 1.5` not `line-height: 24px`) so it scales with font size

**Rule:** Body text line-height should be `1.5` to `1.65`. Headings should be `1.1` to `1.2`. These are non-negotiable for readability.

*Sources: Butterick's Practical Typography, WCAG 2.2 SC 1.4.12, GOV.UK Design System*

### 1.5 Line Length / Measure

**The most overlooked typography rule.** Long lines are exhausting to read.

```css
/* Ideal measure for body text */
p, article, .prose {
  max-width: 65ch; /* ~65 characters per line */
}
```

**Ranges by context:**
| Context | Characters | CSS |
|---------|-----------|-----|
| Ideal body text | 45-75ch | `max-width: 65ch` |
| Comfortable reading | 55-70ch | `max-width: 65ch` |
| Narrow columns | 30-40ch | `max-width: 40ch` |
| Wide displays | Never exceed 90ch | `max-width: 85ch` |

**Rule:** Body text should NEVER exceed 75 characters per line. The `ch` unit is your friend. Use `max-width: 65ch` on text containers as a default.

**Rule:** If text goes full-width on large screens, your design is broken.

*Sources: Butterick's Practical Typography (45-90 chars), Robert Bringhurst's Elements of Typographic Style (45-75 chars)*

### 1.6 Letter Spacing / Tracking

```css
/* All caps / small caps: ALWAYS add tracking */
.uppercase, .small-caps {
  letter-spacing: 0.05em - 0.1em; /* 5-10% */
  text-transform: uppercase;
}

/* Large display headings: slightly tighten */
.display-heading {
  letter-spacing: -0.02em - -0.03em;
}

/* Body text: leave at default (0) */
p { letter-spacing: normal; }

/* Small text (12px and below): slightly open */
.caption { letter-spacing: 0.01em; }
```

**Rule:** NEVER use uppercase text without adding letter-spacing. It looks cramped and unprofessional. Add `letter-spacing: 0.05em` minimum.

**Rule:** Large headings (40px+) benefit from slight negative tracking (`-0.02em`). Body text should use default tracking.

*Sources: Butterick's Practical Typography, Material Design 3 typography guidelines*

### 1.7 Responsive Typography (Fluid Type with clamp())

Use CSS `clamp()` for smooth scaling between viewport sizes. No jarring jumps at breakpoints.

**Formula:**
```css
font-size: clamp([min]rem, [preferred]vw + [adjustment]rem, [max]rem);
```

**Recommended fluid scale (using Utopia.fyi methodology):**
```css
:root {
  /* Base: 18px at 360px viewport → 20px at 1240px viewport, scale 1.2 → 1.25 */
  --step--2: clamp(0.7813rem, 0.7736rem + 0.0341vw, 0.8rem);
  --step--1: clamp(0.9375rem, 0.9119rem + 0.1136vw, 1rem);
  --step-0:  clamp(1.125rem, 1.0739rem + 0.2273vw, 1.25rem);   /* Body */
  --step-1:  clamp(1.35rem, 1.2631rem + 0.3864vw, 1.5625rem);
  --step-2:  clamp(1.62rem, 1.4837rem + 0.6057vw, 1.9531rem);
  --step-3:  clamp(1.944rem, 1.7405rem + 0.9044vw, 2.4414rem);
  --step-4:  clamp(2.3328rem, 2.0387rem + 1.3072vw, 3.0518rem);
  --step-5:  clamp(2.7994rem, 2.384rem + 1.8461vw, 3.8147rem);
}
```

**Quick reference for common elements:**
```css
h1 { font-size: clamp(2.25rem, 1.8rem + 2vw, 3.75rem); }   /* 36px → 60px */
h2 { font-size: clamp(1.875rem, 1.5rem + 1.5vw, 3rem); }    /* 30px → 48px */
h3 { font-size: clamp(1.5rem, 1.3rem + 1vw, 2.25rem); }     /* 24px → 36px */
h4 { font-size: clamp(1.25rem, 1.15rem + 0.5vw, 1.75rem); } /* 20px → 28px */
body { font-size: clamp(1rem, 0.95rem + 0.25vw, 1.25rem); }  /* 16px → 20px */
```

**Rules:**
- Always use `rem` for min and max values (respects user font size preferences)
- Always include a `rem` component in the preferred value (e.g., `4vw + 1rem`) for accessibility
- Use Utopia.fyi calculator to generate precise scales
- Body text minimum should never go below `1rem` (16px)

*Sources: Smashing Magazine "Modern Fluid Typography Using CSS Clamp" by Adrian Bece, Utopia.fyi*

### 1.8 Typographic Hierarchy

Every page needs a clear visual hierarchy. Establish it with these tools (in order of impact):

1. **Size** -- the primary differentiator
2. **Weight** -- bold (600-700) for emphasis, regular (400) for body
3. **Color** -- dark for primary, gray for secondary, lighter gray for tertiary
4. **Spacing** -- more space above elements = more importance
5. **Case** -- uppercase for labels and categories (with tracking)

**The three-tier text color system:**
```css
--text-primary:   hsl(0 0% 9%);     /* Near-black, not pure #000 */
--text-secondary: hsl(0 0% 40%);    /* Medium gray for supporting text */
--text-tertiary:  hsl(0 0% 55%);    /* Light gray for captions, metadata */
```

**Rule:** Use exactly 2 font weights for most UI work: 400 (regular) and 600 or 700 (semi-bold/bold). Using font weights under 400 for small text hurts legibility.

**Rule:** Never use pure black (`#000000`) for body text on white backgrounds. Use `#111827` (gray-900), `#1a1a1a`, or similar near-black. The slight softness reduces eye strain.

*Sources: Refactoring UI by Adam Wathan & Steve Schoger, Butterick's Practical Typography*

### 1.9 Web Font Loading Best Practices

```html
<!-- Preconnect to font origins -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

<!-- Load only the weights you need -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

**Rules:**
- Use `font-display: swap` to prevent invisible text during loading
- Load only the weights you actually use (typically 400, 500, 600, 700 max)
- Self-host fonts when possible for best performance (use WOFF2 format)
- Inline critical `@font-face` declarations in `<head>` for fastest discovery
- Subset fonts if you only need Latin characters
- Never load more than 4 font files total (each weight/style = 1 file)

*Sources: web.dev "Best practices for fonts" by Katie Hempenius, Google Fonts optimization docs*

---

## 2. Spacing & Layout

Consistent spacing is what separates amateur designs from professional ones. Systems create rhythm.

### 2.1 Base Unit and Spacing Scale

Use a **4px base unit** with a predefined scale. Every spacing value in your project should come from this scale.

```css
:root {
  --space-0:   0;        /* 0px */
  --space-px:  1px;      /* 1px - hairline borders only */
  --space-0.5: 0.125rem; /* 2px */
  --space-1:   0.25rem;  /* 4px */
  --space-1.5: 0.375rem; /* 6px */
  --space-2:   0.5rem;   /* 8px */
  --space-2.5: 0.625rem; /* 10px */
  --space-3:   0.75rem;  /* 12px */
  --space-4:   1rem;     /* 16px */
  --space-5:   1.25rem;  /* 20px */
  --space-6:   1.5rem;   /* 24px */
  --space-8:   2rem;     /* 32px */
  --space-10:  2.5rem;   /* 40px */
  --space-12:  3rem;     /* 48px */
  --space-16:  4rem;     /* 64px */
  --space-20:  5rem;     /* 80px */
  --space-24:  6rem;     /* 96px */
  --space-32:  8rem;     /* 128px */
  --space-40:  10rem;    /* 160px */
}
```

**The critical spacing values you'll use 80% of the time:** 4, 8, 12, 16, 24, 32, 48, 64.

**Rule:** Never use arbitrary spacing values like 13px, 17px, or 23px. Always use values from your scale.

*Sources: Tailwind CSS spacing scale, Material Design 8dp grid, GOV.UK Design System spacing*

### 2.2 The 4pt/8pt Grid

All spacing and sizing should align to a **4px sub-grid** at minimum, with **8px** as the primary grid unit.

- **4px** -- use for small adjustments: icon padding, tight component gaps, fine-tuning
- **8px** -- the workhorse. Most component padding, gaps, and margins should be multiples of 8

**Why 8px:** 8 is divisible by 2 and 4, scales cleanly on all screen densities (1x, 1.5x, 2x, 3x), and is the standard adopted by Material Design, Apple HIG, and most professional design systems.

**Rule:** If a spacing value isn't a multiple of 4, you need a very good reason for it.

*Sources: Material Design 8dp grid, Figma auto layout best practices*

### 2.3 Margin and Padding Rules

**Component padding (internal spacing):**
```css
/* Small components: buttons, badges, tags */
padding: 8px 16px;    /* or 6px 12px for compact */

/* Medium components: cards, form inputs */
padding: 16px;        /* or 12px 16px */

/* Large components: sections, modals */
padding: 24px;        /* or 24px 32px */

/* Extra-large: page sections */
padding: 48px 0;      /* or 64px 0 */
```

**Margin rules:**
- Use `margin-bottom` for vertical rhythm, not `margin-top` (the "lobotomized owl" approach)
- Or better: use `gap` in flex/grid layouts and avoid margins entirely
- **Never use margin on both top and bottom of the same element** (leads to margin collapse surprises)

```css
/* Stack pattern -- space between siblings */
.stack > * + * {
  margin-top: var(--space-4); /* 16px default */
}

/* Better: use gap */
.stack {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}
```

*Sources: Every Layout (The Stack), Heydon Pickering & Andy Bell*

### 2.4 Section Spacing

Vertical spacing between page sections should be generous and consistent.

```css
/* Section spacing scale */
--section-sm:  clamp(2rem, 1.5rem + 2vw, 4rem);      /* 32px → 64px */
--section-md:  clamp(3rem, 2rem + 4vw, 6rem);         /* 48px → 96px */
--section-lg:  clamp(4rem, 3rem + 5vw, 8rem);         /* 64px → 128px */
--section-xl:  clamp(5rem, 3.5rem + 7vw, 10rem);      /* 80px → 160px */

section { padding-block: var(--section-md); }
```

**Rule:** Sections should have **at least 48px** vertical padding on mobile and **at least 80px** on desktop. Cramped sections look unprofessional.

**Rule:** The space between sections should be noticeably larger than the space between elements within a section (Law of Proximity -- Gestalt).

*Sources: GOV.UK Design System spacing, Laws of UX (Law of Proximity)*

### 2.5 Component Internal Spacing

**The relationship rule:** Related items need less space between them; unrelated items need more.

```css
/* Tight: related items within a component */
gap: 4px - 8px;    /* icon + label, avatar + name */

/* Normal: items in a list or group */
gap: 12px - 16px;  /* form fields, card contents */

/* Loose: distinct groups or sections */
gap: 24px - 32px;  /* form sections, content blocks */

/* Generous: major separations */
gap: 48px - 64px;  /* page sections */
```

**Rule:** The padding inside a card/container should be at least half the gap between cards. If cards are spaced 24px apart, each card should have at least 16px internal padding (though 24px looks better).

### 2.6 Responsive Spacing

Use fluid spacing with `clamp()`, mirroring the fluid typography approach:

```css
:root {
  /* Fluid spacing scale (Utopia-style) */
  --space-s:  clamp(0.75rem, 0.6rem + 0.5vw, 1rem);     /* 12px → 16px */
  --space-m:  clamp(1rem, 0.8rem + 1vw, 1.5rem);         /* 16px → 24px */
  --space-l:  clamp(1.5rem, 1.1rem + 2vw, 2.5rem);       /* 24px → 40px */
  --space-xl: clamp(2rem, 1.5rem + 3vw, 4rem);           /* 32px → 64px */
  --space-2xl: clamp(3rem, 2rem + 4vw, 6rem);            /* 48px → 96px */
}
```

**Rule:** Don't just use smaller spacing on mobile. Use **proportionally** smaller spacing. A 64px desktop gap should become 32-40px on mobile, not 64px.

### 2.7 Layout Patterns

**When to use what:**

| Pattern | Use For |
|---------|---------|
| `display: flow` (default) | Prose content, articles, simple stacked layouts |
| `display: flex` | Single-axis layouts: navbars, button groups, card rows, centering |
| `display: grid` | Two-dimensional layouts: page layouts, card grids, dashboards, form layouts |

**Key flex patterns:**
```css
/* Centering */
.center { display: flex; align-items: center; justify-content: center; }

/* Space between (navbar) */
.spread { display: flex; align-items: center; justify-content: space-between; }

/* Wrap with consistent gaps (tag cloud, button group) */
.cluster { display: flex; flex-wrap: wrap; gap: var(--space-2); }
```

**Key grid patterns:**
```css
/* Auto-fit responsive grid (no media queries!) */
.auto-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr));
  gap: var(--space-6);
}

/* Sidebar layout */
.with-sidebar {
  display: grid;
  grid-template-columns: minmax(200px, 300px) 1fr;
  gap: var(--space-8);
}

/* Holy grail */
.page {
  display: grid;
  grid-template-rows: auto 1fr auto;
  min-height: 100dvh;
}
```

**Rule:** Prefer CSS Grid's `auto-fit` / `auto-fill` with `minmax()` over media queries for responsive grids. It's more resilient and requires less code.

**Rule:** Use `gap` instead of margins for spacing between flex/grid children. It's cleaner, doesn't cause margin collapse issues, and is easier to reason about.

*Sources: Every Layout by Heydon Pickering & Andy Bell, web.dev Learn CSS by Andy Bell*

### 2.8 Container Widths and Max-Widths

```css
:root {
  --container-sm:   640px;   /* Narrow content, reading */
  --container-md:   768px;   /* Blog posts, documentation */
  --container-lg:   1024px;  /* Standard page content */
  --container-xl:   1200px;  /* Wide layouts */
  --container-2xl:  1400px;  /* Maximum width for any content */
}

.container {
  width: 100%;
  max-width: var(--container-xl);
  margin-inline: auto;
  padding-inline: clamp(1rem, 5vw, 3rem); /* Responsive horizontal padding */
}
```

**Rule:** No content should ever extend beyond **1400px** width. Most main content should cap at **1200px**. Prose/reading content should cap at **768px** or **65ch**.

**Rule:** Always add horizontal padding (`padding-inline`) to containers so content doesn't touch screen edges on mobile. Minimum: `1rem` (16px).

### 2.9 Breakpoints

Use as few breakpoints as possible. Modern CSS (grid, clamp, container queries) reduces the need.

```css
/* Standard breakpoints */
--bp-sm:   640px;   /* Large phones, landscape */
--bp-md:   768px;   /* Tablets */
--bp-lg:   1024px;  /* Small laptops */
--bp-xl:   1280px;  /* Desktops */
--bp-2xl:  1536px;  /* Large desktops */

/* Usage: mobile-first */
@media (min-width: 640px) { }
@media (min-width: 768px) { }
@media (min-width: 1024px) { }
@media (min-width: 1280px) { }
```

**Rule:** Always design **mobile-first**. Your base CSS should be the mobile layout. Media queries add complexity for larger screens.

**Rule:** You should need **3 breakpoints or fewer** for most layouts. If you're using 5+, your CSS is probably too rigid. Use intrinsic sizing (`min()`, `max()`, `clamp()`, `auto-fit`).

*Sources: Tailwind CSS breakpoints, Every Layout, GOV.UK Design System (640px tablet breakpoint)*

---

## 3. Color

### 3.1 Building a Color Palette

Every project needs these color categories:

```css
:root {
  /* Primary -- your brand color, used for CTAs, links, active states */
  --primary-50 through --primary-950  /* 11 shades */

  /* Neutral / Gray -- text, backgrounds, borders, dividers */
  --gray-50 through --gray-950        /* 11 shades -- most used palette */

  /* Semantic colors */
  --success:  green variant  /* Confirmations, positive states */
  --warning:  amber variant  /* Caution, pending states */
  --error:    red variant    /* Errors, destructive actions */
  --info:     blue variant   /* Informational messages */

  /* Secondary (optional) -- accent, differentiation */
  --secondary-50 through --secondary-950
}
```

**Minimum viable palette:**
- 1 primary color with 9-11 shades
- 1 neutral/gray with 9-11 shades
- 4 semantic colors (success, warning, error, info) with at least 3 shades each (light bg, default, dark text)

**Generating shades:** Use HSL and adjust lightness:
- 50: very light background (95% lightness)
- 100-200: light backgrounds and hover states
- 300-400: borders, decorative elements
- 500: the "base" color
- 600-700: text on light backgrounds, hover states for buttons
- 800-900: dark text, dark backgrounds
- 950: near-black variant

**Rule:** Your gray palette is the most important. You'll use more gray than any other color. Make sure your grays have a slight warm or cool tint (pure gray looks lifeless). Add a tiny bit of your primary hue to your grays.

```css
/* Cold gray (blue tint) */
--gray-50: hsl(220 20% 97%);
--gray-100: hsl(220 17% 93%);
--gray-200: hsl(220 13% 87%);
--gray-500: hsl(220 9% 46%);
--gray-900: hsl(220 20% 12%);

/* Warm gray */
--gray-50: hsl(30 15% 97%);
--gray-900: hsl(30 10% 12%);
```

*Sources: Tailwind CSS color system, Radix Colors (12-step scale), Refactoring UI*

### 3.2 Contrast Ratios (WCAG)

**Non-negotiable minimums:**

| Element | WCAG AA (minimum) | WCAG AAA (enhanced) |
|---------|-------------------|---------------------|
| Normal text (< 18px) | 4.5:1 | 7:1 |
| Large text (≥ 18px bold / ≥ 24px) | 3:1 | 4.5:1 |
| UI components & graphics | 3:1 | N/A |
| Focus indicators | 3:1 against adjacent | N/A |

**Rule:** Always meet **WCAG AA** (4.5:1 for normal text). Target AAA (7:1) where possible. Check every text/background combination.

**Rule:** Never place text on images without a sufficient overlay. Use a semi-transparent dark overlay (`rgba(0,0,0,0.5)` or higher) or text shadow.

**Tools:** Use browser DevTools contrast checker, WebAIM Contrast Checker, or Polypane.

*Sources: WCAG 2.2 SC 1.4.3, SC 1.4.6, SC 1.4.11*

### 3.3 Color Usage Rules (Proportions)

**The 60-30-10 rule:**
- **60%** -- Dominant color (usually neutral: white/light background and dark text)
- **30%** -- Secondary color (light backgrounds, cards, section backgrounds)
- **10%** -- Accent color (CTAs, links, active states, highlights)

**Rule:** Your primary/brand color should appear in **no more than 10-15%** of the visual space. Overuse dilutes its impact and creates visual fatigue.

**Rule:** Use saturated colors sparingly. Large areas of saturated color are overwhelming. Reserve high saturation for small elements (buttons, badges, indicators).

**Rule:** Text on colored backgrounds: use the darkest shade (800-950) of the color for text, the lightest shade (50-100) for the background. Never put medium shades (400-600) as text on white backgrounds -- they often fail contrast.

### 3.4 Dark Mode Considerations

**Don't just invert your colors.** Dark mode requires separate consideration:

```css
/* Light mode */
--bg-primary: hsl(0 0% 100%);      /* White */
--bg-secondary: hsl(220 20% 97%);  /* Very light gray */
--text-primary: hsl(220 20% 12%);  /* Near-black */

/* Dark mode */
--bg-primary: hsl(220 20% 10%);    /* NOT pure black */
--bg-secondary: hsl(220 18% 14%);  /* Slightly lighter */
--text-primary: hsl(220 10% 90%);  /* NOT pure white */
```

**Rules for dark mode:**
- **Never use pure black** (`#000`) as a background. Use a very dark gray with a slight color tint (e.g., `hsl(220 15% 8%)`). Pure black creates too much contrast and feels like a "hole."
- **Never use pure white** (`#fff`) text on dark backgrounds. Use `hsl(0 0% 87%)` to `hsl(0 0% 93%)`.
- **Reduce saturation** of all colors by 10-20% in dark mode. Saturated colors on dark backgrounds appear to vibrate.
- **Don't use shadows** for elevation in dark mode. Use lighter background shades or subtle borders instead.
- **Increase surface color variation** -- you need more distinct background levels to show hierarchy (dark mode has less "room" in the lightness range).

**The Radix Colors approach (12-step scale per color):**
| Steps | Purpose |
|-------|---------|
| 1-2 | App/subtle backgrounds |
| 3-5 | Component backgrounds (normal, hover, active) |
| 6-8 | Borders (subtle, interactive, strong) |
| 9-10 | Solid backgrounds (normal, hover) |
| 11-12 | Text (low-contrast, high-contrast) |

*Sources: Radix Colors documentation, Material Design 3 dark theme guidance, Apple HIG dark mode*

### 3.5 Accessible Color Combinations

**Guaranteed safe combinations (AA compliant):**
- White text on any shade 600 or darker
- Gray-900+ text on shades 50-200
- White text on primary-600 or darker

**Danger zones:**
- Gray-400/500 text on white (often fails AA)
- Colored text on colored backgrounds (always check)
- Text on gradients (check the lowest contrast point)
- Red/green combinations (color blindness)

**Rule:** Never use color as the **only** way to communicate information. Always pair color with text, icons, or patterns. (WCAG SC 1.4.1)

### 3.6 Opacity and Transparency Rules

```css
/* Overlay opacities */
--overlay-light: rgba(255, 255, 255, 0.8);  /* Light overlay */
--overlay-dark:  rgba(0, 0, 0, 0.5);        /* Dark overlay for modals */
--overlay-heavy: rgba(0, 0, 0, 0.75);       /* Heavy overlay for focus */

/* Disabled states */
opacity: 0.5; /* Standard disabled appearance */

/* De-emphasis */
opacity: 0.7; /* Subtle de-emphasis */
```

**Rule:** Use opacity sparingly. Prefer using actual color values over opacity for text -- opacity affects all children and can create contrast issues.

---

## 4. Visual Hierarchy

### 4.1 Size, Weight, Color as Hierarchy Tools

From Refactoring UI, the three most powerful tools for creating hierarchy:

1. **Size** -- make important things bigger, but don't rely on size alone
2. **Weight** -- bold (600-700) draws the eye. Use sparingly.
3. **Color/Contrast** -- dark = important, gray = secondary, lighter = tertiary

**The three-tier approach for any content block:**
```css
.primary   { color: var(--gray-900); font-weight: 600; }  /* Headlines, key info */
.secondary { color: var(--gray-600); font-weight: 400; }  /* Supporting details */
.tertiary  { color: var(--gray-400); font-weight: 400; font-size: 0.875rem; } /* Metadata, timestamps */
```

**Rule:** Instead of making everything bigger to emphasize it, try making everything else smaller/lighter. De-emphasis is as powerful as emphasis.

**Rule:** Don't use font weights below 400 for text smaller than 18px. Light/thin weights at small sizes are illegible.

*Sources: Refactoring UI by Adam Wathan & Steve Schoger*

### 4.2 Reading Patterns: Z-Pattern and F-Pattern

**F-Pattern** (content-heavy pages, blogs, search results):
- Users scan in an F-shape: across the top, then down the left side
- Put the most important content in the first two paragraphs
- Start each paragraph/section with information-carrying words
- Use clear headings and subheadings that convey meaning when scanned

**Z-Pattern** (marketing pages, landing pages, simple layouts):
- Eye moves: top-left → top-right → bottom-left → bottom-right
- Place logo top-left, CTA top-right
- Key message in the center diagonal
- Primary CTA bottom-right

**Rule:** Place your primary CTA where the eye naturally finishes its scan pattern. For landing pages: right side or center-bottom. For content pages: inline with the content flow.

### 4.3 Emphasis and De-emphasis Techniques

**To emphasize:**
- Increase font size by 1-2 scale steps
- Use font-weight 600 or 700
- Use primary or dark color
- Add whitespace around the element
- Use a background color or card treatment

**To de-emphasize:**
- Use gray text (secondary or tertiary color)
- Reduce font size by 1 scale step
- Use regular weight (400)
- Reduce opacity slightly
- Don't use bold, don't use dark colors

**Rule:** Every page should have exactly ONE primary focal point. If everything is emphasized, nothing is. Ask: "What is the single most important thing on this page?"

*Sources: Laws of UX (Von Restorff Effect), Refactoring UI*

### 4.4 Information Density Rules

**Low density** (marketing, landing pages): lots of whitespace, large type, few elements per screen. Ratio: 30-40% content, 60-70% whitespace.

**Medium density** (most websites, blogs, portfolios): balanced. Ratio: 50-60% content, 40-50% whitespace.

**High density** (dashboards, admin panels, data tables): compact spacing, smaller type, dense information. Ratio: 60-70% content, 30-40% whitespace.

**Rule:** When in doubt, use more whitespace. The #1 amateur design mistake is cramming too much into too little space. Space is not wasted -- it's a design tool.

**Rule:** Match density to purpose. A marketing site should be spacious and focused. A dashboard can be dense. Don't apply dashboard density to a landing page or vice versa.

*Sources: Laws of UX (Hick's Law, Cognitive Load), Apple HIG*

---

## 5. Components

### 5.1 Button Hierarchy and Sizing

Every page has a **hierarchy of actions**:

```css
/* Primary: the main CTA -- solid, high contrast */
.btn-primary {
  background: var(--primary-600);
  color: white;
  font-weight: 600;
  padding: 10px 20px;      /* or 12px 24px for larger */
  border-radius: 8px;
  border: none;
}

/* Secondary: important but not primary -- outlined or muted */
.btn-secondary {
  background: transparent;
  color: var(--primary-600);
  border: 1.5px solid var(--primary-300);
  font-weight: 500;
  padding: 10px 20px;
  border-radius: 8px;
}

/* Tertiary/Ghost: least prominent -- text link style */
.btn-tertiary {
  background: transparent;
  color: var(--primary-600);
  border: none;
  font-weight: 500;
  padding: 10px 20px;
}
```

**Button sizes:**
```css
.btn-sm  { padding: 6px 12px;  font-size: 0.875rem; min-height: 32px; }
.btn-md  { padding: 10px 20px; font-size: 0.9375rem; min-height: 40px; }
.btn-lg  { padding: 12px 24px; font-size: 1rem; min-height: 48px; }
.btn-xl  { padding: 16px 32px; font-size: 1.125rem; min-height: 56px; }
```

**Rules:**
- Only **ONE primary button per visible screen area** (the most important action)
- Destructive actions: make them secondary/tertiary by default. Only make destructive buttons red and primary in confirmation modals
- Minimum touch target: **44x44px** (Apple) or **48x48px** (Material Design)
- **Always** include hover, focus, active, and disabled states
- Disabled buttons: `opacity: 0.5; cursor: not-allowed;`
- Button text should be **action verbs**: "Save Changes", "Create Account", not "Submit" or "OK"
- Use `border-radius: 6px-12px` for modern feel. Fully rounded (`9999px`) for pills.

*Sources: Refactoring UI, Material Design 3, Apple HIG, WCAG SC 2.5.8*

### 5.2 Form Design Rules

```css
/* Input styling */
input, select, textarea {
  width: 100%;
  padding: 10px 14px;
  font-size: 1rem;          /* Never smaller than 16px on mobile (prevents zoom) */
  line-height: 1.5;
  border: 1.5px solid var(--gray-300);
  border-radius: 8px;
  background: var(--gray-50); /* or white */
  color: var(--gray-900);
  transition: border-color 0.15s, box-shadow 0.15s;
}

input:focus, select:focus, textarea:focus {
  outline: none;
  border-color: var(--primary-500);
  box-shadow: 0 0 0 3px var(--primary-100);
}

/* Labels */
label {
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--gray-700);
  margin-bottom: 6px;
}
```

**Layout rules:**
- **Labels above inputs** (not inline/beside) -- this is universally faster to scan
- **One column** for forms -- multi-column forms are confusing and error-prone
- Group related fields with clear section headings
- **8-16px gap** between label and input
- **16-24px gap** between form groups
- **32-48px gap** between form sections

**Interaction rules:**
- Font size in inputs: **never below 16px** (iOS zooms on focus for inputs < 16px)
- Always show `required` indicators (asterisk + text)
- Error messages: below the input, in red, with an icon
- Placeholder text: use sparingly, never as a replacement for labels. Color: `var(--gray-400)`
- Textarea: provide a visible `min-height` (at least 120px)

**Rule:** Don't use `placeholder` as a label. Placeholders disappear on focus and are inaccessible.

*Sources: Nielsen Norman Group form design research, Luke Wroblewski form design articles, Apple HIG, WCAG SC 3.3*

### 5.3 Card Patterns

```css
.card {
  background: white;
  border: 1px solid var(--gray-200);
  border-radius: 12px;
  padding: 24px;
  /* Subtle shadow OR border, not both */
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04);
}

/* Card grid */
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr));
  gap: 24px;
}
```

**Rules:**
- Use **border OR shadow**, not both. Choose one separation method.
- Card padding should be **16px minimum**, typically **20-32px**
- If cards are interactive (clickable), add a hover state: subtle shadow increase, slight translateY, or border color change
- All cards in a grid should be the **same height** (use `align-items: stretch` on the grid or flex)
- Shadows should be subtle: `0 1px 3px rgba(0,0,0,0.06)` for default, `0 4px 12px rgba(0,0,0,0.08)` for hover/elevated
- Shadow direction: always offset **downward** (positive y-offset simulates overhead light)

*Sources: Refactoring UI (shadow and border guidance), Material Design elevation system*

### 5.4 Navigation Patterns

**Top navigation:**
- Height: **56-72px** for desktop, **48-56px** for mobile
- Logo on the left, primary nav center or right, CTA far right
- Max 5-7 top-level items before using dropdown/hamburger
- Mobile: hamburger menu or bottom navigation bar
- Active state: distinct from hover (use primary color, underline, or background)

**Sidebar navigation:**
- Width: **240-280px** typical, **64-80px** collapsed
- Active item: background highlight with primary color tint
- Hover: subtle background change

**Rule:** Navigation should be **immediately recognizable** as navigation. Don't get creative with nav patterns -- follow conventions (Jakob's Law).

*Sources: Laws of UX (Jakob's Law), Nielsen Norman Group navigation research*

### 5.5 Modal / Dialog Rules

```css
.modal-overlay {
  background: rgba(0, 0, 0, 0.5);
  /* Never fully opaque -- user should see content behind */
}

.modal {
  width: min(90vw, 500px);      /* Never full screen on desktop */
  max-height: 85vh;
  overflow-y: auto;
  padding: 24px;
  border-radius: 16px;
  background: white;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
}
```

**Rules:**
- Maximum width: **500px** for confirmation dialogs, **640px** for forms, **800px** for complex content
- Always include a close button (top-right X) AND clicking the overlay to close
- Trap focus inside the modal (accessibility requirement)
- Animate in: subtle scale-up (0.95 → 1) + fade, ~150-200ms
- Modals should be rare. If you're using modals for everything, reconsider your information architecture

### 5.6 Table Design

```css
table {
  width: 100%;
  border-collapse: collapse;
}

th {
  text-align: left;
  font-weight: 600;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--gray-500);
  padding: 12px 16px;
  border-bottom: 2px solid var(--gray-200);
}

td {
  padding: 12px 16px;
  border-bottom: 1px solid var(--gray-100);
  color: var(--gray-700);
}

/* Zebra striping (optional) */
tr:nth-child(even) { background: var(--gray-50); }
```

**Rules:**
- Left-align text, right-align numbers
- Use tabular (monospace) numbers for numeric columns
- Header row should be visually distinct (smaller, uppercase, lighter color)
- Minimum cell padding: **12px vertical, 16px horizontal**
- On mobile: use horizontal scroll or reformat as cards

### 5.7 Empty States, Loading States, Error States

**Empty states:**
- Never show a blank page. Always show: illustration/icon + message + CTA
- Message should be helpful: "No projects yet. Create your first project to get started."
- Include a clear primary action button

**Loading states:**
- Use skeleton screens instead of spinners where possible
- Skeleton shapes should match the layout of the content being loaded
- Skeleton color: animated pulse between `var(--gray-100)` and `var(--gray-200)`
- Spinner: use for short, indeterminate waits (< 3 seconds expected)

**Error states:**
- Use red (`--error`) for error borders and text
- Show error messages **below** the relevant field, not in a toast
- Error icon + descriptive text: "Email address is required" not "Invalid input"
- Form-level errors: summary at the top with links to each error field

---

## 6. Responsive Design

### 6.1 Mobile-First Rules

**Rule:** Write base CSS for mobile. Add complexity for larger screens with `min-width` media queries.

```css
/* Base: mobile layout */
.grid { display: flex; flex-direction: column; gap: 16px; }

/* Tablet and up: side by side */
@media (min-width: 768px) {
  .grid { flex-direction: row; }
}
```

**Rule:** If your design only looks good on desktop, it's not done. Over 50% of web traffic is mobile.

### 6.2 Breakpoint Behavior

**What should change at breakpoints:**
- Layout: single column → multi-column
- Navigation: hamburger → full nav bar
- Typography: fluid type handles this automatically with `clamp()`
- Spacing: fluid spacing handles this automatically with `clamp()`
- Component sizing: stack → inline, full-width → constrained

**What should NOT change at breakpoints:**
- Brand colors
- Font families
- Core visual style
- Content order (avoid `order` property -- it breaks accessibility)

### 6.3 Touch Target Sizes

```css
/* Minimum touch targets */
button, a, [role="button"], input[type="checkbox"], input[type="radio"] {
  min-width: 44px;
  min-height: 44px;
}
```

**Standards:**
- **Apple HIG:** 44x44pt minimum
- **Material Design:** 48x48dp minimum
- **WCAG 2.2 SC 2.5.8:** 24x24px minimum target size (Level AA)
- **WCAG 2.2 SC 2.5.5:** 44x44px minimum target size (Level AAA)

**Rule:** Even if a button visually appears smaller, its **clickable area** (padding included) must meet the minimum. Use padding to extend the touch target.

**Rule:** Space between touch targets should be **at least 8px** to prevent mis-taps.

*Sources: WCAG 2.2, Apple HIG, Material Design 3*

### 6.4 Responsive Images

```css
img {
  max-width: 100%;     /* Never overflow container */
  height: auto;        /* Maintain aspect ratio */
  display: block;      /* Remove inline whitespace */
}

/* Prevent layout shift */
img, video {
  aspect-ratio: 16 / 9; /* Or appropriate ratio */
  object-fit: cover;
  width: 100%;
}
```

**Rules:**
- Always set `width` and `height` attributes on `<img>` elements (prevents layout shift)
- Use `aspect-ratio` in CSS as a fallback
- Use `<picture>` and `srcset` for responsive image delivery
- Lazy load images below the fold: `loading="lazy"`
- Use WebP or AVIF formats for smaller file sizes

### 6.5 Layout Shifts to Avoid

**Cumulative Layout Shift (CLS) killers:**
1. Images without dimensions → always set `width` and `height` or `aspect-ratio`
2. Web fonts loading late → use `font-display: swap` and `<link rel="preload">`
3. Dynamic content injected above existing content → reserve space or inject below
4. Ads/embeds without reserved space → use `min-height` or `aspect-ratio`
5. Sticky/fixed elements that push content → use `scroll-padding-top` for compensation

**Rule:** Target a CLS score of **< 0.1** (Google's "good" threshold).

*Sources: web.dev Core Web Vitals documentation*

---

## 7. Accessibility

### 7.1 Color Contrast Minimums

| Element Type | Minimum Ratio (AA) | Enhanced Ratio (AAA) |
|-------------|--------------------|-----------------------|
| Body text | 4.5:1 | 7:1 |
| Large text (≥ 24px / ≥ 18.7px bold) | 3:1 | 4.5:1 |
| UI components (borders, icons) | 3:1 | -- |
| Focus indicators | 3:1 against adjacent | -- |
| Non-text content (charts, graphs) | 3:1 | -- |

**Rule:** Check contrast for **every** text/background combination in your design, including hover states, disabled states, and placeholder text.

*Sources: WCAG 2.2 SC 1.4.3, SC 1.4.11*

### 7.2 Focus Indicators

```css
/* Custom focus indicator -- visible and accessible */
:focus-visible {
  outline: 2px solid var(--primary-500);
  outline-offset: 2px;
  border-radius: 4px; /* Optional: match element border-radius */
}

/* Remove default outline only when providing custom styles */
:focus:not(:focus-visible) {
  outline: none;
}
```

**Rules:**
- **Never** use `outline: none` without providing an alternative focus indicator
- Focus indicator must have **3:1 contrast** against the adjacent background
- Focus indicator should be **at least 2px** thick
- Use `:focus-visible` (not `:focus`) to show indicators only for keyboard navigation
- Focus ring should be visible on ALL interactive elements: links, buttons, inputs, selects, checkboxes, tabs

**Rule:** Test your entire site by navigating with Tab key. If you can't see where you are at any point, your focus states are broken.

*Sources: WCAG 2.2 SC 2.4.7, SC 2.4.11, SC 2.4.12, A11Y Project checklist*

### 7.3 Screen Reader Considerations in Visual Design

- Use semantic HTML elements: `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<header>`, `<footer>`
- Heading hierarchy must be logical: never skip levels (h1 → h3 without h2)
- Visually hidden text: use `.sr-only` class for context screen readers need but sighted users don't:

```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
```

- Every form input needs a visible label (or `aria-label` at minimum)
- Decorative images: `alt=""`; Meaningful images: descriptive `alt` text
- Icon-only buttons MUST have `aria-label`: `<button aria-label="Close"><XIcon /></button>`

### 7.4 Motion and Animation Rules

```css
/* Respect user preference */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

**Animation guidelines:**
- Duration: **150-300ms** for micro-interactions (hover, focus, toggles)
- Duration: **200-500ms** for larger animations (modals, page transitions)
- Never exceed **1 second** for any UI animation
- Easing: use `ease-out` for entering elements, `ease-in` for exiting, `ease-in-out` for moving
- Avoid: continuous looping animations, parallax scrolling, auto-playing video/animation unless the user can stop it

**Rule:** ALWAYS include `prefers-reduced-motion` media query. Some users experience motion sickness, seizures, or vestibular disorders.

**Rule:** Animations should be **enhancing**, not load-bearing. The interface must be fully functional with all animations disabled.

*Sources: WCAG 2.2 SC 2.3.1 (Three Flashes), SC 2.3.3 (Animation from Interactions), A11Y Project*

### 7.5 Text Sizing Minimums

| Context | Minimum Size |
|---------|-------------|
| Body text | 16px (1rem) |
| Secondary/caption text | 12px (0.75rem), preferably 14px |
| Button text | 14px minimum |
| Form input text | 16px (prevents iOS zoom) |
| Legal/fine print | 12px minimum |

**Rule:** Body text should never be below **16px**. If you're setting body text to 14px, you're hurting your users. 18px is even better for long-form reading.

**Rule:** Users must be able to zoom text to **200%** without loss of content or functionality (WCAG SC 1.4.4). Never disable viewport zooming:

```html
<!-- DO THIS -->
<meta name="viewport" content="width=device-width, initial-scale=1">

<!-- NEVER THIS -->
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
```

*Sources: WCAG 2.2 SC 1.4.4, Butterick's Practical Typography (15-25px for web), A11Y Project*

---

## 8. Common AI Design Mistakes to Avoid

These are specific patterns that AI coding tools (Claude, Cursor, v0, Bolt, Lovable, etc.) consistently get wrong. Following these counter-rules will make AI-generated designs look noticeably more professional.

### 8.1 The "Everything is Centered" Problem

**What AI does wrong:** Centers all text, including body paragraphs and long-form content. Creates symmetrical layouts for everything.

**Fix:**
- Left-align body text. Always. Center-aligned paragraphs are significantly harder to read.
- Center alignment is only appropriate for: hero headlines, short taglines (1-2 lines), footer content, and single-line CTAs
- Break symmetry intentionally: offset images, use asymmetric grids, vary content block widths

### 8.2 The "Purple Gradient Hero" Cliché

**What AI does wrong:** Defaults to blue-purple gradients, generic hero sections with centered text over a gradient, and the same visual language for every site.

**Fix:**
- Choose ONE brand color and build your palette around it
- Use flat, solid colors instead of gradients as a default
- If using gradients, make them subtle (5-15% shift between colors, not 180° hue rotation)
- Differentiate: look at what AI typically generates and do the opposite

### 8.3 Spacing Inconsistency

**What AI does wrong:** Uses different spacing values everywhere with no system. 13px here, 17px there, 22px somewhere else.

**Fix:**
- Define your spacing scale at the start (Section 2.1)
- Use CSS custom properties for all spacing
- Audit generated output: if you see a spacing value not in your scale, flag it

### 8.4 Too Many Font Sizes

**What AI does wrong:** Creates arbitrary font sizes for different elements without a coherent scale. Results in visual noise.

**Fix:**
- Define your type scale (Section 1.1) and use ONLY those values
- Most pages need 4-6 distinct font sizes maximum
- If two elements are similar in importance, they should be the same size

### 8.5 Generic Component Styling

**What AI does wrong:** Makes every button look the same (all primary/solid), gives every card the same treatment, doesn't differentiate hierarchy.

**Fix:**
- Implement proper button hierarchy: primary, secondary, tertiary (Section 5.1)
- Only ONE primary CTA per visible area
- Vary card treatments: some with images, some without, some highlighted
- Use restraint with color -- not every section needs a colorful background

### 8.6 Ignoring White Space

**What AI does wrong:** Crams content together, uses the minimum viable spacing, doesn't give elements room to breathe.

**Fix:**
- When in doubt, double the spacing
- Hero sections: generous padding (80-160px vertical)
- Between sections: at least 48px mobile, 80px+ desktop
- Inside cards: at least 20px padding
- Let the background show through. Whitespace is not wasted space.

### 8.7 Decorative Overload

**What AI does wrong:** Adds too many decorative elements: blobs, patterns, gradients, glows, shadows, borders, and rounded corners all competing for attention.

**Fix:**
- Remove decoration until the design feels too plain, then add back ONE element
- Choose ONE decorative approach: either subtle shadows, OR borders, OR color blocks. Not all three.
- Shadows: use ONE consistent shadow depth for components at the same level
- Border-radius: pick ONE value and use it consistently (8px or 12px is a safe default)

### 8.8 The "Everything is a Card" Pattern

**What AI does wrong:** Wraps every piece of content in a card with a border and shadow. Creates visual soup where nothing stands out.

**Fix:**
- Not everything needs a container. Some content can just exist on the page.
- Use cards only when you need to group related information or create a clickable unit
- Alternate card and non-card content for visual variety
- Consider using whitespace, borders, or background color changes instead of cards

### 8.9 Missing States and Edge Cases

**What AI does wrong:** Only designs the "happy path." No empty states, no loading states, no error states, no hover states, no disabled states.

**Fix:**
- For every component, define: default, hover, focus, active, disabled, loading, error, empty states
- Empty states should be helpful, not just "No data found"
- Loading states should use skeletons matching the content layout
- Error states should be specific and actionable

### 8.10 Poor Responsive Behavior

**What AI does wrong:** Designs for desktop only. Mobile is an afterthought where everything just stacks vertically.

**Fix:**
- Start with mobile layout. It forces you to prioritize content.
- Use intrinsic sizing (min(), max(), clamp(), auto-fit) instead of fixed breakpoints where possible
- Test at these widths: 320px, 375px, 768px, 1024px, 1440px, 1920px
- Navigation should transform for mobile (hamburger or bottom nav)
- Touch targets: 44px minimum on mobile

### 8.11 Ignoring Real Content

**What AI does wrong:** Designs with "Lorem ipsum" and perfectly-sized placeholder images. Falls apart with real content of varying lengths.

**Fix:**
- Test with real content: long titles, short titles, missing images, long descriptions
- Truncate text with `text-overflow: ellipsis` or `line-clamp` where appropriate
- Set `min-height` and `max-height` on containers that could overflow
- Handle image aspect ratios with `object-fit: cover` and `aspect-ratio`

### 8.12 The "Same Template" Problem

**What AI does wrong:** Every landing page looks the same: hero with CTA → features grid (3 columns of icon + title + description) → testimonials → pricing table → footer.

**Fix:**
- Vary your layout patterns within a page
- Mix content block sizes: full-width → two-column → single column → offset
- Use different visual treatments for different sections
- Break the grid occasionally for visual interest
- Consider: asymmetric layouts, overlapping elements, varied image sizes, editorial-style layouts

---

## Quick Reference: The 20 Most Important Rules

1. **Type scale:** Use a modular scale (1.25 ratio recommended). Never use arbitrary font sizes.
2. **Font:** Use Inter (or equivalent quality sans-serif) as default. Maximum 2 font families.
3. **Body text:** 16-20px, line-height 1.5-1.65, max-width 65ch.
4. **Headings:** line-height 1.1-1.2, font-weight 600-700.
5. **Spacing:** 4px base grid. Every spacing value from the scale: 4, 8, 12, 16, 24, 32, 48, 64.
6. **Sections:** At least 48px padding on mobile, 80px+ on desktop.
7. **Colors:** 60% neutral, 30% secondary, 10% accent. Tinted grays, not pure gray.
8. **Contrast:** 4.5:1 minimum for text (WCAG AA). Check every combination.
9. **No pure black or white:** Use `#111827` for text, `#fafafa` for backgrounds.
10. **One primary CTA per screen:** Multiple primary buttons create decision paralysis.
11. **Button hierarchy:** Primary (solid), secondary (outline), tertiary (text). Always.
12. **Mobile-first:** Base CSS = mobile. Add complexity upward.
13. **Touch targets:** 44x44px minimum on mobile.
14. **Focus states:** Visible, 3:1 contrast, on EVERY interactive element.
15. **Fluid type:** Use `clamp()` for headings. No jarring size jumps at breakpoints.
16. **Letter-spacing on uppercase:** Always add `0.05em+` tracking to uppercase text.
17. **Max-width for content:** 1200px for layouts, 65ch for prose. Nothing goes edge-to-edge.
18. **Forms:** Labels above inputs, one column, 16px minimum font size.
19. **`prefers-reduced-motion`:** Always include it. Always.
20. **Less is more:** When in doubt, remove decoration, add whitespace, simplify.

---

## Sources & References

- **Butterick's Practical Typography** -- Matthew Butterick. practicaltypography.com. The definitive guide to typography for non-designers.
- **Refactoring UI** -- Adam Wathan & Steve Schoger. refactoringui.com. Essential reading for developers who want better design instincts.
- **Laws of UX** -- Jon Yablonski. lawsofux.com. Psychology-backed design principles.
- **Every Layout** -- Heydon Pickering & Andy Bell. every-layout.dev. Modern CSS layout patterns that are intrinsic and resilient.
- **Utopia.fyi** -- James Gilyead & Trys Mudford. Fluid type and space calculators.
- **Type-Scale.com** -- Jeremy Church. Visual type scale calculator.
- **Typewolf** -- Jeremiah Shoaf. typewolf.com. Font recommendations and real-world usage.
- **Radix Colors** -- WorkOS. radix-ui.com/colors. 12-step accessible color system.
- **Tailwind CSS** -- tailwindcss.com. Spacing scale, color system, and breakpoint conventions.
- **Material Design 3** -- Google. m3.material.io. Comprehensive design system with tokens.
- **GOV.UK Design System** -- UK Government Digital Service. design-system.service.gov.uk. Gold standard for accessible, clear design.
- **Apple Human Interface Guidelines** -- Apple. developer.apple.com/design. Platform design conventions.
- **WCAG 2.2** -- W3C. w3.org/WAI/WCAG22. Web accessibility requirements.
- **The A11Y Project** -- a11yproject.com. Accessibility checklist and resources.
- **web.dev** -- Google. web.dev. Performance and font loading best practices.
- **Smashing Magazine** -- smashingmagazine.com. Adrian Bece's fluid typography article, among many others.

---

*Last updated: February 2026*
*Version: 1.0*