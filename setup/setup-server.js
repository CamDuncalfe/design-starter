#!/usr/bin/env node

const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const PORT = 3000;
const SETUP_DIR = __dirname;
const ROOT = path.resolve(SETUP_DIR, '..');

function openBrowser(url) {
  const cmd = process.platform === 'darwin' ? 'open' :
    process.platform === 'win32' ? 'start' : 'xdg-open';
  exec(`${cmd} ${url}`);
}

// ── Color utilities ──

function hexToHSL(hex) {
  hex = hex.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16) / 255;
  const g = parseInt(hex.substr(2, 2), 16) / 255;
  const b = parseInt(hex.substr(4, 2), 16) / 255;

  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function generatePalette(hue, sat) {
  const shades = [
    { name: '50',  s: Math.min(100, sat + 16), l: 97 },
    { name: '100', s: Math.min(100, sat + 11), l: 93 },
    { name: '200', s: Math.min(100, sat + 3),  l: 85 },
    { name: '300', s: sat,                      l: 74 },
    { name: '400', s: sat - 2,                  l: 63 },
    { name: '500', s: sat,                      l: 56 },
    { name: '600', s: sat - 1,                  l: 46 },
    { name: '700', s: sat - 6,                  l: 38 },
    { name: '800', s: sat - 12,                 l: 31 },
    { name: '900', s: sat - 19,                 l: 25 },
    { name: '950', s: sat - 24,                 l: 16 },
  ];
  return shades.map(sh => ({
    name: sh.name,
    value: `hsl(${hue} ${Math.max(0, sh.s)}% ${sh.l}%)`
  }));
}

function generateGrayPalette(hue, tint) {
  const satBase = Math.round(tint * 100);
  const shades = [
    { name: '50',  s: satBase + 5, l: 98 },
    { name: '100', s: satBase + 2, l: 95 },
    { name: '200', s: satBase,     l: 89 },
    { name: '300', s: satBase - 2, l: 79 },
    { name: '400', s: satBase - 4, l: 63 },
    { name: '500', s: satBase - 5, l: 46 },
    { name: '600', s: satBase - 4, l: 38 },
    { name: '700', s: satBase - 2, l: 30 },
    { name: '800', s: satBase,     l: 22 },
    { name: '900', s: satBase + 4, l: 13 },
    { name: '950', s: satBase + 6, l: 7 },
  ];
  return shades.map(sh => ({
    name: sh.name,
    value: `hsl(${hue} ${Math.max(0, sh.s)}% ${sh.l}%)`
  }));
}

// ── Vibe configs ──

const VIBES = {
  'clean-minimal':    { ratio: 1.25,  headingWeight: 600, bodyLineHeight: 1.6,  sectionMult: 1.25, grayTint: 0.08, shadowStyle: 'subtle',  animDuration: '150ms' },
  'bold-expressive':  { ratio: 1.333, headingWeight: 800, bodyLineHeight: 1.6,  sectionMult: 1.4,  grayTint: 0.12, shadowStyle: 'strong',  animDuration: '200ms' },
  'warm-friendly':    { ratio: 1.25,  headingWeight: 700, bodyLineHeight: 1.65, sectionMult: 1.3,  grayTint: 0.15, shadowStyle: 'soft',    animDuration: '200ms' },
  'sharp-technical':  { ratio: 1.2,   headingWeight: 600, bodyLineHeight: 1.55, sectionMult: 0.9,  grayTint: 0.05, shadowStyle: 'none',    animDuration: '100ms' },
  'elegant-refined':  { ratio: 1.333, headingWeight: 500, bodyLineHeight: 1.7,  sectionMult: 1.5,  grayTint: 0.10, shadowStyle: 'subtle',  animDuration: '250ms' },
};

