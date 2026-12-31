# SpaceTec Solutions — Next.js website

A responsive multi-page digital-agency website built with Next.js App Router, React, TypeScript, Framer Motion and Lucide icons.

## Run locally

1. Install Node.js 18.17+ (Node 20 LTS recommended).
2. Extract this folder and open it in VS Code.
3. In the project terminal run:

```bash
npm install
npm run dev
```

4. Open http://localhost:3000

## Production build

```bash
npm run build
npm start
```

## Pages

- `/` Home
- `/about` About SpaceTec
- `/services` Services
- `/portfolio` Portfolio
- `/pricing` Pricing
- `/contact` Contact / enquiry form

## Important configuration

Business contact information, service copy and portfolio entries are centralized in `lib/site.ts`.

The enquiry form validates the required fields and opens WhatsApp with a pre-filled message. It does not store enquiries in a database or send email automatically. To store leads, connect a backend/API or a form service before launch.

## Before publishing

- Confirm all contact numbers, email addresses, package prices and included items.
- Replace CSS-generated portfolio artwork with approved client screenshots/logos.
- Confirm project links and permissions to display client work.
- Configure a real email/CRM endpoint if enquiries should be stored automatically.
- Add analytics, Search Console verification and any required privacy/cookie pages.
