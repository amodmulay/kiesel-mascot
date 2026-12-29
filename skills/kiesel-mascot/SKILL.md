---
name: kiesel-mascot
description: Adds the Kiesel mascot to an app as a splash screen that bounces calmly, introduces the app, shows its name at the bottom, and opens the app on Start. Use when adding Kiesel, a mascot, or a splash/welcome screen to Tanken, Pāṭha or another app in this family.
---

# Kiesel mascot

Kiesel is the shared mascot for the Pāṭha and Tanken apps: a smooth pebble with two eyes and a small smile. It is drawn in flat shapes with the app's ink, paper and clay colours. Its expression comes from the eyes and mouth only; there is no animation other than the bounce described below.

This skill adds Kiesel as a **splash screen**. Every time the app loads or the page opens, Kiesel appears, says what the app is, and the user presses **Start** to enter the app.

## Files in this skill

- `assets/kiesel.svg`: the neutral mascot, for reference or for icons and headers.
- `assets/kiesel-splash.js`: the splash screen. Dependency-free, works with any framework or none.

Copy `assets/kiesel-splash.js` into the app (for example `src/lib/kiesel-splash.js`). Do not copy the SVG geometry into a new drawing. Use the file.

## Rules for the mascot (do not break these)

1. **Shape, colours and eyes are fixed.** Use the exact path in `kiesel-splash.js`. Do not redraw, stretch, add accessories, or change the eye and mouth geometry.
2. **Colours:** ink `#1C1C1A`, paper `#EDEBE6`, muted text `#5E5C57`, rule `#C9C6BE`, clay accent `#D97757` (accent only, never on the body). The Kiesel body is always ink on paper.
3. **Typeface:** Literata with Georgia as fallback. Keep the UI in the app's language.
4. **Motion:** the bounce is calm: about 10 px up and down over roughly 2.6 s, ease-in-out, looping. Do not speed it up, add other movement, or add sound. The splash honours `prefers-reduced-motion` by holding still.
5. **Mascot never carries text.** Words go below it, not inside it.
6. **Minimum size:** do not show Kiesel below 16 px. On the splash it is about 160 px wide.

## How to add it

### 1. Pick the three texts

- `appName`: the app's name exactly as the brand writes it (e.g. `Tanken`, `Pāṭha`). It goes at the bottom of the screen.
- `description`: one or two sentences saying what the app is and what the user can do in it. Plain, calm and specific. Example: `Find the cheapest fuel near you in Germany.`
- `startLabel`: optional. Defaults to `Start`. Use the app's language if it is not English (e.g. `Los geht's` in German). Keep it to one word or two short words.

### 2. Call it on every load

Call `showKieselSplash()` once when the app's page or root view mounts. Do **not** store a "seen" flag: the splash must show every time the app is loaded or opened.

**Plain HTML / vanilla JS:**

```html
<script type="module">
  import { showKieselSplash } from './kiesel-splash.js';
  showKieselSplash({
    appName: 'Tanken',
    description: 'Find the cheapest fuel near you in Germany.',
    startHref: '/app'
  });
</script>
```

**React / Next.js:**

```tsx
'use client';
import { useEffect } from 'react';
import { showKieselSplash } from '@/lib/kiesel-splash';

export default function Home() {
  useEffect(() => {
    const overlay = showKieselSplash({
      appName: 'Tanken',
      description: 'Find the cheapest fuel near you in Germany.',
      onStart: () => router.push('/app'), // SPA navigation
    });
    return () => overlay?.remove();
  }, []);
  return null;
}
```

Use `useEffect`, not render, so the splash runs only in the browser. Return the cleanup so that React's strict-mode double mount does not stack two splashes. (The function also refuses to add a second one.)

### 3. Choose where Start goes

- **`startHref`**: a full page navigation to that URL. Use this for static pages or when the splash lives on a separate landing route.
- **`onStart`**: a callback. Use this in single-page apps to navigate with the router (`router.push`, `navigate`, etc.).
- If neither is given, Start just removes the splash and reveals the app underneath. Use this when the splash is layered over the app's main view.

## Checklist before finishing

- [ ] The splash appears on every load, including a hard refresh. Nothing stores a "seen" flag.
- [ ] Kiesel bounces calmly and stops with reduced motion.
- [ ] The description says what the app is, in the app's language.
- [ ] The app name is at the bottom of the screen.
- [ ] Start navigates to the app (or dismisses the splash, when it is layered over the app).
- [ ] Focus lands on Start, and Tab keeps working after the splash closes.
- [ ] The mascot geometry and colours are unchanged from `kiesel-splash.js`.

## What not to do

- Do not add other mascot poses, emotions or accessories unless they exist in the design files (`Main.dc.html`, `Tanken.dc.html`).
- Do not show the splash only once per session or per device.
- Do not add a "skip" that hides the app's content from screen readers. Start is the way in.
- Do not put Kiesel on the app's icon or store listing from this skill. Icons are a separate study (`Icon.dc.html`).