const FONTS = {
  system:        { heading: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", body: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", mono: "'JetBrains Mono', ui-monospace, monospace" },
  modernSans:    { heading: "'Inter', system-ui, sans-serif", body: "'Inter', system-ui, sans-serif", mono: "'JetBrains Mono', ui-monospace, monospace" },
  geometricSans: { heading: "'Plus Jakarta Sans', system-ui, sans-serif", body: "'Plus Jakarta Sans', system-ui, sans-serif", mono: "'JetBrains Mono', ui-monospace, monospace" },
  serifCombo:    { heading: "'Fraunces', Georgia, serif", body: "'Inter', system-ui, sans-serif", mono: "'JetBrains Mono', ui-monospace, monospace" },
  monoForward:   { heading: "'JetBrains Mono', monospace", body: "'Inter', system-ui, sans-serif", mono: "'JetBrains Mono', ui-monospace, monospace" },
};

const RADII = {
  sharp:   { sm: '2px', md: '4px', lg: '6px', xl: '8px', full: '9999px' },
  rounded: { sm: '4px', md: '8px', lg: '12px', xl: '16px', full: '9999px' },
  pill:    { sm: '8px', md: '12px', lg: '9999px', xl: '9999px', full: '9999px' },
};

const SHADOWS = {
  none:   { sm: 'none', md: 'none', lg: 'none', xl: 'none' },
  subtle: { sm: '0 1px 2px rgba(0,0,0,0.04)', md: '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)', lg: '0 4px 12px rgba(0,0,0,0.06), 0 2px 4px rgba(0,0,0,0.04)', xl: '0 12px 32px rgba(0,0,0,0.08), 0 4px 8px rgba(0,0,0,0.04)' },
  soft:   { sm: '0 1px 3px rgba(0,0,0,0.05)', md: '0 2px 6px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.04)', lg: '0 6px 16px rgba(0,0,0,0.07), 0 2px 6px rgba(0,0,0,0.04)', xl: '0 16px 40px rgba(0,0,0,0.09), 0 4px 12px rgba(0,0,0,0.04)' },
  strong: { sm: '0 1px 3px rgba(0,0,0,0.08)', md: '0 2px 8px rgba(0,0,0,0.1), 0 1px 3px rgba(0,0,0,0.06)', lg: '0 8px 24px rgba(0,0,0,0.12), 0 3px 8px rgba(0,0,0,0.06)', xl: '0 20px 48px rgba(0,0,0,0.15), 0 6px 16px rgba(0,0,0,0.06)' },
};

// ── Token generator ──

