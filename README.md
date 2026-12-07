# Portfolio (Next.js 16, React 19)

A one-page portfolio. Your name is drawn as thousands of points that scatter when the cursor runs through them, on cream paper with cocoa ink. Below that: a project index that opens on click, an about section and a contact form.

Hand-built with plain CSS modules, no UI kit, no template.

---

## 1. Run it on your laptop

You need Node.js 20.9 or newer (`node -v` to check). Get it from https://nodejs.org (LTS).

```bash
cd portfolio
npm install
npm run dev
```

Open http://localhost:3000.

## 2. Make it yours

Everything you'll edit is in **`content/site.ts`**:

1. Search for `EDIT` and replace every placeholder (Assigent description, years, university, email, GitHub, LinkedIn, domain).
2. Put the public version of your resume at `public/Maldika-Resume.pdf` (no phone number, home address or visa details). It's linked from the top nav and the footer.

Colours live at the top of `components/signal/Signal.module.css` as CSS variables (`--paper`, `--ink`, `--madder`, `--mist`, `--slate`). The particle colours are in `components/signal/ParticleName.tsx`.

## 3. Put the code on GitHub

```bash
git init
git add .
git commit -m "Portfolio"
```

Create an empty repo on github.com (no README), then:

```bash
git remote add origin https://github.com/<you>/portfolio.git
git branch -M main
git push -u origin main
```

`.gitignore` already keeps `.env*`, `node_modules` and build output out of the repo.

## 4. Deploy on Vercel (free, easiest for Next.js)

1. Sign in at https://vercel.com with GitHub.
2. **Add New → Project →** import the `portfolio` repo. Framework is detected as Next.js. Keep defaults.
3. Click **Deploy**. You get a URL like `portfolio-xyz.vercel.app` in about a minute.
4. Every `git push` to `main` redeploys automatically. Pull requests get preview URLs.

### Turn on the contact form email (optional)

Without this, messages are only written to the server logs (Vercel → Project → Logs).

1. Make a free account at https://resend.com and create an API key.
2. In Vercel → Project → **Settings → Environment Variables** add:
   - `RESEND_API_KEY` = your key
   - `CONTACT_TO_EMAIL` = where you want messages to land
   - `CONTACT_FROM_EMAIL` = `Portfolio <onboarding@resend.dev>` for testing, or an address on a domain you've verified in Resend
3. Redeploy (Deployments → ⋯ → Redeploy).

For local testing copy `.env.example` to `.env.local` and fill it in. Never commit that file.

## 5. Custom domain

1. Buy one (Cloudflare Registrar, Porkbun or Namecheap; `.dev`, `.me`, `.com`).
2. Vercel → Project → **Settings → Domains →** add `yourname.dev`.
3. Vercel shows the DNS records to add (usually an `A` record for the root and a `CNAME` for `www`). Add them at your registrar.
4. HTTPS certificates are issued automatically once DNS resolves (minutes to a few hours).
5. Update `url` in `content/site.ts` to the new domain and push.

## 6. After launch checklist

- [ ] Every `EDIT` in `content/site.ts` is gone (`grep -rn EDIT content/`)
- [ ] Send yourself a message through the form
- [ ] Check https://securityheaders.com with your domain, should score A or A+
- [ ] Run Lighthouse in Chrome DevTools on mobile
- [ ] Turn on GitHub **Dependabot alerts** (repo → Settings → Code security)
- [ ] Optional: add the domain to https://hstspreload.org once you're sure HTTPS works on every subdomain

---

## What "secure" means here

- **Strict Content-Security-Policy with a per-request nonce** (`proxy.ts`). Only scripts Next.js itself tags can run, no inline or third-party scripts. No `unsafe-inline` for scripts or styles in production.
- **Security headers** (`next.config.ts`): HSTS, `X-Frame-Options: DENY` (no clickjacking), `nosniff`, strict referrer policy, Permissions-Policy blocking camera/mic/location, COOP. `X-Powered-By` removed.
- **Contact API** (`app/api/contact/route.ts`):
  - Validates every field with Zod (length limits, real email format)
  - Rejects cross-site posts (Origin check), non-JSON bodies and bodies over 10 KB
  - Rate-limited to 3 messages per IP per 10 minutes (`lib/rate-limit.ts`)
  - Honeypot field silently drops bots
  - HTML-escapes everything before it goes into the email
  - API key stays server-side in env vars, never shipped to the browser
- **No `dangerouslySetInnerHTML`**, no user content rendered as HTML anywhere.
- **Fonts self-hosted** via Fontsource, no Google Fonts requests and no third-party tracking.
- External links use `rel="noopener noreferrer"`.

If you later add analytics or embeds, add their domains to the CSP in `proxy.ts` (`script-src`, `connect-src`, `img-src`) or they'll be blocked.

The in-memory rate limiter resets per server instance. That's fine for a portfolio. If you ever get spammed, swap it for Upstash Redis (`@upstash/ratelimit`) or add a Vercel Firewall rule.

## Project map

```
app/
  layout.tsx           root layout, metadata, forces per-request render for CSP nonces
  page.tsx             the homepage
  api/contact/route.ts secure contact endpoint
  robots.ts sitemap.ts icon.svg not-found.tsx
components/
  signal/
    Signal.tsx           the page layout
    Signal.module.css    all the styling and colours
    ParticleName.tsx     the particle name in the hero
    ProjectIndex.tsx     the click-to-open project list
  ContactForm.tsx
content/site.ts          ALL the words
lib/rate-limit.ts
proxy.ts                 CSP nonce
next.config.ts           security headers
```
