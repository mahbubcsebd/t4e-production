# Task for Gemini: Italian (it) tutorials, part 1 of 2

Do NOT commit or push. Claude does the rest of `it` in parallel; stay inside the files listed here.

## Context
- Language `it` (Italian) is nearly done. Dictionary, What's New, customers, showcase, app copy and wiring are finished.
- Left: 4 blog posts and 13 tutorials. Claude takes 4 blogs + 2 tutorials. **You take the 11 tutorials below.**
- Follow `.claude/skills/site-translation/SKILL.md` and `references/` (glossary.md, style.md `it` section).

## Your files (create these 11 in `content/tutorials/it/`, same file names as `content/tutorials/en/`)
1. add-co-developers-and-collaborators.md
2. build-an-application-from-intent-in-think4ever.md
3. design-in-think-code-in-codex.md
4. how-to-design-in-think.md
5. how-to-use-the-marketplace.md
6. make-vibe-coded-applications-production-ready.md
7. move-your-anything-app-to-think4ever.md
8. move-your-emergent-app-to-think4ever.md
9. move-your-rocket-app-to-think4ever.md
10. post-quantum-security-migration.md
11. turn-existing-code-into-a-living-blueprint.md

## NOT yours (Claude does these, do not create or edit)
- `content/tutorials/it/design-artifacts-guide.md`
- `content/tutorials/it/move-your-lovable-app-to-think4ever.md`
- `content/blog/it/*` (all)
- Any shared file: `lib/**`, `dictionaries/**`, `content/whats-new/**`, `context/**`, `lib/i18n/config.js`, `HANDOFF.md`, `public/llms.txt`. Claude sets `enabled: true` and runs the build at the end.

## Italian style (match the existing it files)
- Formal **Lei**: "Colleghi", "il suo progetto" (lowercase "suo"/"sua"). Headings: sentence case.
- Quotes « » . Dates in prose: "10 dicembre 2026". Numbers: 1.000,50. Keep `$` prices as in English.
- Tutorials frontmatter: translate `title`, `seoTitle` (max 60 chars), `description` (120-160 chars), `readTime` ("10 min di lettura"), `category`. Copy `date` (ISO), `author`, `image`, `hideThumbnail`, `unlisted` unchanged.
- Keep all HTML tags, classes, attributes, image paths, URLs, code, `{placeholders}` byte-identical. Translate text between tags and image `alt`/`title`.
- Internal links: use `/it/tutorials/...` and `/it/blog/...` (all will exist). Never link to `/en/`.
- Buttons the reader clicks in the English app UI stay English (e.g. **Upload a ZIP**); add Italian in parentheses once if useful.
- Terms: keep in English: Think4Ever, Think MCP, living blueprint (lowercase in Italian running text), Developer Agent, Sidekick, Gap Analysis, Production Hardening, MCP, API, ZIP. Use: crediti, workspace, progetto/progetti, codebase, blueprint, hardening, agente di codifica, intento, flusso di lavoro, regole di business.
- Look at `dictionaries/it.json` and `content/blog/it/*.md` for wording already chosen. Reuse it.

## Special rules (from the client zip v4, Dec 10 2026)
- Rocket tutorial: always write **"Rocket.new"** (never "Rocket" alone). Title/H1: "Come: spostare la propria app Rocket.new su Think4Ever". seoTitle: "Rocket.new chiude: come spostare la sua app Rocket.new su Think4Ever". Description starts "Rocket.new chiude il 31 dicembre 2026. Esporti il suo codice Rocket.new, ...". Overview first sentence: "Rocket.new chiude il 31 dicembre 2026."
- Anything tutorial: H1 unchanged in meaning ("Come: spostare la propria app Anything su Think4Ever"). seoTitle: "Anything chiude: come spostare la sua app Anything (ex Create) su Think4Ever". Description starts "Anything (ex Create) chiude. Porti su Think4Ever la sua app Anything: ...".
- Lovable/Emergent/Rocket product names stay as is.

## Workflow
- One file at a time, then run: `npm run i18n:check -- it` (look only at your files; blog and Claude's files will still be listed as missing until Claude finishes).
- Never leave English sentences except glossary keep-terms. No machine-dump: reread each file as a native editor.
- Do not touch any file outside `content/tutorials/it/` (your 11 files).
- When all 11 pass, write one line in the chat: "tutorials part 1 done" and list anything uncertain (terms for native review).