function generateTokensCSS(config) {
  const { colorMode, vibe, primaryColor, typography, density, borderRadius } = config;
  const hsl = hexToHSL(primaryColor);
  const v = VIBES[vibe] || VIBES['clean-minimal'];
  const fonts = FONTS[typography] || FONTS.modernSans;
  const radii = RADII[borderRadius] || RADII.rounded;
  const shadows = SHADOWS[v.shadowStyle] || SHADOWS.subtle;
  const palette = generatePalette(hsl.h, hsl.s);
  const grays = generateGrayPalette(hsl.h, v.grayTint);

  // density multipliers for section spacing
  const densMult = density === 'spacious' ? 1.3 : density === 'compact' ? 0.75 : 1;

  // type scale generation
  const ratio = v.ratio;
  const steps = [-2, -1, 0, 1, 2, 3, 4, 5, 6];
  const names = ['xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl'];
  const baseMin = 1; // rem
  const baseMax = density === 'compact' ? 1.0625 : density === 'spacious' ? 1.1875 : 1.125;

  function scaleVal(step, base) { return +(base * Math.pow(ratio, step)).toFixed(4); }

  const typeScale = steps.map((step, i) => {
    const min = scaleVal(step, baseMin);
    const max = scaleVal(step, baseMax);
    const vwPart = +((max - min) / (1240 - 360) * 1000).toFixed(4);
    const remPart = +(min - vwPart * 0.36).toFixed(4);
    return { name: names[i], value: `clamp(${min}rem, ${remPart}rem + ${vwPart}vw, ${max}rem)` };
  });

  // section spacing
  const secSm  = { min: (2.5 * densMult).toFixed(1), max: (5 * densMult).toFixed(1) };
  const secMd  = { min: (3.5 * densMult).toFixed(1), max: (7 * densMult).toFixed(1) };
  const secLg  = { min: (5 * densMult).toFixed(1), max: (9 * densMult).toFixed(1) };

  const vibeName = vibe.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' & ').replace('& ', '& ');
  const modeName = colorMode === 'both' ? 'Light + Dark' : colorMode === 'dark' ? 'Dark' : 'Light';
  const fontLabel = { system: 'System fonts', modernSans: 'Modern sans (Inter)', geometricSans: 'Geometric (Plus Jakarta Sans)', serifCombo: 'Serif + Sans', monoForward: 'Mono-forward' }[typography] || typography;

  let css = `/*
 * Design Tokens — Generated by Design Starter
 * Vibe: ${vibeName}
 * Color: ${primaryColor}
 * Mode: ${modeName}
 * Font: ${fontLabel}
 * Density: ${density}
 * Radius: ${borderRadius}
 */

:root {
  /* ========================================
     COLOR — Primary
     ======================================== */
${palette.map(s => `  --primary-${s.name}: ${s.value};`).join('\n')}

  /* ========================================
     COLOR — Neutral (Tinted Gray)
     ======================================== */
${grays.map(s => `  --gray-${s.name}: ${s.value};`).join('\n')}

  /* ========================================
     COLOR — Semantic
     ======================================== */
  --success-light: hsl(142 72% 95%);
  --success:       hsl(142 72% 40%);
  --success-dark:  hsl(142 65% 25%);

  --warning-light: hsl(38 92% 95%);
  --warning:       hsl(38 92% 50%);
  --warning-dark:  hsl(38 80% 30%);

  --error-light:   hsl(0 84% 96%);
  --error:         hsl(0 84% 60%);
  --error-dark:    hsl(0 70% 35%);

  --info-light:    hsl(${hsl.h} 100% 96%);
  --info:          hsl(${hsl.h} 84% 56%);
  --info-dark:     hsl(${hsl.h} 65% 30%);

  /* ========================================
     COLOR — Surfaces & Text
     ======================================== */
  --bg-primary:    hsl(0 0% 99%);
  --bg-secondary:  var(--gray-50);
  --bg-tertiary:   var(--gray-100);

  --text-primary:   var(--gray-900);
  --text-secondary: var(--gray-600);
  --text-tertiary:  var(--gray-400);

  --border-default: var(--gray-200);
  --border-strong:  var(--gray-300);

  /* ========================================
     TYPOGRAPHY — Scale (${ratio} ratio)
     ======================================== */
  --font-heading: ${fonts.heading};
  --font-body:    ${fonts.body};
  --font-mono:    ${fonts.mono};

${typeScale.map(s => `  --text-${s.name}: ${s.value};`).join('\n')}

  --leading-tight:   ${vibe === 'sharp-technical' ? '1.1' : '1.15'};
  --leading-snug:    1.3;
  --leading-normal:  ${v.bodyLineHeight};
  --leading-relaxed: ${(v.bodyLineHeight + 0.1).toFixed(1)};

  --tracking-tight:  -0.02em;
  --tracking-normal: 0;
  --tracking-wide:   0.08em;

  --weight-normal:   400;
  --weight-medium:   500;
  --weight-semibold: 600;
  --weight-bold:     ${v.headingWeight};

  /* ========================================
     SPACING — 4px base grid
     ======================================== */
  --space-0:   0;
  --space-px:  1px;
  --space-0-5: 0.125rem;
  --space-1:   0.25rem;
  --space-1-5: 0.375rem;
  --space-2:   0.5rem;
  --space-2-5: 0.625rem;
  --space-3:   0.75rem;
  --space-4:   1rem;
  --space-5:   1.25rem;
  --space-6:   1.5rem;
  --space-8:   2rem;
  --space-10:  2.5rem;
  --space-12:  3rem;
  --space-16:  4rem;
  --space-20:  5rem;
  --space-24:  6rem;
  --space-32:  8rem;

  /* Fluid section spacing */
  --section-sm: clamp(${secSm.min}rem, ${(parseFloat(secSm.min) * 0.7).toFixed(1)}rem + 3vw, ${secSm.max}rem);
  --section-md: clamp(${secMd.min}rem, ${(parseFloat(secMd.min) * 0.7).toFixed(1)}rem + 4.5vw, ${secMd.max}rem);
  --section-lg: clamp(${secLg.min}rem, ${(parseFloat(secLg.min) * 0.7).toFixed(1)}rem + 6vw, ${secLg.max}rem);

  /* ========================================
     RADII
     ======================================== */
  --radius-sm:   ${radii.sm};
  --radius-md:   ${radii.md};
  --radius-lg:   ${radii.lg};
  --radius-xl:   ${radii.xl};
  --radius-full: ${radii.full};

  /* ========================================
     SHADOWS
     ======================================== */
  --shadow-sm:  ${shadows.sm};
  --shadow-md:  ${shadows.md};
  --shadow-lg:  ${shadows.lg};
  --shadow-xl:  ${shadows.xl};

  /* ========================================
     LAYOUT
     ======================================== */
  --container-sm:  640px;
  --container-md:  768px;
  --container-lg:  1024px;
  --container-xl:  1200px;
  --container-2xl: 1400px;
  --content-width: var(--container-xl);
  --prose-width:   65ch;

  /* ========================================
     TRANSITIONS
     ======================================== */
  --duration-fast:   ${parseInt(v.animDuration) * 0.67 | 0}ms;
  --duration-normal: ${v.animDuration};
  --duration-slow:   ${parseInt(v.animDuration) * 1.67 | 0}ms;
  --easing-default:  ease-out;
  --easing-bounce:   cubic-bezier(0.34, 1.56, 0.64, 1);
}`;

  // Dark mode
  if (colorMode === 'dark' || colorMode === 'both') {
    const darkSelector = colorMode === 'dark' ? ':root' : '@media (prefers-color-scheme: dark) {\n  :root';
    const darkClose = colorMode === 'dark' ? '' : '  }\n}';

    css += `

/* ==========================================
   DARK MODE
   ========================================== */
${darkSelector} {
    --primary-50:  hsl(${hsl.h} 50% 12%);
    --primary-100: hsl(${hsl.h} 50% 16%);
    --primary-200: hsl(${hsl.h} 55% 22%);
    --primary-300: hsl(${hsl.h} 60% 32%);
    --primary-400: hsl(${hsl.h} 65% 45%);
    --primary-500: hsl(${hsl.h} 72% 52%);
    --primary-600: hsl(${hsl.h} 75% 60%);
    --primary-700: hsl(${hsl.h} 78% 70%);
    --primary-800: hsl(${hsl.h} 80% 80%);
    --primary-900: hsl(${hsl.h} 85% 90%);
    --primary-950: hsl(${hsl.h} 90% 95%);

    --gray-50:  hsl(${hsl.h} 15% 7%);
    --gray-100: hsl(${hsl.h} 14% 11%);
    --gray-200: hsl(${hsl.h} 12% 17%);
    --gray-300: hsl(${hsl.h} 10% 25%);
    --gray-400: hsl(${hsl.h} 8% 40%);
    --gray-500: hsl(${hsl.h} 7% 52%);
    --gray-600: hsl(${hsl.h} 8% 65%);
    --gray-700: hsl(${hsl.h} 10% 75%);
    --gray-800: hsl(${hsl.h} 12% 85%);
    --gray-900: hsl(${hsl.h} 15% 92%);
    --gray-950: hsl(${hsl.h} 18% 96%);

    --bg-primary:   hsl(${hsl.h} 15% 7%);
    --bg-secondary: hsl(${hsl.h} 14% 11%);
    --bg-tertiary:  hsl(${hsl.h} 12% 15%);

    --text-primary:   hsl(${hsl.h} 10% 92%);
    --text-secondary: hsl(${hsl.h} 8% 65%);
    --text-tertiary:  hsl(${hsl.h} 6% 45%);

    --border-default: hsl(${hsl.h} 10% 18%);
    --border-strong:  hsl(${hsl.h} 10% 25%);

    --shadow-sm:  0 1px 2px rgba(0,0,0,0.2);
    --shadow-md:  0 1px 3px rgba(0,0,0,0.3), 0 1px 2px rgba(0,0,0,0.2);
    --shadow-lg:  0 4px 12px rgba(0,0,0,0.3), 0 2px 4px rgba(0,0,0,0.2);
    --shadow-xl:  0 12px 32px rgba(0,0,0,0.4), 0 4px 8px rgba(0,0,0,0.2);
${darkClose}`;
  }

  // If light-only, override dark surfaces
  if (colorMode === 'light') {
    // no dark mode block needed
  }

  css += `

/* ==========================================
   REDUCED MOTION
   ========================================== */
@media (prefers-reduced-motion: reduce) {
  :root {
    --duration-fast:   0.01ms;
    --duration-normal: 0.01ms;
    --duration-slow:   0.01ms;
  }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
`;

  return css;
}

