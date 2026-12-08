// Builds assets/profile/open-to-work-{dark,light}.svg: the hiring card at the
// top of the README. Adapted from the CC0 "Open to Work" template in
// beydemirfurkan/awesome-github-profile.
// Edit the card object below, then run:
// node scripts/build-open-to-work-card.mjs

import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const outDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'profile');

const card = {
    name: 'Mohammad Montasim Al Mamun Shuvo',
    lookingFor: [
        'Forward Deployed Engineer (FDE)',
        'Senior full-stack product roles',
        'Remote, hybrid, or on-site in Dhaka',
    ],
    notLookingFor: ['Junior or mid-level roles'],
    facts: [
        ['AVAILABLE', 'After notice'],
        ['TIMEZONE', 'UTC+6 (Dhaka)'],
        ['TYPE', 'Full-time, Part-time, Consultancy, Freelance'],
    ],
};

const themes = {
    dark: {
        card: '#0B1A3A',
        glowOpacity: { blue: 0.38, pink: 0.3 },
        glowMotion: { blue: [-90, 35, 18], pink: [-65, -36, 22] },
        border: 'rgba(255,255,255,0.10)',
        ink: '#F1F5F9',
        body: '#CBD5E1',
        muted: '#A3AFC5',
        rule: 'rgba(255,255,255,0.10)',
        yes: '#00B8B5',
        yesText: '#5EEAD4',
        no: '#EB008B',
        noText: '#94A3B8',
    },
    light: {
        card: '#F7F7F5',
        glowOpacity: { blue: 0.22, pink: 0.18 },
        glowMotion: { blue: [-200, 82, 8], pink: [-180, -65, 10] },
        border: '#B9C2C5',
        ink: '#131316',
        body: '#22222A',
        muted: '#505A68',
        rule: '#B9C2C5',
        yes: '#006B68',
        yesText: '#04524F',
        no: '#A50061',
        noText: '#5A5A62',
    },
};

const escape = (text) =>
    text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const SANS = "system-ui, -apple-system, 'Segoe UI', Helvetica, sans-serif";
const SERIF = "'Bodoni Moda', Didot, 'Bodoni MT', 'Times New Roman', serif";

// One grid for the whole card: equal padding on every side, two columns for
// the lists, and four fact columns whose third lines up with the second list.
const W = 1200;
const PAD = 64;
const GUTTER = 48;
const INNER = W - PAD * 2;
const COLS = [PAD, PAD + (INNER + GUTTER) / 2];
const FACT_W = (INNER - GUTTER * 3) / 4;
const FACT_X = [0, 1, 2, 3].map((i) => PAD + i * (FACT_W + GUTTER));
const MARKER_GAP = 20;
const LINE_H = 30;

// Vertical rhythm, top to bottom (y values are text baselines unless noted).
const Y = {};
Y.status = 92;
Y.name = Y.status + 85;
Y.rule1 = Y.name + 40;
Y.label = Y.rule1 + 38;
Y.firstItem = Y.label + 30;
const listRows = Math.max(card.lookingFor.length, card.notLookingFor.length);
Y.rule2 = Y.firstItem + (listRows - 1) * LINE_H + 30;
Y.factLabel = Y.rule2 + 37;
Y.factValue = Y.factLabel + 29;
const H = Y.factValue + 51;

