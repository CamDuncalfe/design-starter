# Design Rules — Claude Code Instructions

You are building a web project with professional design standards enforced.

## First Run — Setup Flow

**Check if `.designrules` exists in the project root.**

- If `.designrules` does NOT exist → run the visual configurator below before doing anything else
- If `.designrules` exists → skip setup, read `design-rules.md` and `generated/design-tokens.css`, then proceed with whatever the user asks

### Setup Flow (Visual Configurator)

When setup hasn't run yet:

1. Tell the user: "Let me launch the design configurator so you can pick your preferences visually."
2. Run the setup server: `node setup/setup-server.js`
3. This opens a browser to `http://localhost:3000` with a visual configurator
4. The user picks: color mode, vibe, brand color, fonts, density, and corner style — all with live preview
5. When they click "Generate Design System", the server writes all files and shuts down automatically
6. Confirm setup is done and ask what they want to build

The configurator generates:
- `.designrules` — their saved preferences (JSON)
- `generated/design-tokens.css` — complete CSS custom properties
- `generated/globals.css` — base reset with tokens applied

### Fallback: Text-Based Setup

If the browser can't open (headless environment, SSH, etc.), fall back to asking the 6 questions in chat:

1. **Color mode:** Light / Dark / Both
2. **Vibe:** Clean & Minimal / Bold & Expressive / Warm & Friendly / Sharp & Technical / Elegant & Refined
3. **Brand color:** Pick from Blue, Indigo, Green, Orange, Red, Teal, Purple, Neutral — or enter a hex
4. **Typography:** System / Modern sans / Geometric / Serif+Sans / Mono-forward
5. **Density:** Spacious / Balanced / Compact
6. **Border radius:** Sharp / Rounded / Pill

Then run `node setup/setup-server.js` with the config passed via stdin, or generate the files directly following the token generation rules in the setup server code.

## Ongoing — Design Rules Enforcement

For EVERY prompt after setup, follow these rules strictly:

1. **Read `design-rules.md`** — this is your comprehensive design ruleset. Follow it.
2. **Use tokens from `generated/design-tokens.css`** — never hardcode colors, spacing, or font sizes
3. **Type scale only** — every font-size must come from the generated scale
4. **Spacing scale only** — every margin, padding, and gap must come from the generated scale
5. **Color palette only** — every color must come from the generated palette
6. **Enforce hierarchy** — one primary CTA per screen, button hierarchy (primary/secondary/tertiary)
7. **Mobile-first** — base CSS is mobile, add complexity upward
8. **Accessibility** — 4.5:1 contrast minimum, focus states on everything, prefers-reduced-motion
9. **Max-width** — content capped at 1200px, prose at 65ch
10. **Left-align body text** — never center paragraphs

When writing HTML/CSS/JSX:
- Reference tokens as `var(--token-name)` 
- Never use magic numbers for spacing or colors
- Include hover, focus, and active states on all interactive elements
- Use semantic HTML elements
- Include alt text on images
- Add aria-labels to icon-only buttons

If the user asks you to do something that violates the design rules, do it but mention the tradeoff. Don't block them, just inform them.
