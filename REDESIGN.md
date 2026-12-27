# Redesign plan

## Three ideas

**A. Editorial broadsheet.** Newspaper-style: huge serif headline, hairline rules,
columns, an index of sections. Calm, print-like, very readable.
Weakest point: quiet minimal portfolios are everywhere right now; it risks blending in.

**B. Console.** Terminal aesthetic: monospace everywhere, command-palette navigation,
prompt-style headings. Memorable for engineers.
Weakest point: gimmicky for recruiters, contrast and phone ergonomics get hard, and it
undersells the enterprise-SaaS work.

**C. Drafting sheet ("Blueprint").** The site looks like a clean engineering drawing:
numbered sections (01, 02…), dimension ticks, hairline grid, and a drawing title block
as the footer. Ties to the master's in engineering and to frontend precision, without
being a costume.
Weakest point: can tip into kitsy if the drawing marks get loud; must stay restrained.

## Chosen: C, "Drafting Sheet"

Restrained, not kitsy: one accent, thin lines, lots of white paper. Chosen because it
fits the person (engineer turned frontend engineer), it is unusual without being weird,
and the numbering/title-block device gives every page a shared identity cheaply.

- **Colours:** warm paper white, ink navy (near-black blue), one accent: drafting blue.
  Dark mode: deep navy paper, off-white ink, same accent lifted. All AA contrast.
- **Fonts:** IBM Plex Sans for text, IBM Plex Mono for numbers, labels and nav.
  Both cover English and French.
- **Layout:** left rail on desktop with numbered nav; single column on phone. Sections
  get big numbers (01–05) and hairline rules. No cards with shadows; flat, drawn feel.
- **Navigation:** numbered links (01 Home … 05 Contact), language switch as a small
  EN/FR toggle in the rail. Footer is a title block: name, page, date, "sheet" number.
- **Remembered thing:** the title block footer plus dimension-tick section headers —
  the site reads as a set of drafted sheets, not a website.

## Pages

- **Home:** name and role as the big title of the sheet, availability line, three
  numbered jump links (Work, About, Contact). The old GitHub-dot canvas is dropped.
- **About:** spec-sheet sections — 01 story, 02 experience, 03 skills, 04 services,
  05 education, 06 improvements — each with a mono section number.
- **Projects:** a parts-catalogue index: search + filter chips above a numbered list;
  each project page is a spec sheet. The 3D clothesline is dropped.
- **Blog:** plain numbered table of contents with dates in mono.
- **Contact:** the form styled as a requisition slip; resume link as a stamped chip.
- **404:** "SHEET NOT FOUND" drawn error page.
- **Ask AI:** floating "revision request" panel in accent colour; chat messages as
  annotated notes.

## Checklist

- [x] Phase 0: plan
- [x] Phase 1: frame (colours, fonts, nav, footer, title, transitions)
- [x] Phase 2: Home
- [x] Phase 3: Projects
- [x] Phase 4: Blog (moved ahead; it shares the Projects catalogue pattern)
- [ ] Phase 5: About story and demos
- [ ] Phase 6: Contact, 404
- [ ] Phase 7: Ask AI chat
- [ ] Phase 8: clean up
- [ ] Phase 9: final review, push, draft PR

## Notes

- No browser is available in this environment, so I cannot visually inspect pages at
  the three widths; I rely on the checks and on reading the CSS. Stated per the brief.
- Ask AI live answers could not be tested (server not running on this machine).
- Phase 1: new frame lives in `src/components/frame/` and `src/styles/draft.css`
  (plain CSS variables so dark mode follows the OS). Dropped: the colour themes and
  their script, the click sounds, the keyboard shortcuts, and the canvas page titles —
  pages now show a real `<h1>` with a mono sheet number. The title-block footer shows
  on every page, Home included.
- Phase 2: Home is now `HomeSheet` — the intro, availability chips, three numbered
  jump rows (About, Projects, Contact) and the three services. The GitHub-dot canvas
  story is dropped (allowed); `HomeStory`, its hooks and styles stay unused until
  phase 8.
- Phase 3: Projects is now a numbered catalogue (`ProjectIndex`) with the same
  search/kind filter (still in the URL) and the same window-from-the-address
  behaviour. The 3D clothesline (`ProjectLine`, genie animations) is dropped
  (allowed); the entry dialog got a simple fade (`useDraftDialog`). `ProjectBlocks`
  and the old dialog stay unused until phase 8.
- Phase 4: Blog is the same numbered list (`BlogIndex`) with the search and kind
  filter, and the post window keeps its "Read the post" link. The list styles moved
  to `src/components/blocks/entryIndex.css.ts` so both pages share one drawing.