function build(t) {
    const name = escape(card.name);
    const { blue: [blueX, blueY, blueSeconds], pink: [pinkX, pinkY, pinkSeconds] } = t.glowMotion;

    const list = (items, x, marker, color) =>
        items
            .map((item, i) => {
                const y = Y.firstItem + i * LINE_H;
                return `${marker(x, y)}<text x="${x + MARKER_GAP}" y="${y}" fill="${color}">${escape(item)}</text>`;
            })
            .join('\n    ');

    const dot = (x, y) => `<circle cx="${x + 4}" cy="${y - 5}" r="3.5" fill="${t.yes}"/>`;
    const cross = (x, y) =>
        `<path d="M${x} ${y - 9} l8 8 M${x + 8} ${y - 9} l-8 8" stroke="${t.no}" stroke-width="1.6" stroke-linecap="round"/>`;

    const facts = card.facts
        .map(
            ([label, value], i) =>
                `<text x="${FACT_X[i]}" y="${Y.factLabel}" font-size="13" font-weight="500" fill="${t.muted}" letter-spacing="2.4">${label}</text><text x="${FACT_X[i]}" y="${Y.factValue}" font-size="18" fill="${t.ink}">${escape(value)}</text>`,
        )
        .join('\n    ');

    const glowGradients = `
    <radialGradient id="blue-glow">
      <stop offset="0" stop-color="#2F6BFF" stop-opacity="${t.glowOpacity.blue}"/>
      <stop offset="1" stop-color="#2F6BFF" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="pink-glow">
      <stop offset="0" stop-color="#E0367A" stop-opacity="${t.glowOpacity.pink}"/>
      <stop offset="1" stop-color="#E0367A" stop-opacity="0"/>
    </radialGradient>`;
    const backgroundGlows = `
  <circle class="blue-glow" cx="${W - 170}" cy="40" r="360" fill="url(#blue-glow)"/>
  <circle class="pink-glow" cx="${W - 50}" cy="${H}" r="300" fill="url(#pink-glow)"/>
  <circle cx="120" cy="${H + 20}" r="260" fill="url(#blue-glow)" opacity="0.5"/>`;

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${name}: open to work" font-family="${SANS}">
  <title>Open to Work</title>
  <desc>${name} is open to work. Roles of interest include ${escape(card.lookingFor[0])} and ${escape(card.lookingFor[1].toLowerCase())}. Engagement types include ${escape(card.facts[2][1].toLowerCase())}.</desc>
  <style>
    @media (prefers-reduced-motion: no-preference) {
      .status-dot { animation: status-pulse 2.2s ease-in-out infinite; }
      .status-ripple { animation: status-ripple 4.4s ease-out infinite; }
      .accent-shift { animation: accent-shift 12s ease-in-out infinite; }
      .blue-glow { animation: blue-drift ${blueSeconds}s ease-in-out infinite; }
      .pink-glow { animation: pink-drift ${pinkSeconds}s ease-in-out infinite; }
    }
    @keyframes status-pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.3; }
    }
    @keyframes status-ripple {
      0% { opacity: 0.55; transform: scale(1); }
      42%, 100% { opacity: 0; transform: scale(2.7); }
    }
    @keyframes accent-shift {
      50% { opacity: 0.35; }
    }
    @keyframes blue-drift {
      50% { transform: translate(${blueX}px, ${blueY}px); }
    }
    @keyframes pink-drift {
      50% { transform: translate(${pinkX}px, ${pinkY}px); }
    }
  </style>
  <defs>
    <linearGradient id="live" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${t.yes}"/><stop offset="1" stop-color="${t.no}"/>
    </linearGradient>${glowGradients}
    <clipPath id="card"><rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="18"/></clipPath>
  </defs>

  <g clip-path="url(#card)">
  <rect width="${W}" height="${H}" fill="${t.card}"/>${backgroundGlows}
  <rect y="1" width="${W}" height="3" fill="url(#live)"/>
  <g transform="translate(${W} 0) scale(-1 1)">
    <rect class="accent-shift" y="1" width="${W}" height="3" fill="url(#live)" opacity="0"/>
  </g>
  </g>
  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="18" fill="none" stroke="${t.border}"/>

  <g transform="translate(${PAD + 4} ${Y.status - 5})" aria-hidden="true">
    <circle class="status-ripple" r="4" fill="none" stroke="${t.yes}" stroke-width="1.2" vector-effect="non-scaling-stroke" opacity="0"/>
    <circle class="status-dot" r="4" fill="${t.yes}"/>
  </g>
  <text x="${PAD + 20}" y="${Y.status}" font-size="15" font-weight="500" fill="${t.yesText}" letter-spacing="2.7">OPEN TO WORK</text>

  <text x="${PAD}" y="${Y.name}" font-family="${SERIF}" font-size="60.8" font-weight="400" textLength="1003.2" lengthAdjust="spacingAndGlyphs" fill="${t.ink}">${name}</text>

  <line x1="${PAD}" y1="${Y.rule1}" x2="${W - PAD}" y2="${Y.rule1}" stroke="${t.rule}"/>

  <text x="${COLS[0]}" y="${Y.label}" font-size="13" font-weight="500" fill="${t.yes}" letter-spacing="2.4">LOOKING FOR</text>
  <text x="${COLS[1]}" y="${Y.label}" font-size="13" font-weight="500" fill="${t.no}" letter-spacing="2.4">NOT LOOKING FOR</text>
  <g font-size="18">
    ${list(card.lookingFor, COLS[0], dot, t.body)}
    ${list(card.notLookingFor, COLS[1], cross, t.noText)}
  </g>

  <line x1="${PAD}" y1="${Y.rule2}" x2="${W - PAD}" y2="${Y.rule2}" stroke="${t.rule}"/>
  <g>
    ${facts}
  </g>
</svg>
`;
}

for (const [name, theme] of Object.entries(themes)) {
    writeFileSync(join(outDir, `open-to-work-${name}.svg`), build(theme));
}
console.log('Wrote open-to-work-dark.svg and open-to-work-light.svg');
