# madeleydesignsUI

Open-source React components from [madeleydesignstudio](https://madeleydesignstudio.com): components for software that does real work. Ruled, accessible and quiet in motion. Install with the shadcn CLI and own the code.

Docs and previews: [ui.madeleydesignstudio.com](https://ui.madeleydesignstudio.com)

## Use a component

Add the registry to your `components.json`:

```json
{
  "registries": {
    "@madeleydesigns": "https://ui.madeleydesignstudio.com/r/{name}.json"
  }
}
```

Then add a component:

```bash
bunx shadcn@latest add @madeleydesigns/pipeline
```

Agents can start from [llms.txt](https://ui.madeleydesignstudio.com/llms.txt). Every docs page is also served as Markdown at `/docs/{slug}.md`.

## Work on this repo

The site is Next.js (App Router) running on [vinext](https://github.com/cloudflare/vinext), deployed to Cloudflare Workers.

```bash
bun install
bun run dev        # builds the registry, then starts the dev server
bun run build      # registry + production build
bun run typecheck
bun run deploy     # deploys to Cloudflare Workers
```

Where things live:

- `registry/madeleydesigns/*`: the component source that the CLI installs.
- `registry.json`: the registry manifest. `shadcn build` writes it to `public/r/`, which is generated and not committed.
- `lib/docs.ts`: every docs page, as structured blocks. It renders to HTML and Markdown.
- `lib/site.ts`: the site settings and the component catalogue.
- `components/demos/*`: the live previews on the docs pages.
- `components/site/*`: the site's own UI.

## Licence

MIT
