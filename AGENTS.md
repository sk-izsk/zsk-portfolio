# Instructions for AI assistants

Codex reads this file by itself, and `CLAUDE.md` includes it for Claude. Put rules for both here.

## Changing content

Projects, posts, jobs and skills live in the three `public/portfolio-data-*.json` files. Before you add or change one, read [PORTFOLIO_DATA_GUIDE.md](PORTFOLIO_DATA_GUIDE.md) and follow its rules for AI assistants. It says which files each task needs, so there is no need to search the code.

## Checks

Run `bun run test`, `bun run lint` and `bun run fmt:check` before you say that something is done. After a change in the code, also run `bun run knip` and `bun run build`.
