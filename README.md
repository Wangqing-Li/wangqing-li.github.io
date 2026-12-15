# Kengkeng Li — Portfolio website

Built with [Astro](https://astro.build). Hosted on Vercel (planned).

## How to edit (no coding needed)

| I want to… | Edit this |
|---|---|
| Change a project's text | `src/content/projects/<project>.md` |
| Swap or add images | put files in `public/images/<project>/`, then point to them in the `.md` file, e.g. `![caption](/images/ford/new.jpg)` |
| Change order / show or hide a project | `order:` and `draft:` at the top of the `.md` file |
| Make a project a big row or a small card | `size: feature` or `size: small` |
| Change colours or fonts | `src/styles/global.css` (top of the file) |
| Change the cover text | `src/components/Hero.astro` |
| Change the About section | `src/pages/index.astro` |

Yellow `TBC:` notes inside the project files mark text you still need to confirm.

## Run it locally

```bash
npm install
npm run dev     # opens http://localhost:4321
npm run build   # makes the final site in dist/
```

Or just open this folder in Claude Code and ask, e.g. “make the Ford cover image bigger”.

## Versions

Every milestone is a git commit. `git log --oneline` shows the history.
