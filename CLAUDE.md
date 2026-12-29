# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Vercel Serverless Functions that return animated, Famicom-style SVGs for embedding in GitHub READMEs, plus a static generator page (`public/index.html`) for building the URLs. Live at https://famicom-profile-readmes.vercel.app/.

## Commands

```bash
npm ci                # install
npm run build         # regenerates src/lib/fontData.ts (prebuild), then type-checks
npm run lint          # type-check only (tsc --noEmit); there is no ESLint
npm run format:check  # Prettier
```

There is no test suite. `tsc` never emits; Vercel compiles `api/*.ts` itself.

To check output, call a generator directly and open the file in a browser:

```bash
npx ts-node -e "import { generateTypingSvg } from './src/lib/generateSvg'; console.log(generateTypingSvg({ text: 'A,B' }))" > /tmp/typing.svg
npx ts-node -e "import { generateMarioSvg } from './src/lib/generateMarioSvg'; console.log(generateMarioSvg({ skills: 'React,Vue' }))" > /tmp/mario.svg
```

The Vercel CLI and `@vercel/node` are left out on purpose: they bring in packages with known vulnerabilities, and Vercel builds with its own tools. The request and response types are in `src/lib/vercel.ts`. To run Vercel's local server, use `npx vercel dev` (needs `vercel login`). Do not make it the `dev` script in `package.json`; the CLI rejects that.

Several committed files do not currently pass `format:check`, so `npm run format` creates unrelated diffs. Format only the files you touch.

## Architecture

Each animation is a pair: a thin handler in `api/` that parses query params and sets headers, and a generator in `src/lib/` that turns an options object into an SVG string with no I/O.

| Endpoint      | Generator                     | Animation                                                       |
| ------------- | ----------------------------- | --------------------------------------------------------------- |
| `/api/typing` | `src/lib/generateSvg.ts`      | Text typed character by character; commas in `text` split lines |
| `/api/mario`  | `src/lib/generateMarioSvg.ts` | Octocat knocking away a stream of tech icons, with a score      |

The other endpoints (`title`, `message`, `status`, `command`, `save`, `skills`, `talk`, `link`, `chest`, `boss`, `ending`) are the quest scenes described below.

"Mario", "Octocat" and "Skill Icon Animation" (the UI label) all refer to the same feature. `README.md` (English) and `README.ja.md` (Japanese) have the same content: a design gallery made of live API images, usage, and a parameter table for every quest endpoint. `/api/typing` and `/api/mario` are left out on purpose. Update both together.

### GitHub README constraints

These drive most of the design:

- Animation must be SMIL/CSS. No JavaScript in the SVG.
- The SVG must be self-contained. Press Start 2P is embedded as Base64 (only when `font` is exactly `Press Start 2P`), and `/api/mario` fetches skillicons.dev icons server-side and inlines them.
- Inlined icons have their outer `<svg>` stripped and go in a scaled `<g>`, because nested `<svg>` elements did not display on GitHub.
- GitHub links every unlinked `<img>` to its own file, even inside `<summary>`, so a click opens a new tab instead of the menu. In READMEs, put images without a link inside `<picture>`.

### Quest scenes

RPG-style screens meant to be stacked in one README; `examples/quest-profile/` shows them together in Japanese and English. Generators are in `src/lib/quest/scenes.ts`, except the skill battle in `skills.ts`, the contact scene in `talk.ts` and the contact buttons in `links.ts`, and `api/[scene].ts` serves them all.

- A scene is 256 dots wide and drawn at 3 CSS px per dot. Coordinates are in dots.
- Text is drawn as 8x8 bitmap paths from `glyphData.ts` (generated once, no build step), not `<text>`. This keeps user input out of the markup, supports Japanese, and avoids embedding a font. Keep it that way in new scenes.
- Fixed wording lives in `i18n.ts` and is picked with the `lang` param (`ja` by default, `en`). Message lines hold 28 characters.
- Characters are in `sprites.ts` (`CHARACTERS`) and picked with the `char` param: `hero` by default, `mage`, `warrior`, `ninja`, `fighter`. A new one needs two 16x16 walking frames, one 22x16 attack pose, and a name of up to 7 characters per language in `i18n.ts`.
- In the skill battle, `genres.ts` maps a skill name to one of nine genres (unknown names become `tool`; `NAME:GENRE` in the URL overrides it) and `spells.ts` has one attack per genre. Spell times are written for a standard 3.2s turn and converted by `at()`, because turns get shorter as skills are added.
- `glyphData.ts` covers Japanese, Latin with accents, Greek and Cyrillic. Hangul and most simplified Chinese characters are missing and draw as `?`.
- `/api/link` draws one 80-dot-wide button per contact, because GitHub allows only one link per image. Its icons are the `ICONS` table in `links.ts`; an unknown `icon` becomes the globe.
- Animations repeat forever on a per-scene `cycle`; use `during()` to show something for part of it.

### Font data

`src/lib/fontData.ts` is generated by `scripts/generateFontData.ts` from `@fontsource/press-start-2p` and is committed. Do not edit it by hand.

### Mario animation timing

- The icon list repeats to 55 icons, each with its own `begin` delay. The score increments at each collision, and the CLEAR screen covers everything at the 50th (`CLEAR_SCORE`). Only the first 50 skills are used.
- Each distinct badge is drawn once in `<defs>` and the stream refers to it with `<use>`. Some skillicons.dev icons are 200KB, and GitHub does not display images over 5MB.
- Collision time is computed twice: in `createTechIcon` (icon movement) and in `generateRunningMario` (score and CLEAR screen). Both hard-code the same geometry (icon size 50, Octocat scale 2.2, pixel size 3, duration 5s), so change them together or the score drifts from the visuals.
- The handler fixes the size at 400x250. `text`, `color` and `fontSize` are parsed but the generator does not use them.
- If an icon fetch fails or skillicons.dev has no such icon (it still returns 200, with the word `undefined` in the SVG), that skill falls back to the pixel-art badge used when `useSkillIcons` is off. A failed fetch also shortens the cache to 60 seconds.

### Changes that span files

- **Adding a query param**: options interface and defaults in `src/lib/`, parsing in `api/`, `buildUrl()` and the form in `public/index.html`, and the README parameter table.
- **Changing a quest scene's params, limits or defaults**: the scene's entry in `SCENES` in `public/index.html`, which builds its form, and the parameter tables in both READMEs. The form shows the API's defaults as placeholders, so the two must match.
- **Adding a skill**: a checkbox in `public/index.html`; an entry in `getSkillIconName` if the skillicons.dev ID is not just the name lowercased with symbols removed; optionally a badge color in `getTechColor` (default is gray).
- **Adding a font for `/api/typing`**: an option in `public/index.html`, and its letter widths in `src/lib/fontWidths.ts` unless it is monospace.
- **Adding an endpoint**: a quest scene is one entry in the table in `api/[scene].ts`, not a new file, and one in `SCENES` in `public/index.html`. Each file in `api/` is a Vercel function and the Hobby plan allows 12 per deployment; going over fails the deployment. `vercel.json` applies the `image/svg+xml` content type and a 1-hour cache to everything under `/api/`.

### Parameter handling

- Handlers apply defaults with `||`, so `0` and empty strings become the default value.
- Query values are interpolated into SVG markup. Pass text through `escapeXml` and colors through `normalizeColor` (invalid colors become `000000`).
- `speed` is clamped to 1-5.
- The parse helpers, `escapeXml` and `normalizeColor` are duplicated per endpoint rather than shared, so apply fixes to both copies.
