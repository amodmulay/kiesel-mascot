/*
 * Kiesel splash screen — dependency-free, framework-agnostic.
 *
 * Shows Kiesel calmly bouncing, a short line about the app, the app name at
 * the bottom, and a "Start" button. Call showKieselSplash() on every page
 * load. Pressing Start removes the splash and navigates to the app.
 *
 *   import { showKieselSplash } from './kiesel-splash.js';
 *   showKieselSplash({
 *     appName: 'Tanken',
 *     description: 'Find the cheapest fuel near you in Germany.',
 *     startHref: '/app',            // optional: where Start navigates
 *     startLabel: 'Start',          // optional
 *     onStart: () => router.push('/app') // optional: SPA navigation instead
 *   });
 *
 * Returns the overlay element, or null if a splash is already showing.
 */

const KIESEL_PATH =
  'M16 64 C8 40 30 16 62 15 C94 14 114 36 110 60 C106 82 86 92 58 90 C30 88 22 80 16 64 Z';

const INK = '#1C1C1A';
const PAPER = '#EDEBE6';
const MUTED = '#5E5C57';
const RULE = '#C9C6BE';

const STYLE_ID = 'kiesel-splash-style';

const CSS = `
.kiesel-splash{position:fixed;inset:0;z-index:2147483000;background:${PAPER};color:${INK};
  font-family:Literata,Georgia,serif;display:flex;flex-direction:column;align-items:center;
  justify-content:space-between;box-sizing:border-box;padding:48px 24px 28px;
  opacity:0;transition:opacity .3s ease}
.kiesel-splash.is-visible{opacity:1}
.kiesel-splash.is-leaving{opacity:0}
.kiesel-splash__body{display:flex;flex-direction:column;align-items:center;gap:20px;
  margin:auto 0;max-width:420px;text-align:center}
.kiesel-splash__mascot{width:160px;height:130px;animation:kiesel-bob 2.6s ease-in-out infinite;
  will-change:transform}
.kiesel-splash__mascot svg{width:100%;height:100%;display:block}
.kiesel-splash__text{margin:0;font-size:18px;line-height:1.5}
.kiesel-splash__action{font:inherit;font-size:17px;font-weight:500;background:${INK};color:${PAPER};
  border:0;border-radius:0;padding:14px 40px;min-width:160px;cursor:pointer}
.kiesel-splash__action:focus-visible{outline:2px solid ${INK};outline-offset:3px}
.kiesel-splash__name{margin:0;font-size:14px;letter-spacing:.14em;text-transform:uppercase;
  color:${MUTED};border-top:1px solid ${RULE};padding-top:14px;width:100%;max-width:420px;
  text-align:center}
@keyframes kiesel-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@media (prefers-reduced-motion: reduce){.kiesel-splash__mascot{animation:none}}
`;

// Calm, happy Kiesel: eyes as arcs, smile. Same geometry as the design files.
const KIESEL_SVG = `
<svg viewBox="0 0 124 100" role="img" aria-label="Kiesel">
  <path d="${KIESEL_PATH}" fill="${INK}"/>
  <path d="M44 52 Q50 44 56 52 M68 52 Q74 44 80 52" stroke="${PAPER}" stroke-width="3.5" stroke-linecap="round" fill="none"/>
  <path d="M52 62 Q62 73 72 62" stroke="${PAPER}" stroke-width="3.5" stroke-linecap="round" fill="none"/>
</svg>`;

function injectStyle() {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = CSS;
  document.head.appendChild(style);
}

function escapeText(value) {
  const div = document.createElement('div');
  div.textContent = value;
  return div.innerHTML;
}

export function showKieselSplash(options = {}) {
  const {
    appName = '',
    description = '',
    startHref,
    startLabel = 'Start',
    onStart,
  } = options;

  if (typeof document === 'undefined') return null;
  if (document.querySelector('.kiesel-splash')) return null;

  injectStyle();

  const overlay = document.createElement('div');
  overlay.className = 'kiesel-splash';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', `${appName} — Kiesel`);
  overlay.innerHTML = `
    <div class="kiesel-splash__body">
      <div class="kiesel-splash__mascot">${KIESEL_SVG}</div>
      <p class="kiesel-splash__text">${escapeText(description)}</p>
      <button type="button" class="kiesel-splash__action">${escapeText(startLabel)}</button>
    </div>
    <p class="kiesel-splash__name">${escapeText(appName)}</p>
  `;

  const button = overlay.querySelector('.kiesel-splash__action');

  const start = () => {
    overlay.classList.add('is-leaving');
    setTimeout(() => {
      overlay.remove();
      if (typeof onStart === 'function') {
        onStart();
      } else if (startHref) {
        window.location.assign(startHref);
      }
    }, 300);
  };

  button.addEventListener('click', start);
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('is-visible'));
  button.focus({ preventScroll: true });

  return overlay;
}
