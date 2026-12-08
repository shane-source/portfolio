# Freelance Web Developer Portfolio (Next.js + Tailwind CSS)

A client-acquisition website. Almost everything you will want to change lives in one file:

    src/data/site.js

## Run it on your computer

1. Install Node.js 18.18 or newer (https://nodejs.org).
2. In a terminal, go into this folder:  `cd ~/Desktop/portfolio-nextjs`
3. Install the tools:  `npm install`
4. Start the site:  `npm run dev`
5. Open http://localhost:3000 in your browser.

## Make the contact form work

1. Get a free key at https://web3forms.com (type your email, they send you a key).
2. Copy `.env.example` to `.env.local` and paste the key after `NEXT_PUBLIC_WEB3FORMS_KEY=`.
3. Stop and restart `npm run dev`.

Until the key is added, the form shows a friendly message pointing visitors to email and WhatsApp.

## What to edit first (all in src/data/site.js)

- `site`: your name, brand, domain, email, phone, WhatsApp number, GitHub, LinkedIn
- `pricing`: change the numbers (KES and USD) and features
- `about`: your background and photo (see the comment in src/components/About.js)
- `projects`: add real projects at the top; set `concept: false` and add `liveUrl`
- `testimonials`: leave empty until you have real ones, then add them

## Add a new project

Copy one object in the `projects` array, change the values, save. A card and a case study page
at /work/your-slug are created automatically, and the sitemap updates too.

## Build and deploy

    npm run build
    npm run start      (to test the production version)

Easiest hosting: push the folder to GitHub, then import it at https://vercel.com (free).
Before going live, change `site.url` to your real domain and add a 1200x630 image at
public/og.png (then add `images: ["/og.png"]` in the openGraph block in src/app/layout.js).
After launch, add the site to Google Search Console and create a Google Business Profile
for "Web developer, Nakuru".

## Folder map

    src/app/            pages (home page, case study pages, sitemap, robots.txt)
    src/components/     reusable pieces (Navbar, Button, cards, FAQ, contact form, footer)
    src/data/site.js    all your content

## Analytics (Google Analytics 4)

1. Create a property at https://analytics.google.com and add a Web data stream for your domain.
2. Copy the measurement ID (G-XXXXXXXXXX) into `NEXT_PUBLIC_GA_ID` on your host (and `.env.local` for testing).
3. The site then records page views plus these events: `generate_lead` (quote form sent), `whatsapp_click`,
   `phone_click`, `email_click`, `quote_button_click`, `resume_download`, `social_profile_click`.
4. In Google Analytics, go to Admin > Events and mark `generate_lead` and `whatsapp_click` as key events.
5. Add a short privacy note to the site before launch, because Analytics uses cookies (Kenya Data Protection Act 2019).

## Service pages for search

Five pages under /services/ each target one search, for example "website developer Nairobi" or
"M-Pesa integration Kenya". Edit them in the `landings` list in `src/data/site.js`. They are added to the
sitemap automatically and linked from the footer.
