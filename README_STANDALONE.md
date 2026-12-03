# Grow & Graphics — standalone setup guide

This is the standalone build of the Grow & Graphics studio site and shop.
It runs on standard Vite + TanStack Start with a plain Supabase project.
There is no vendor platform, no AI gateway and no paid service involved.
Drafts are generated locally, for free.

## 1. Run it locally

You need Bun. Then, from this folder:

```sh
bun install
bun run dev
```

Open http://localhost:3000. Build for production with:

```sh
bun run build
```

Run the tests with:

```sh
bun run test
```

## 2. Env vars (names only, no values here)

Create a file called `.env` in this folder. Never commit it and never
share its contents. It needs these vars:

| Var | Where it is used |
| --- | --- |
| `VITE_SUPABASE_URL` | Browser Supabase client (public project URL) |
| `VITE_SUPABASE_ANON_KEY` | Browser Supabase client (public anon key) |
| `SUPABASE_URL` | Server Supabase client (same project URL; falls back to `VITE_SUPABASE_URL`) |
| `SUPABASE_ANON_KEY` | Server-side anon key (falls back to the old `SUPABASE_PUBLISHABLE_KEY` name if you already use that) |
| `SUPABASE_SERVICE_ROLE_KEY` | Server admin client (bypasses RLS; server only, never in the browser) |
| `DATABASE_URL` | Drizzle migrations only (Postgres connection string for your project) |
| `RESEND_API_KEY` | Optional. Resend email. Without it, no email is sent and the order flow still works. |
| `RESEND_FROM` | Optional. Verified sender, defaults to `Grow & Graphics <meet.withmuhammad1@gmail.com>`. |
| `SITE_URL` | Optional. Your live site URL used in emails, e.g. `https://grow-andgraphics.com`. Defaults to a placeholder. |
| `CRON_SECRET` | Optional. Only if you add a cron route later; protects it with a bearer token. |

The old `.env` file that came with the copied code was deleted from this
folder. Make a fresh one with the values from YOUR new Supabase project.

## 3. Point it at a free Supabase project

1. Go to supabase.com and create a free project.
2. In the project dashboard, go to Project Settings > API and copy the
   Project URL and the anon key into your `.env` as `VITE_SUPABASE_URL`,
   `VITE_SUPABASE_ANON_KEY`, `SUPABASE_URL` and `SUPABASE_ANON_KEY`.
   Copy the service role key into `SUPABASE_SERVICE_ROLE_KEY`. Keep the
   service role key secret; it must never appear in browser code.
3. Run the database migrations in `drizzle/migrations` against the new
   project. With the Supabase CLI linked to the project:
   `supabase db push`, or apply the SQL files in order (0000 to 0004)
   in the dashboard SQL editor. This creates the orders, reviews,
   order_drafts, contact_messages and site_settings tables, plus the
   single-flight generation lease and the USD draft prices.
   Update `supabase/config.toml` with your new project ref first.
4. In Storage, create a **private** bucket called `order-deliveries`.
   Drafts and final files live there and are only served through the
   token-authorized download route. Do not make the bucket public.
5. Keep Row Level Security on. The browser client only reads what the
   policies allow; admin work uses the service role key on the server.
6. In Supabase Auth, create the admin user (sign up at `/auth` with
   meet.withmuhammad1@gmail.com) and give that user the `admin` role
   the way the migrations expect, so the admin dashboard works.

## 4. How the free local image generator works

File: `src/lib/local-design.ts`, used by `src/lib/drafts.server.ts`.

There is no AI model and no external call. When a client submits their
brief (Step 2), the server draws the design in code:

- A plain RGBA pixel buffer is filled with vector shapes: background
  gradients, accent blocks, circles and rings.
- Text (business name, tagline, headline, caption) is drawn with a small
  built-in 5x7 bitmap font that lives in the code, so no font files or
  font engine are needed.
- The buffer is encoded to a real PNG with fast-png, then resized to the
  product size with the existing pure-JS codecs and bundled with a JPG
  into a ZIP, exactly like before.

Sizes: logo 1080x1080, Instagram post 1080x1080, Instagram story
1080x1920, Facebook banner 820x312.

Versions 1, 2 and 3 use different layouts and colour palettes (navy and
mint, cream and navy, dark teal and gold), and a hex colour from the
client's brief is used as the accent when they give one. So a
regeneration is never identical to the last draft. The limit is still
3 versions per order: the first draft plus 2 regenerations.

One honest limit: this draws clean, simple, typographic designs. It is
not AI art and it cannot use a reference photo the client uploads. The
reference image is still stored with the order for the studio to look at.
Every draft is checked by the admin before the client ever sees it, and
the client can request changes.

## 5. How the audit PDF works

File: `src/lib/local-design.ts` (`buildLocalAuditReport`) and
`src/lib/drafts.server.ts` (`buildAuditPdf`, pdf-lib).

The report is built from the client brief only (site URL, area to audit,
main goal, problems they noticed, target users). It has the same
headings as before: Summary, What works well, Key issues (ordered by
priority), Quick wins, Recommended next steps. It is clearly labelled a
brief-based assessment, not verified findings: the site was not browsed
or tested, no screenshots were taken, and nothing is claimed that the
brief does not say. The PDF layout is unchanged.

## 6. Deploy it

`bun run build` outputs a Nitro node server in `.output`:

- Run it with `node .output/server/index.mjs` (set the `PORT` env var,
  default 3000, and the env vars from section 2).
- **Netlify:** deploy the `.output` server as a Node function/server.
  Netlify's standard Node runtime can run it; set the env vars in the
  Netlify dashboard under Site settings > Environment variables.
- **Vercel:** deploy as a Node server. Vercel's default serverless
  setup is not a plain long-running Node server, so use a Vercel setup
  that runs a Node server, or any VPS / Node host (Render, Railway,
  Fly.io, a plain VPS) with `node .output/server/index.mjs`.

Whichever host you pick, set the same env vars from section 2 there.
`SITE_URL` must be your real live URL so order emails link to the right
place. The build output is a plain Node server, not a static site and
not a Cloudflare worker.

## 7. Features kept from the Dec 1 code

- 4 free products (Logo $4.99, Instagram Post $4.99, Facebook Banner
  $4.99, UI/UX Audit $9.99, all crossed out with FREE for launch) and
  6 Coming Soon template kits with no price and no buy button.
- 2-step order flow, private order link, admin dashboard, reviews,
  contact form with Messages tab in admin.
- Google review link https://g.page/r/CezGoiZtjb_sECE/review, shown to
  EVERY client after they submit a review, whatever stars they gave
  (1 to 5). There is no rating gate. The private feedback box is also
  offered to every client.
- Verification review hidden, approved reviews publish at once, footer
  with no dead social links, location "Remote, Rahim Yar Khan,
  Pakistan", one email meet.withmuhammad1@gmail.com everywhere, team
  section with Muhammad Usman, Sami, Maham and Anza.
- Free launch refund policy, order page warning "Save your private
  order link. There is no account, so this link is the only way back to
  your order." plus the delivery ETA after Step 2.
- Payments paused: the payment toggle defaults to OFF and there is no
  payment key in the code. Resend email is paused-safe.