function generateGlobalsCSS(config) {
  const v = VIBES[config.vibe] || VIBES['clean-minimal'];
  return `/*
 * Global Styles — Generated by Design Starter
 * Import after design-tokens.css
 */

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

html {
  -webkit-text-size-adjust: 100%;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  scroll-behavior: smooth;
}

body {
  font-family: var(--font-body);
  font-size: var(--text-base);
  font-weight: var(--weight-normal);
  line-height: var(--leading-normal);
  color: var(--text-primary);
  background-color: var(--bg-primary);
  min-height: 100dvh;
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-heading);
  font-weight: var(--weight-bold);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-tight);
  color: var(--text-primary);
  text-wrap: balance;
}

h1 { font-size: var(--text-5xl); }
h2 { font-size: var(--text-4xl); }
h3 { font-size: var(--text-3xl); }
h4 { font-size: var(--text-2xl); }
h5 { font-size: var(--text-xl); }
h6 { font-size: var(--text-lg); }

p { max-width: var(--prose-width); text-wrap: pretty; }
small { font-size: var(--text-sm); }
strong { font-weight: var(--weight-semibold); }

a {
  color: var(--primary-600);
  text-decoration: underline;
  text-underline-offset: 0.15em;
  text-decoration-thickness: 1px;
  transition: color var(--duration-fast) var(--easing-default);
}
a:hover { color: var(--primary-700); }

img, picture, video, canvas, svg {
  display: block; max-width: 100%; height: auto;
}

input, button, textarea, select { font: inherit; color: inherit; }

input, textarea, select {
  width: 100%;
  padding: var(--space-2-5) var(--space-3);
  font-size: var(--text-base);
  line-height: var(--leading-snug);
  border: 1.5px solid var(--border-default);
  border-radius: var(--radius-md);
  background: var(--bg-primary);
  transition: border-color var(--duration-fast) var(--easing-default),
              box-shadow var(--duration-fast) var(--easing-default);
}

input:focus, textarea:focus, select:focus {
  outline: none;
  border-color: var(--primary-500);
  box-shadow: 0 0 0 3px var(--primary-100);
}

label {
  display: block;
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
  color: var(--text-secondary);
  margin-bottom: var(--space-1-5);
}

.btn {
  display: inline-flex; align-items: center; justify-content: center;
  gap: var(--space-2); font-weight: var(--weight-medium);
  border-radius: var(--radius-md); cursor: pointer;
  transition: all var(--duration-fast) var(--easing-default);
  border: 1.5px solid transparent; text-decoration: none; white-space: nowrap;
}
.btn:focus-visible { outline: 2px solid var(--primary-500); outline-offset: 2px; }
.btn-sm  { padding: var(--space-1-5) var(--space-3); font-size: var(--text-sm); min-height: 32px; }
.btn-md  { padding: var(--space-2-5) var(--space-5); font-size: var(--text-sm); min-height: 40px; }
.btn-lg  { padding: var(--space-3) var(--space-6); font-size: var(--text-base); min-height: 48px; }
.btn-primary { background: var(--primary-600); color: white; }
.btn-primary:hover { background: var(--primary-700); }
.btn-secondary { background: transparent; color: var(--primary-600); border-color: var(--border-strong); }
.btn-secondary:hover { background: var(--gray-50); border-color: var(--primary-300); }
.btn-ghost { background: transparent; color: var(--text-secondary); }
.btn-ghost:hover { background: var(--gray-50); color: var(--text-primary); }
.btn:disabled { opacity: 0.5; cursor: not-allowed; pointer-events: none; }

.container {
  width: 100%; max-width: var(--content-width);
  margin-inline: auto; padding-inline: clamp(var(--space-4), 5vw, var(--space-8));
}
.prose { max-width: var(--prose-width); }
.stack > * + * { margin-top: var(--space-4); }
.stack-sm > * + * { margin-top: var(--space-2); }
.stack-lg > * + * { margin-top: var(--space-8); }
.cluster { display: flex; flex-wrap: wrap; gap: var(--space-3); align-items: center; }
.center { display: flex; align-items: center; justify-content: center; }
.spread { display: flex; align-items: center; justify-content: space-between; }
.grid-auto {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr));
  gap: var(--space-6);
}
section { padding-block: var(--section-md); }

:focus-visible { outline: 2px solid var(--primary-500); outline-offset: 2px; }
:focus:not(:focus-visible) { outline: none; }
::selection { background: var(--primary-100); color: var(--primary-900); }

.sr-only {
  position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border-width: 0;
}
`;
}

