# Clear Calm Home: project notes for Claude

This file is read automatically by Claude Code at the start of every session. It carries over everything decided while the site was first built, so a new person (and a new Claude) can pick up without the original conversation.

## What this is

The website for **Clear Calm Home** (clearcalmhome.com), a one-woman home decluttering business in the UK. It should feel premium, calm and design-led, like a quiet interiors magazine, never like a cleaning company or a cluttered small-business site.

- Live preview (for showing people): https://clearcalmhome.vercel.app
- Domain: clearcalmhome.com, registered at Cloudflare (her brother's account). **Live since Dec 2026**: https://clearcalmhome.com (and www.) point at Vercel; the vercel.app address still works.
- Brand board (logo ideas, words, palette, voice): https://clearcalmhome.vercel.app/brand (hidden from search engines).

## How it's built

- Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4.
- `content/site.ts`: **all the words on the site, plus the photo list.** Change wording here, not in the pages. Wrap a word in `*asterisks*` to make it italic.
- `content/links.ts`: builds the WhatsApp link.
- `app/`: pages (`page.tsx` home, `about`, `services`, `contact`, `brand`), `layout.tsx`, `globals.css` (colours, fonts, spacing utilities), `icon.svg` (favicon).
- `components/`: Header, Footer, Logo (three fine-line marks; the doorway arch is the main one), ContactForm, WhatsAppButton (floating, appears after scrolling), BeforeAfter (drag-to-compare slider), FadeIn, ui (Button, Heading, Eyebrow, Container).
- Run locally: `npm install`, then `npm run dev` and open http://localhost:3000. Check `npm run build` passes before deploying.

## Design rules (keep these)

- Colours: white, off-white `#F7F5F2`, charcoal `#2B2B2B`, and sage `#9AA894` as the **only** accent (deeper sage `#5F6D5A` for hover). No other colours.
- Fonts: Cormorant Garamond (light) for headings, Inter (light) for body text.
- Lots of white space, hairline rules, small spaced-out capitals for labels, gentle fade-ins. Sharp, clean and fine: no rounded cards, heavy shadows, gradients or bright buttons.
- Must work on phones: no sideways scrolling, and on the contact page the form comes straight after the intro.

## Copy rules (important)

- Never use the words "mental health", "therapy", "trauma", "depression" or "anxiety".
- Never mention Marie Kondo, KonMari or "spark joy".
- No clinical claims, no guilt-tripping, no shaming people about their homes. The tone is warm, calm, kind and confident.
- Placeholders stay in square brackets until the real detail arrives: `[Owner Name]`, `[Town / Area]`, `From £[X]`, `[Phone]`, `[X] working days`.

## Still to do

1. **Testimonials:** real ones only (`home.testimonials.items`; `show` switches the section on/off). Reviews so far: Liz, London (Single Room Reset), and Mary F. (a job in Ireland, so Hannah asked to leave the place off; kept in full in her words; only "not feel" to "not to feel" and "gamechanger" to "game-changer" fixed). One review sits alone and wider; two or three sit side by side; long quotes get a slightly smaller font. The `detail` (service) label is optional. Never publish invented testimonials. **Pricing:** she charges by the hour, not per job, so each service's `price` is empty (which hides it on the home page and Services page). Her rates (£40/hr weekdays, £45/hr Saturdays, 4-hour minimum session) appear once, quietly, in a "Pricing" panel at the end of "What to expect" on the Services page (`servicesPage.pricing`). She wanted it easy to find but not the first thing people see. For reference, in Nov 2026 other Surrey declutterers charged £40–£45/hr on weekdays with 3–4 hour minimums. Done: the owner's name (Hannah), her About story in her own words (keep her wording), her phone number, and the area she covers ("Surrey and surrounding areas"; she prefers not to name a specific town). She chose `hannah@clearcalmhome.com` as her email address; it is shown on the site but does not work until email is set up on the domain (item 7).
2. **Philosophy wording:** done. The home page section is "It's more than *tidying.*" with her brother's original three lines underneath ("The things around us quietly shape how we feel...", `home.philosophy.paragraphs`): the idea is the why. Hannah's own paragraph ("I won't just come in and tidy up around you...") introduces "Three simple steps" (`home.method.intro`): the method is the how. The previous method intro ("No rules to memorise. No pressure. Just a kind, steady way through.") is kept in `home.method.introSaved` for reuse.
3. **Photos:** every photo is a free Unsplash stand-in, listed in `images` in `content/site.ts`. Replace them with her own photos when possible; put files in `public/photos/` and use paths like `/photos/hero.jpg`.
   - The owner wants the before/after slider to stay where it is (home page, section 6, well below the calm hero photo), not moved to its own page. Her real pairs may be dramatic, so check with her before featuring one.
   - The before/after slider now uses **her own photos** of a family living room (`public/photos/living-room-before-v2.jpg` and `-after-v2.jpg` (renamed when re-edited, so browsers fetch the new copy)). They were cropped so the fireplace lines up, every photo of people in the room (including the children's portrait) is blurred, and all file metadata is removed. Do the same for any future pairs: blur people, strip location data. She has three more pairs (a bedroom, a garden storage box, a playroom); the storage box would also suit the slider, and the other two weren't taken from the same spot.
   - **Homepage hero photo:** the owner chose a kitchen with a wooden island and sunny windows (Unsplash `1764526612515-6b4ab2868a6e`, in `images.hero`; free under the Unsplash License, checked 30 Nov 2026: https://unsplash.com/photos/modern-kitchen-with-island-and-dining-area-LrAvlHZtW-Y). She asked to keep two backups in case she changes her mind; they're commented out just under `hero` in `content/site.ts`:
     - `1556912167-f556f1f39fdf`: light kitchen with island and wooden stools (her second favourite)
     - `1493809842364-78817add7ffb`: the original living room with blue sofa and white TV unit
   - She prefers light, warm, lived-in-but-organised kitchens over living rooms or very busy or cool grey rooms. The older shortlist (living rooms A–I in `docs/hero-photo-options-*.jpg`) was not chosen.
4. **WhatsApp:** done, connected to her mobile (`site.whatsapp: "447758368258"`).
5. **Enquiry form delivery:** done (Dec 2026). `site.formAccessKey` holds Hannah's Web3Forms key; enquiries go to her personal inbox (she chose it directly, rather than via the hannah@ forwarding, in case forwarding ever fails; the address is stored with Web3Forms only, never in this public repo). A test enquiry from the site arrived successfully.
6. **Instagram:** she has reserved `@clearcalmspace` but isn't using it yet, so it's **hidden on purpose** (`site.showInstagram: false`, which removes it from the Contact page and footer). When she's ready, confirm the exact spelling of the handle, then set `showInstagram` to `true`.
7. **Email:** done (Dec 2026). `hannah@clearcalmhome.com` is set up with free Cloudflare Email Routing (in her brother's Cloudflare account), forwarding to her personal inbox; tested and working. Replies currently come from her personal address. Upgrade path if she wants to send as hannah@: a mailbox such as Zoho Mail (free plan), Google Workspace or Microsoft 365, then turn forwarding off (they clash).
8. **Privacy notice:** `/privacy` (wording in `privacy` in `content/site.ts`), linked from the footer and from a short line under the enquiry form. It names Web3Forms (which keeps a copy of form messages for up to 3 years; she can ask them to delete one), her email provider, Vercel and WhatsApp, and says the site uses no tracking cookies. Update it if any of that changes (for example adding analytics, a booking calendar or a newsletter).
9. **Enquiries to Google Sheets (planned, Hannah wants to do this together "next week" from 10 Dec 2026):** chosen approach is free, not Web3Forms' paid Sheets integration. Plan: Hannah creates a Google Sheet in her own Google account; Claude writes a small Google Apps Script (`doPost` that appends a row: date, name, email, phone, reply_by, space, message) for her to paste in and deploy as a web app; the contact form then also posts each enquiry to that web-app URL (keep the Web3Forms email too; reuse the botcheck honeypot). Add a line to the privacy notice that enquiries are also kept in a private Google Sheet. She'll add her own columns (Called back?, Booked?, Notes). Meanwhile she may set up a Gmail filter to label website enquiries.
10. **ICO data protection fee:** Hannah to do the "Do I need to pay?" check at ico.org.uk (advised within a week or two).
11. **Going live:** done (14 Dec 2026). Checked: both addresses load over HTTPS, http redirects to https, all pages and photos load, no placeholders, email MX records intact, live test enquiry sent. Follow-ups done: www.clearcalmhome.com redirects to clearcalmhome.com (in `next.config.ts`), Cloudflare is named in the privacy notice (it forwards hannah@ emails), and `app/sitemap.ts` and `app/robots.ts` exist (the brand board is excluded). Still worth doing: add the site to Google Search Console and submit the sitemap.

## Hosting and deploying

- Hosted on Vercel: project `clearcalmhome` in the **Casa Social** team (`casa-social1`), owned by her brother.
- The code is at github.com/djmose/clearcalmhome, connected to Vercel, so **every push to the `main` branch updates the live preview automatically**. No Vercel login is needed for normal edits.
- **The GitHub repository must stay public** for pushes from collaborators who aren't on the Vercel team (e.g. `Hanmo-cloud-hub`) to deploy. While it was private, Vercel blocked those pushes. Nothing secret belongs in this repo. If it's ever made private again, collaborators' pushes will be blocked until they're added to the Vercel team.
- Manual deploy (only for someone logged in to that Vercel team): `npx vercel deploy --prod --scope casa-social1`.

## Going live (done Dec 2026)

The domain is already added to the Vercel project but its DNS isn't pointed there yet. **Don't change DNS and don't remove the domain from Vercel unless the owner explicitly asks.** When it's time, add these two records in Cloudflare, both set to **DNS only** (grey cloud):

- `A` record, name `@`, value `76.76.21.21`
- `CNAME` record, name `www`, value `cname.vercel-dns.com`

Vercel then issues the HTTPS certificate by itself within a few minutes.

## Working style

The people running this aren't developers. Explain changes in plain English, show the result (a screenshot or the live link), and ask before anything that goes public or costs money.
