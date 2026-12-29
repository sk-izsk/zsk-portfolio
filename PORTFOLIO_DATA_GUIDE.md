# Portfolio data

How to change what the site says, for people and for AI assistants. Projects, posts, jobs, skills and contact details are in three files:

```text
public/
├── portfolio-data-common.json            # Ids, links, dates, tags, kinds and addresses
├── portfolio-data-translations-en.json   # English texts
├── portfolio-data-translations-fr.json   # French texts
└── images/prints/                        # Drawings for the clothesline
```

`mergePortfolioData` in `src/services/api.ts` puts them together by `id`. The types are in `src/types/portfolio.ts`.

## Rules for AI assistants

1. **Edit only the files a task needs.** The table below says which. Don't read or change other code first.
2. **Always write both languages.** Every text goes in the English and the French file, with the same `id` and in the same order. Write natural Canadian French, not word for word.
3. **Never make up facts.** No numbers, companies, dates or links that Zeeshan didn't give. Ask when something is missing. Keep an estimate worded as one ("about 40%").
4. **Keep work private.** A project with a `company` gets no `url` or `demo_link`, and names no customer. The official title at SwiftConnect was Software Engineer.
5. **Write short, plain sentences** in the first person, without marketing words.
6. **Never edit generated files:** `public/resume-ai-profile.json`, `src/assets/githubDays.json` and everything in `dist`.
7. **Keep an `id` for good**, and give a new entry the next free number. Never change a `slug` without adding the old one to `oldSlugs`.
8. **Change as little as possible.** Don't reformat or reorder the files.
9. **Finish with `bun run test` and `bun run fmt:check`**, then say which files changed. Don't commit unless asked.

| Task                           | common | en and fr | Something else                                       |
| ------------------------------ | ------ | --------- | ---------------------------------------------------- |
| Add or change a project        | yes    | yes       |                                                      |
| Add or change a post           | yes    | yes       |                                                      |
| Hang a project on the line     | yes    |           | Only for a drawing: `public/images/prints/name.svg`  |
| Add a kind                     | yes    | yes       |                                                      |
| Change a project's address     | yes    |           |                                                      |
| Change skills, bio or services |        | yes       |                                                      |
| Change contact details         | yes    |           |                                                      |
| Replace the resume             |        |           | `public/Zeeshan-Resume.pdf`, with the same name      |
| Add a job                      | yes    | yes       | Code, for the chart on Home. See [below](#add-a-job) |

## Add a project

1. Add an entry to `projectsBase` in the common file:

   ```json
   {
     "id": 900,
     "slug": "test-lamp",
     "print": "letters",
     "url": "https://github.com/sk-izsk/test-lamp",
     "kind": "app",
     "category": "macOS App",
     "tags": ["Swift", "SwiftUI"],
     "publishDate": "2026-12-01"
   }
   ```

2. Add a text with the same `id` to `projects` in **both** language files. Their order there is the order on the page.

   ```json
   {
     "id": 900,
     "title": "Test Lamp: A lamp in the menu bar",
     "excerpt": "One or two sentences on what it does and who it is for.",
     "shortDescription": "A longer text for the window. Can be left out.",
     "highlights": ["One thing worth knowing", "Another one"]
   }
   ```

3. Run `bun run test`. It fails when an entry is missing in one of the files, an address is wrong or used twice, a kind doesn't exist, or a drawing is missing.

No code has to change. The block, its window, its page in both languages, the sitemap, the share tags, `llms.txt` and what Ask AI knows are all made from these files.

| Field              | Where  | Meaning                                                                                                                  |
| ------------------ | ------ | ------------------------------------------------------------------------------------------------------------------------ |
| `slug`             | common | The end of its address, `/projects/access-management`. Small letters, numbers and `-`                                    |
| `oldSlugs`         | common | Addresses it had before                                                                                                  |
| `print`            | common | Hangs it on the clothesline. Left out for projects that don't hang there                                                 |
| `kind`             | common | The `id` of a kind in `projectKinds`. Decides the filter and the colour                                                  |
| `company`          | common | Only on professional work, which has the kind `work`                                                                     |
| `url`, `demo_link` | common | The code and the live version. Both can be left out                                                                      |
| `about_demo`       | common | A demo on the About page that shows this work: `forms`, `library`, `uploads`, `tables`, `sessions`, `emails` or `errors` |
| `category`, `tags` | common | Found by the search. The tags show in the window                                                                         |
| `publishDate`      | common | `2026-12-01`. Shows as the month on personal projects                                                                    |
| `title`            | texts  | `Name: what it is`. The part before the colon is the name                                                                |
| `excerpt`          | texts  | Also the description in search results, so the best length is under 160 characters                                       |
| `highlights`       | texts  | Short points. Markdown works                                                                                             |

### Hang it on the clothesline

The clothesline is in the Fabric theme. In Paper the same sheets are one long folded strip, and nothing else has to be set for it.

Add `"print": "letters"`. The cloth then shows the first letters of the name as a pattern. The line shows professional work first, and otherwise has the order of the page.

For a drawing instead:

1. Save it as `public/images/prints/lamp.svg`. `chat.svg` in that folder is a good example to start from.
2. Set `"print": "lamp"`.

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="1520" height="620" viewBox="0 0 1520 620">
  <path fill="currentColor" d="M610 110H910L1020 370H500Z" />
  <rect fill="currentColor" x="742" y="370" width="36" height="210" />
  <circle fill="var(--cloth)" cx="760" cy="240" r="60" />
</svg>
```

- Keep the first line as it is. Firefox needs the width and height.
- `currentColor` is the ink and `var(--cloth)` the colour of the cloth, so the drawing follows every theme. Use no other colours.
- Draw thick lines (13 to 34 wide) and a few simple shapes. The cloth moves, so details get lost.
- Leave the top 60 empty. Paper has a row of holes there.
- No text, photos, logos of other companies, gradients or scripts. The name is printed below the drawing.

### Change its address

Change `slug` and put the old one in `oldSlugs`, for example `"oldSlugs": ["leases"]`. Old links then lead to the new address. Nothing warns you when the old one is forgotten.

## Add a post

The same steps, with `blogBase` in the common file and `blog` in the language files. A post has no `slug` or `print`. Its `url` is the article on Hashnode, and `url` and `publishDate` are required.

## Add a kind

1. Add it to `projectKinds` or `blogKinds` in the common file, with a `colour` from 0 to 5. Those are the six block colours, and each theme has its own. Two kinds may share one.
2. Add its `name` with the same `id` in **both** language files, in the same order.

`work` has to stay: it decides which projects are listed under "At work". Use an existing kind when one fits.

## Add a job

The About page, the AI profile and `llms.txt` need only data: `experienceBase` in the common file and `experience` in both language files. Months are written as `2026-03`, and a job without `to` is still going on.

The chart on Home names only the longest jobs, and that part is code: `HOME_JOBS` in `src/utils/homeDays.ts`, the names in `src/hooks/home/useHomeScene.ts`, and the sentence `jobs.body` in `src/components/home/localization/`. Leave them alone for a short job.

## Texts in code

Titles, buttons and the descriptions for search engines are in the `localization` folder of each part of the site, for example `src/components/home/localization/en.ts` and `fr.ts`. Change both.

## Generated data

`bun run build` updates these by itself:

- `public/resume-ai-profile.json`, which Ask AI answers from. It is made from the common and English files.
- The days on Home, from GitHub (`bun run sync:github`). A workflow builds the site every day to keep them current.

French text has a non-breaking space before `:`, `?` and `!`, so a line never starts with one of them.
