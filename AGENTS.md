# Grow & Graphics — standalone app

This is the standalone build. No vendor platform, no AI gateway, no paid
service is needed to run it. It builds and runs with Bun and Vite plus
TanStack Start, and talks to a plain Supabase project.

## Project facts

- Free launch uses zero-priced orders with partial unique indexes per product/contact; draft service prices live separately so launch orders never overwrite them.
- Service claim eligibility is independent of an optional normal price; unpriced free-launch services never display a fabricated price or delivery deadline.
- Final files use private order-deliveries storage and token-authorized downloads; reviews require a persisted download and admin approval before public display.
- Product brief schemas and field configuration are shared between validation and the customer form to keep required details consistent.
- Generation uses token-authorized streaming TanStack routes, a database single-flight lease and durable error state; drafts and ZIP deliverables stay private until admin approval.
- Drafts are generated locally, for free, in `src/lib/local-design.ts`: designs are drawn onto an RGBA buffer and encoded with fast-png, audit reports are rule-based text from the client brief rendered to PDF with pdf-lib. No external service or key is involved.
- Generated raster files are resized with pure JavaScript codecs; reviews require client approval plus final download rather than draft downloads.
- Prices are USD: Logo, Instagram Post and Facebook Banner $4.99, UI/UX Audit $9.99, shown crossed out with FREE for the launch. No Rs. prices anywhere.
- Google review link is `https://g.page/r/CezGoiZtjb_sECE/review` everywhere. The Google link is shown to every client after they submit a review, whatever stars they gave (1 to 5). There is no rating gate on the Google link, and the private feedback box is offered to every client too.
- The verification review ("Verification review, please keep hidden.") is never shown publicly.
- One email everywhere: meet.withmuhammad1@gmail.com. Location: Remote, Rahim Yar Khan, Pakistan.
- Team: Muhammad Usman (Founder and Design Lead), Sami (Brand and Social), Maham (UI and UX and Web), Anza (Content and Growth).
- Payments are paused for the free launch: the payment toggle defaults to OFF and there is no payment key in the code.
- Email is paused-safe: without RESEND_API_KEY nothing is sent and the order flow still works. Sender is meet.withmuhammad1@gmail.com.
- Order page rule: "Save your private order link. There is no account, so this link is the only way back to your order." plus the delivery ETA after Step 2.
- Secrets live only in environment variables, by name. Never hardcode one, and never commit a `.env` file.

## Commands

- `bun install` — install dependencies
- `bun run dev` — local dev server
- `bun run build` — production build (Nitro node-server output in `.output`)
- `bun run test` — full test suite (Vitest)

See README_STANDALONE.md for setup, env vars and deployment.
