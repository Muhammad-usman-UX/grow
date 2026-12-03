# Grow & Graphics — standalone app

Design studio website and online shop: brand identity, websites and social
design, plus design templates. A client picks a design, gives the details,
and gets a draft to review. Free launch: every service is free for now.

This is the standalone build. It runs on standard Vite + TanStack Start
with a plain Supabase project. No vendor platform, no AI gateway and no
paid service is needed. Drafts are generated locally, for free: designs are
drawn in code and audit reports are built from the client brief.

## Development

You need Bun (or Node.js 20+ with npm). Then:

```sh
bun install
bun run dev
```

Build for production:

```sh
bun run build
```

Run the tests:

```sh
bun run test
```

See **README_STANDALONE.md** for the full setup guide: the env vars you
need, how to point the app at a free Supabase project, how the local draft
generator works, and how to deploy it.
