# Nexfound Website

This repository powers [nexfound.in](https://nexfound.in), the website for Nexfound, a product engineering studio that builds custom web apps, mobile apps, and internal tools for non-technical founders.

Visitors can use the scope estimator to get a budget range, a timeline, and a suggested first-release scope. The site also explains Nexfound’s milestone-based build process and lets founders submit a project brief or request a tailored plan. Both forms send enquiries through Resend.

## Run locally

Use Node.js 22 and npm. Clone the repository and install the dependencies from the lockfile.

```bash
git clone https://github.com/iamdanishm/nexfound-website.git
cd nexfound-website
npm ci
```

Create a `.env.local` file in the repository root.

```dotenv
RESEND_API_KEY=your_resend_api_key
CONTACT_EMAIL=you@example.com
```

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Server-side Resend credential. The contact route initializes the client when loaded. Use a key authorized to send from the verified `send.nexfound.in` domain to test email delivery. |
| `CONTACT_EMAIL` | Enquiry inbox. Defaults to `hello@nexfound.in`. Set this to a test inbox for local form submissions. |
| `NEXT_PUBLIC_SITE_URL` | Optional base URL for the sitemap and the sitemap link in `robots.txt`. Defaults to `https://nexfound.in`. |

Start the development server and open [http://localhost:3000](http://localhost:3000).

```bash
npm run dev
```

## Where to make changes

The site uses Next.js 15 App Router, React 19, TypeScript, and Tailwind CSS 4.

| Path | What it controls |
| --- | --- |
| [`src/app/(site)/page.tsx`](src/app/%28site%29/page.tsx) | Homepage layout and section order. |
| [`src/app/_components/`](src/app/_components/) | Homepage sections, including the scope estimator, pricing, and project brief form. |
| [`src/lib/scope-pricing.ts`](src/lib/scope-pricing.ts) | Estimator rules for budget ranges, timelines, and suggested first-release features. |
| [`src/app/api/contact/`](src/app/api/contact/) | `POST /api/contact`, Resend delivery, and the email template. |
| [`src/app/(site)/globals.css`](src/app/%28site%29/globals.css) | Global styles. |
| [`src/app/layout.tsx`](src/app/layout.tsx) | Root layout, font, and site metadata. |

## Check and preview

```bash
npm run lint
npm run build
npm start
```

Run `npm start` after a successful build to serve the production build locally.
