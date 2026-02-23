# 🎨 Design Starter

**Professional design standards for AI-assisted development.**

Stop shipping sites that look like every other AI-generated template. Design Starter gives Claude Code (or any AI coding tool) a set of professional design rules, walks you through your preferences, and generates a complete design token system before you write a single line of code.

## How It Works

1. **Clone this template** (or use `npx create-designrules`)
2. **Open in Claude Code** (or Cursor, Windsurf, etc.)
3. **Answer 6 quick questions** — color mode, vibe, brand color, fonts, density, corner style
4. **Start building** — every prompt follows professional design standards with your custom tokens

That's it. No design degree required.

## What You Get

After the 60-second setup flow:

- **`generated/design-tokens.css`** — complete CSS custom properties (colors, typography, spacing, radii, shadows)
- **`generated/globals.css`** — base reset with your tokens applied
- **`design-rules.md`** — comprehensive ruleset your AI follows for every prompt
- **`.designrules`** — your saved preferences (JSON)

## The 6 Questions

| # | Question | Options |
|---|----------|---------|
| 1 | Color mode | Light / Dark / Both |
| 2 | Vibe | Clean & Minimal / Bold & Expressive / Warm & Friendly / Sharp & Technical / Elegant & Refined |
| 3 | Brand color | Blue, Indigo, Green, Orange, Red, Teal, Purple, Neutral, or custom hex |
| 4 | Font style | System / Modern sans / Geometric / Serif+Sans / Mono-forward |
| 5 | Density | Spacious / Balanced / Compact |
| 6 | Corners | Sharp / Rounded / Pill |

## What's Enforced

Every AI prompt after setup follows these rules automatically:

- **Modular type scale** — no arbitrary font sizes, mathematical harmony
- **Spacing system** — 4px base grid, consistent rhythm throughout
- **Color palette** — full 11-shade primary + tinted grays + semantic colors
- **Accessibility** — WCAG AA contrast, focus states, reduced motion support
- **Responsive** — mobile-first, fluid typography with `clamp()`, touch targets
- **Component hierarchy** — proper button tiers, form patterns, card rules
- **Anti-AI-slop** — specific rules that counteract common AI design mistakes

## Vibes

### Clean & Minimal
Swiss-design inspired. Whitespace is the hero. Muted colors, subtle shadows, tight typography.

### Bold & Expressive
High contrast, large type, vivid colors. Perfect Fourth scale for dramatic headlines. Makes a statement.

### Warm & Friendly
Soft colors with warm gray tints, rounded shapes, generous spacing. Approachable and human.

### Sharp & Technical
Monospace accents, tight spacing, borders over shadows. Dev/hacker aesthetic with precision.

### Elegant & Refined
Serif touches, extra-generous spacing, desaturated palette. Quiet luxury, editorial feel.

## Quick Start

### Option A: GitHub Template
Click **"Use this template"** on GitHub, clone your new repo, open in Claude Code.

### Option B: npx (coming soon)
```bash
npx create-designrules my-project
cd my-project
```

### Then:
```
Just open in Claude Code and start talking. It handles the rest.
```

## Project Structure

```
your-project/
├── CLAUDE.md              ← AI reads this first (setup flow + rules)
├── design-rules.md        ← comprehensive design standards
├── setup/
│   └── vibes/             ← preset configurations
│       ├── clean-minimal.json
│       ├── bold-expressive.json
│       ├── warm-friendly.json
│       ├── sharp-technical.json
│       └── elegant-refined.json
├── generated/             ← created after setup
│   ├── design-tokens.css  ← your custom CSS properties
│   └── globals.css        ← base styles with tokens applied
├── .designrules           ← your saved preferences
└── README.md
```

## Works With

- **Claude Code** (primary target, CLAUDE.md native support)
- **Cursor** (reads CLAUDE.md or project rules)
- **Windsurf** — add design-rules.md to context
- **Bolt / Lovable / v0** — paste the generated tokens + rules into system prompt
- **Any AI tool** — the design-tokens.css works standalone

## FAQ

**Can I change my choices later?**
Delete `.designrules` and the `generated/` folder. Next prompt triggers setup again.

**Does this work with Tailwind?**
Yes. The generated tokens map to Tailwind's config format. A `tailwind.preset.js` is generated alongside the CSS tokens.

**Can I use this with an existing project?**
Yes. Copy `CLAUDE.md`, `design-rules.md`, and the `setup/` folder into your project root.

**Is the design-rules.md opinionated?**
Very. That's the point. It's based on Butterick's Practical Typography, Refactoring UI, Material Design 3, Apple HIG, GOV.UK Design System, and WCAG 2.2. These aren't suggestions — they're tested, proven standards.

## License

MIT

---

Built by [LayerTwo Design](https://layertwodesign.com) ✦ Design rules compiled from Butterick's Practical Typography, Refactoring UI, Laws of UX, Every Layout, WCAG 2.2, and more.
