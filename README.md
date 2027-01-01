# Shaikh Zeeshan Murshed — Portfolio

[izsk.dev](https://izsk.dev) in English and [izsk.dev/fr](https://izsk.dev/fr) in French.

Portfolio and work archive for Shaikh Zeeshan Murshed, in English and French.

Built with React 19, TypeScript, Vite 8 and Vanilla Extract.

## What is on it

- **Home** introduces Zeeshan and selected work through the Access Studies visual system.
- **About** describes his work and seven problems he fixed, with interactive examples.
- **Projects** is a searchable, filterable index with a detail page for each project.
- **Blog** and **Contact**. The contact form goes through the API, which emails the message.
- **Ask AI** answers questions about my work. Its API is a [separate project](#ask-ai-streaming).

The interface uses a fixed palette of warm bone, ink, ultramarine and acid yellow.

## Run it

```bash
bun install
bun start
```

| Command                                       | What it does                                                                            |
| --------------------------------------------- | --------------------------------------------------------------------------------------- |
| `bun run build`                               | Updates the generated data, checks types, builds the site and writes every page as HTML |
| `bun run preview`                             | Serves the last build                                                                   |
| `bun run test`                                | Runs the tests                                                                          |
| `bun run lint`, `bun run fmt`, `bun run knip` | Linter, formatter, and a search for unused code                                         |

## How it is organized

```text
public/             Portfolio data, resume and images
scripts/            The build, and the scripts that update generated data
src/components/     Components, one folder per feature, with its styles and texts
src/hooks/          Hooks, grouped by feature
src/localization/   Language setup. The texts are next to the components that use them
src/routes/         Pages and their addresses
src/screens/        One file per page
src/services/       Requests
src/stores/         Zustand stores
src/styles/         Theme and shared styles
src/utils/          Everything without React, including the drawings
tests/              Same folders as src
```

To change a project, job or post, see [PORTFOLIO_DATA_GUIDE.md](PORTFOLIO_DATA_GUIDE.md). AI assistants start at [AGENTS.md](AGENTS.md).

## Decisions worth knowing

- **Every page is finished HTML.** `scripts/build-site.mjs` renders each page in both languages, with its title, description, links between languages and structured data, so search engines, link previews and `curl` get all of the text. It also writes `sitemap.xml`, `robots.txt` and `llms.txt`. The browser then takes over the same HTML.
- **A new page** goes in `src/routes/paths.ts` and `AppRoutes.tsx`. The build picks it up from there.
- **The language is in the address**, so each language can be found and shared.
- **Motion respects reduced motion preferences** and does not delay page content.
- **Colours are in one place**, `src/utils/palette.ts`, and `tests/utils/theme.test.ts` checks contrast for the active pairs.

Three small packages of mine are used here: [zsk-react-error](https://github.com/sk-izsk/zsk-react-error), [zsk-react-i18n](https://github.com/sk-izsk/zsk-react-i18n) and [zsk-use-sound](https://github.com/sk-izsk/zsk-use-sound).

## Ask AI streaming

Deploy the backend `/chat/stream` endpoint before deploying this frontend. Production
streaming and usage requests go directly to `https://zsk-ai-resume-api.onrender.com`,
because the existing Netlify rewrite buffers SSE. Override this base URL with
`VITE_ASK_AI_STREAM_URL`. Local development sends same-origin requests to
`/api/ask-ai`; Vite proxies them to `VITE_ASK_AI_STREAM_URL`,
`VITE_ASK_AI_API_URL`, or `http://127.0.0.1:8000`. This works with HTTP or HTTPS
Portless origins without browser CORS overrides. Run the backend on port 8000,
then `bun start` and open the URL printed by Portless. The header shows Unlimited
when the backend reports `rate_limit_enabled: false`, and Usage unavailable if
the usage check fails.

Configure the backend `ALLOWED_ORIGINS` for the frontend origin. Keep model keys on
the backend. Stop preserves partial output; retry resends the original question
without duplicating its user message. Completed messages retain sources and cache
metadata. The frontend uses only the streaming `/chat/stream` endpoint.

Streaming improves time to first visible text; it does not reduce the tokens needed
for a completed answer. Cached suggestions can appear instantly, so use a newly
worded question to observe incremental output. Stop can save remaining generation
when the cancellation reaches the provider.