// ── Server ──

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && (req.url === '/' || req.url === '/setup')) {
    const html = fs.readFileSync(path.join(SETUP_DIR, 'index.html'), 'utf8');
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(html);
    return;
  }

  if (req.method === 'POST' && req.url === '/api/generate') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const config = JSON.parse(body);

        // Write .designrules
        const designRules = JSON.stringify({
          version: '1.0',
          setupComplete: true,
          choices: config,
          generated: {
            tokens: 'generated/design-tokens.css',
            globals: 'generated/globals.css'
          },
          createdAt: new Date().toISOString()
        }, null, 2);
        fs.writeFileSync(path.join(ROOT, '.designrules'), designRules);

        // Ensure generated/ dir
        const genDir = path.join(ROOT, 'generated');
        if (!fs.existsSync(genDir)) fs.mkdirSync(genDir, { recursive: true });

        // Write tokens
        fs.writeFileSync(path.join(genDir, 'design-tokens.css'), generateTokensCSS(config));
        fs.writeFileSync(path.join(genDir, 'globals.css'), generateGlobalsCSS(config));

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true }));

        // Shut down after 3s
        console.log('\n✅ Design system generated! You can close this tab.\n');
        setTimeout(() => {
          server.close();
          process.exit(0);
        }, 3000);
      } catch (e) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: e.message }));
      }
    });
    return;
  }

  res.writeHead(404);
  res.end('Not found');
});

server.listen(PORT, () => {
  console.log(`\n🎨 Design Starter configurator running at http://localhost:${PORT}\n`);
  openBrowser(`http://localhost:${PORT}`);
});
