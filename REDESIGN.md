# Redesign plan

## Three ideas

**A. Editorial broadsheet.** Newspaper-style: huge serif headline, hairline rules,
columns, an index of sections. Calm, print-like, very readable.
Weakest point: quiet minimal portfolios are everywhere right now; it risks blending in.

**B. Console.** Terminal aesthetic: monospace everywhere, command-palette navigation,
prompt-style headings. Memorable for engineers.
Weakest point: gimmicky for recruiters, hard to read on phones, and it undersells the
enterprise-SaaS work.

**C. Drafting sheet ("Blueprint").** The site looks like a clean engineering drawing:
numbered sections (01, 02…), hairline grid, and a drawing title block as the footer.
Ties to the master's in engineering and to frontend precision, without being a costume.
Weakest point: can tip into kitsy if the drawing marks get loud; must stay restrained.

## Chosen: C, "Drafting Sheet"

Restrained, not kitsy: one accent, thin lines, lots of white paper. Chosen because it
fits the person (engineer turned frontend engineer), it is unusual without being weird,
and the numbering/title-block device gives every page a shared identity cheaply.

- **Colours:** warm paper white, ink navy, one accent: drafting blue. Dark mode: deep
  navy paper, off-white ink, same accent lifted. All AA contrast.
- **Fonts:** IBM Plex Sans for text, IBM Plex Mono for numbers, labels and nav.
- **Layout:** left rail on desktop with numbered nav; single column on phone. Sections
  get big numbers (01–05) and hairline rules. Flat, drawn feel; no shadowed cards.
- **Navigation:** numbered links (01 Home … 05 Contact), EN/FR switch in the rail.
  Footer is a title block: name, page, date, "sheet" number.
- **Remembered thing:** the title block footer plus numbered section headers — the
  site reads as a set of drafted sheets, not a website.

## Pages

- **Home:** name and role as the big title, availability line, three numbered jump
  links. The old GitHub-dot canvas is dropped.- **About:** spec-sheet clauses — 01 the fix demos, 02 work, 03 skills, 04 services,
  05 education, 06 improvements — each with a mono section number.
- **Projects:** a parts-catalogue index: search + filter chips above a numbered list;
  each project page is a spec sheet. The 3D clothesline is dropped.
- **Blog:** plain numbered table of contents with dates in mono.
- **Contact:** the form styled as a requisition slip; resume link as a stamped chip.
- **404:** "SHEET NOT FOUND" drawn error page.
- **Ask AI:** floating "revision request" panel in accent colour; messages as notes.

## Checklist

- [x] Phase 0: plan
- [x] Phase 1: frame (colours, fonts, nav, footer, title, transitions)
- [x] Phase 2: Home
- [x] Phase 3: Projects
- [x] Phase 4: Blog (moved ahead; it shares the Projects catalogue pattern)
- [x] Phase 5: About story and demos
- [ ] Phase 6: Contact, 404
- [ ] Phase 7: Ask AI chat
- [ ] Phase 8: clean up
- [ ] Phase 9: final review, push, draft PR

## Notes

- No browser is available in this environment, so I cannot visually inspect pages at
  the three widths; I rely on the checks and on reading the CSS. Stated per the brief.
- Ask AI live answers could not be tested (server not running on this machine).
- Phase 1: the frame lives in `src/components/frame/` and `src/styles/draft.css`
  (plain CSS variables; dark mode follows the OS). Dropped: colour themes and their
  script, click sounds, keyboard shortcuts, canvas page titles — pages show a real
  `<h1>` with a mono sheet number, and the title-block footer on every page.
- Phase 2: Home is `HomeSheet`: intro, availability chips, three numbered jump rows,
  the services. The GitHub-dot canvas is dropped (allowed); its code stays until 8.
- Phase 3: Projects is a numbered catalogue (`ProjectIndex`); the search/kind filter
  stays in the URL, and the window still follows the address. The 3D clothesline and
  genie animations are dropped (allowed); the dialog got a simple fade.
- Phase 4: Blog is the same numbered list (`BlogIndex`); the post window keeps its
  "Read the post" link. List styles live in `src/components/blocks/entryIndex.css.ts`.
- Phase 5: About is numbered clauses (01 the seven fix demos, 02 work, 03 skills,
  04 services, 05 education, 06 improvements) via a shared `AboutSection`. The demos
  keep their working internals; their shell got the new look.
- Old design pieces (topBar, footer, pageTitle, HomeStory, ProjectLine/Blocks, theme
  store, sounds) stay in place, unused, until phase 8 removes them.
