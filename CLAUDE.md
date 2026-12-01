# Clear Calm Home: project notes for Claude

This file is read automatically by Claude Code at the start of every session. It carries over everything decided while the site was first built, so a new person (and a new Claude) can pick up without the original conversation.

## What this is

The website for **Clear Calm Home** (clearcalmhome.com), a one-woman home decluttering business in the UK. It should feel premium, calm and design-led, like a quiet interiors magazine, never like a cleaning company or a cluttered small-business site.

- Live preview (for showing people): https://clearcalmhome.vercel.app
- Domain: clearcalmhome.com, bought and registered at Cloudflare. **Not connected yet, on purpose** (see "Going live").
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

1. **Real details:** owner name, area, phone, prices, the About story, real testimonials (the current ones are placeholders).
2. **Philosophy wording:** the "It's not about tidying" section on the home page is being rewritten by the family.
3. **Photos:** every photo is a free Unsplash stand-in, listed in `images` in `content/site.ts`. Replace them with her own photos when possible; put files in `public/photos/` and use paths like `/photos/hero.jpg`.
   - The before/after slider currently uses **one** photo, darkened with a CSS filter (`toneBefore` in `app/page.tsx`). When a real before/after pair from the same spot exists, use both photos and remove `toneBefore`.
   - **A new homepage hero photo still needs choosing.** The current one looks a bit ordinary. The options are shown side by side in `docs/hero-photo-options-1.jpg` (current photo, then A–C) and `docs/hero-photo-options-2.jpg` (D–I). Show these to the owner, then put the chosen ID in `images.hero`. Shortlisted Unsplash IDs (use with the `unsplash()` helper):
     - A `1728649060658-8e64dccf2711` (bright period room, sash windows, dark fireplace)
     - B `1728649054288-61f332ee389b`
     - C `1721062754942-8453d9c66f97`
     - D `1665249934445-1de680641f50` (sunlit lived-in living room)
     - E `1627042493632-fa4d12ff3b01` (cushion and stoneware jug)
     - F `1773098587057-eea07f18aa8b`
     - G `1753918525893-c8f2098abd0a`
     - H `1589816627974-0b199e9464b7`
     - I `1581392766328-fb75f336149c`
4. **WhatsApp:** put her number in `site.whatsapp`, digits only in international format (e.g. `447700900123`). Until then the button opens WhatsApp without a recipient.
5. **Enquiry form delivery:** the form is in demo mode (it says thank you but sends nothing). Go to web3forms.com, enter the email address enquiries should go to, and paste the free access key it emails into `site.formAccessKey`. Then send a test enquiry on the live site.
6. **Instagram:** `@clearcalmhome` is a suggested handle and isn't claimed yet. Update `site.instagram` and `site.instagramHandle` if a different one is used.
7. **Email:** `hello@clearcalmhome.com` only works once email is set up on the domain (for example Cloudflare Email Routing to forward it to a personal inbox).

## Hosting and deploying

- Hosted on Vercel: project `clearcalmhome` in the **Casa Social** team (`casa-social1`), owned by her brother.
- The code is at github.com/djmose/clearcalmhome, connected to Vercel, so **every push to the `main` branch updates the live preview automatically**. No Vercel login is needed for normal edits.
- **The GitHub repository must stay public** for pushes from collaborators who aren't on the Vercel team (e.g. `Hanmo-cloud-hub`) to deploy. While it was private, Vercel blocked those pushes. Nothing secret belongs in this repo. If it's ever made private again, collaborators' pushes will be blocked until they're added to the Vercel team.
- Manual deploy (only for someone logged in to that Vercel team): `npx vercel deploy --prod --scope casa-social1`.

## Going live (don't do this until asked)

The domain is already added to the Vercel project but its DNS isn't pointed there yet. **Don't change DNS and don't remove the domain from Vercel unless the owner explicitly asks.** When it's time, add these two records in Cloudflare, both set to **DNS only** (grey cloud):

- `A` record, name `@`, value `76.76.21.21`
- `CNAME` record, name `www`, value `cname.vercel-dns.com`

Vercel then issues the HTTPS certificate by itself within a few minutes.

## Working style

The people running this aren't developers. Explain changes in plain English, show the result (a screenshot or the live link), and ask before anything that goes public or costs money.
