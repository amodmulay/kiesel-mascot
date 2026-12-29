---
name: kiesel-mascot
description: Adds the Kiesel mascot to a React/Next.js + Tailwind app as an opening screen — a modal splash where Kiesel bounces, introduces the app, shows its name at the bottom, and the visitor presses Start to enter. Use when adding Kiesel, a mascot, or a splash/intro screen to Tanken, Pāṭha, MapPoster or another app in this family.
---

# Kiesel mascot

Kiesel is the shared mascot for the Pāṭha, Tanken, MapPoster and future apps: a smooth pebble with two eyes and a small mouth. It is drawn as flat shapes in the app's ink and paper colours. Its expression comes from the face alone — there is no limb, no accessory, nothing beyond the pebble and its mood.

This skill adds Kiesel as an **opening screen** (an "Intro"): a modal dialog that covers the app on load. It shows Kiesel bouncing, a line in Kiesel's voice about what the app does, and the app's name at the bottom. The visitor presses **Start** to enter. This is the implementation shipped in [MapPoster](https://mapposter.amodmulay.com/); use the same pattern for every app in the family so Kiesel behaves identically everywhere.

## Files in this skill

- `assets/kiesel.ts`: the mascot's geometry and the three moods (`content`, `thinking`, `happy`) as path data. The single source of truth — never redraw by hand.
- `assets/Kiesel.tsx`: the React component that renders one mood.
- `assets/Intro.tsx`: the opening screen — dialog, bounce, text, Start button, app name.
- `assets/kiesel-animations.css`: the `kiesel-bounce` and `kiesel-shadow` keyframes the Intro uses.

Copy all four into the app: `kiesel.ts` and `Kiesel.tsx` under `src/lib`/`src/components` (or your app's equivalent), `Intro.tsx` next to your other top-level components, and the keyframes into your global stylesheet (e.g. `src/app/globals.css`). Use the files as given — don't recreate them from a description.

## Rules for the mascot (do not break these)

1. **Geometry is fixed.** `KIESEL_BODY` in `kiesel.ts` is the only pebble shape. Never redraw, stretch, add accessories, or hand-edit the face paths — add a new mood to `KIESEL_FACES` instead, following the existing ones' style (eyes as two dots or two arcs, mouth as one curve or line).
2. **Kiesel only moves on the opening screen.** Everywhere else — in a list row, a sidebar, an empty state — Kiesel is static; the mood alone carries the feeling.
3. **Ink/paper only.** Kiesel's body and face use the app's ink and paper colours (`#1C1C1A` / white or paper, as `Kiesel.tsx`'s `color`/`faceColor` props). Don't introduce the clay accent or any other colour onto the pebble itself.
4. **`aria-hidden` on the SVG, always.** Kiesel is decorative. Whatever he's "saying" must also exist as real text next to him (the Intro's `text` prop) — never rely on the mascot alone to convey information.
5. **Motion is squash-and-stretch, not a plain float.** Use the `kiesel-bounce` keyframes as given: a quick squash on landing, a stretch on takeoff, then a hang at the top. Wrap it in `motion-safe:` (Tailwind) or an equivalent `prefers-reduced-motion` guard so it never plays for people who've asked to reduce motion.
6. **The dialog is a true modal.** Use the native `<dialog>` element with `showModal()`, not a styled `<div>` with a z-index — that's what keeps keyboard focus and screen readers out of the app behind it, and what native dialogs keep closing (Escape) under control. Prevent `onCancel` so a stray Escape doesn't silently close it; the only way out is Start.
7. **Minimum size:** never show Kiesel below 16 px. On the opening screen he's roughly 11rem (`w-44`) wide.

## How to add it

### 1. Write the three texts

- `appName`: the app's name exactly as the brand writes it (e.g. `Tanken`, `Pāṭha`, `MapPoster`). Rendered at the bottom of the screen.
- `text`: one or two sentences, **in Kiesel's own voice** ("Hi, I'm Kiesel! …"), saying what the app does. Plain, calm, specific — this is the one line a first-time visitor reads before anything else.
- `startLabel`: optional, defaults to `Start`. Use the app's language if it isn't English.

### 2. Mount it once, every time the app loads

```tsx
import Intro from '@/components/Intro';

export default function Page() {
  // ...app state...
  return (
    <>
      {/* ...rest of the app... */}
      <Intro
        appName="Tanken"
        text="Hi, I'm Kiesel! Find the cheapest fuel near you, wherever you are."
      />
    </>
  );
}
```

`Intro` manages its own open/closed state and defaults to simply closing on Start, revealing the app that was always rendered behind it. Don't gate the app's own render on the Intro being closed — the server sends the dialog already open, with the app underneath, so the first paint has both.

Do **not** persist a "seen it" flag anywhere (localStorage, a cookie, a query param). The opening screen shows on every load, every time the app is opened — that's the whole point of a mascot greeting, not a one-time onboarding step.

### 3. If Start should navigate instead of just closing

Pass `onStart`:

```tsx
<Intro
  appName="MapPoster"
  text="Hi, I'm Kiesel! Pick any place in the world and turn its map into a poster you can print."
  onStart={() => router.push('/editor')}
/>
```

Use this only when the opening screen lives on a separate route from the app (a landing page). When the app is already rendered behind the dialog (MapPoster's case), leave `onStart` out.

### 4. Using Kiesel elsewhere in the app

Import `Kiesel` directly wherever a small, static mascot adds warmth — a loading state (`mood="thinking"`), a success state (`mood="happy"`), a neutral one (`mood="content"`). `aria-hidden` is already built in; just make sure the surrounding text says what Kiesel's mood implies.

```tsx
<Kiesel mood="thinking" className="w-10" />
<p>Still fetching prices…</p>
```

## Checklist before finishing

- [ ] The opening screen appears on every load, including a hard refresh. Nothing stores a "seen" flag.
- [ ] Kiesel squashes, stretches and bounces using the given keyframes, and holds still under `prefers-reduced-motion`.
- [ ] `text` is written in Kiesel's voice and says what the app does, in the app's language.
- [ ] `appName` sits at the bottom of the screen, exactly as the brand writes it.
- [ ] The dialog is a native `<dialog>` with `showModal()`, Escape suppressed, and focus moved to it on open.
- [ ] Start either closes the dialog onto the already-rendered app, or navigates via `onStart` — never both silently.
- [ ] Kiesel's geometry, moods and colours are unchanged from `kiesel.ts` / `Kiesel.tsx`.

## What not to do

- Don't invent new moods, poses or accessories beyond `content`, `thinking` and `happy` unless the design files in this repo (`project/Main.dc.html`, `project/Tanken.dc.html`) show one.
- Don't show the opening screen only once per session or per device.
- Don't build the opening screen as a non-modal overlay — it must trap focus like MapPoster's does.
- Don't put Kiesel on the app's icon or store listing from this skill — icons are a separate study (`project/Icon.dc.html`).
