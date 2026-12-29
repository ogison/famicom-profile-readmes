# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Vercel Serverless Functions that return animated, Famicom-style SVGs for embedding in GitHub READMEs, plus a static generator page (`public/index.html`) for building the URLs. Live at https://famicom-profile-readmes.vercel.app/.

## Commands

```bash
npm ci                # install
npm run build         # type-check (tsc --noEmit); this is what Vercel runs
npm run lint          # the same check; there is no ESLint
npm run format:check  # Prettier
```

There is no test suite. `tsc` never emits; Vercel compiles `api/*.ts` itself.

To check output, call a generator directly and open the file in a browser:

```bash
npx ts-node -e "import { generateStatusSvg } from './src/lib/quest/scenes'; console.log(generateStatusSvg({ lang: 'en' }))" > /tmp/status.svg
npx ts-node -e "import { generateSkillsSvg } from './src/lib/quest/skills'; console.log(generateSkillsSvg({ skills: 'React,Vue' }))" > /tmp/skills.svg
```

The Vercel CLI and `@vercel/node` are left out on purpose: they bring in packages with known vulnerabilities, and Vercel builds with its own tools. The request and response types are in `src/lib/vercel.ts`. To run Vercel's local server, use `npx vercel dev` (needs `vercel login`). Do not make it the `dev` script in `package.json`; the CLI rejects that.

Several committed files do not currently pass `format:check`, so `npm run format` creates unrelated diffs. Format only the files you touch.

## Architecture

`api/[scene].ts` serves every endpoint (`title`, `message`, `status`, `command`, `save`, `skills`, `talk`, `link`, `chest`, `boss`, `ending`) and `src/lib/quest/handler.ts` sets the headers. Each one has a generator in `src/lib/quest/` that turns the query into an SVG string with no I/O.

`README.md` (English) and `README.ja.md` (Japanese) have the same content: a design gallery made of live API images, usage, and a parameter table for every endpoint. Update both together.

### GitHub README constraints

These drive most of the design:

- Animation must be SMIL/CSS. No JavaScript in the SVG.
- The SVG must be self-contained: no external fonts or images.
- Do not nest `<svg>` elements. They did not display on GitHub.
- GitHub links every unlinked `<img>` to its own file, even inside `<summary>`, so a click opens a new tab instead of the menu. In READMEs, put images without a link inside `<picture>`.

### Quest scenes

RPG-style screens meant to be stacked in one README; `examples/quest-profile/` shows them together in Japanese and English. Generators are in `src/lib/quest/scenes.ts`, except the skill battle in `skills.ts`, the contact scene in `talk.ts` and the contact buttons in `links.ts`.

- A scene is 256 dots wide and drawn at 3 CSS px per dot. Coordinates are in dots.
- Text is drawn as 8x8 bitmap paths from `glyphData.ts` (generated once, no build step), not `<text>`. This keeps user input out of the markup, supports Japanese, and avoids embedding a font. Keep it that way in new scenes.
- Fixed wording lives in `i18n.ts` and is picked with the `lang` param (`ja` by default, `en`). Message lines hold 28 characters.
- Characters are in `sprites.ts` (`CHARACTERS`) and picked with the `char` param: `hero` by default, `mage`, `warrior`, `ninja`, `fighter`. A new one needs two 16x16 walking frames, one 22x16 attack pose, and a name of up to 7 characters per language in `i18n.ts`.
- In the skill battle, `genres.ts` maps a skill name to one of nine genres (unknown names become `tool`; `NAME:GENRE` in the URL overrides it) and `spells.ts` has one attack per genre. `brandColors.ts` gives well-known skills their own color. Spell times are written for a standard 3.2s turn and converted by `at()`, because turns get shorter as skills are added.
- `glyphData.ts` covers Japanese, Latin with accents, Greek and Cyrillic. Hangul and most simplified Chinese characters are missing and draw as `?`.
- `/api/link` draws one 80-dot-wide button per contact, because GitHub allows only one link per image. Its icons are the `ICONS` table in `links.ts`; an unknown `icon` becomes the globe.
- Animations repeat forever on a per-scene `cycle`; use `during()` to show something for part of it.

### Changes that span files

- **Changing a scene's params, limits or defaults**: the scene's entry in `SCENES` in `public/index.html`, which builds its form, and the parameter tables in both READMEs. The form shows the API's defaults as placeholders, so the two must match.
- **Adding a skill**: a checkbox in `public/index.html`; its genre in `genres.ts`; optionally a color in `brandColors.ts`.
- **Adding an endpoint**: one entry in the table in `api/[scene].ts`, not a new file, and one in `SCENES` in `public/index.html`. Each file in `api/` is a Vercel function and the Hobby plan allows 12 per deployment; going over fails the deployment. `vercel.json` applies the `image/svg+xml` content type and a 1-hour cache to everything under `/api/`.

### Parameter handling

- Repeated parameters use the first value, and empty ones fall back to the scene's default (`handler.ts`).
- Numbers go through `int()` in `scenes.ts`, which clamps them to 0 and the maximum.
- User input never enters the markup: text is drawn as paths, and other values are looked up in tables. Check tables with `hasOwnProperty` or use a `Map`, so that names such as `constructor` are not found.
