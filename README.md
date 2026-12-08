# PixelCraft Web Studio

A premium, light-theme portfolio and web studio website built with Next.js App Router, React and TypeScript.

## Features
- Responsive personal + agency portfolio
- Animated reveal effects and interactive project filters
- Services, process, portfolio, pricing and contact sections
- Contact API route with optional Resend email delivery
- SEO metadata and Open Graph basics
- Reduced-motion accessibility support

## Requirements
- Node.js 20.9+
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Configure the contact form
The form API is implemented at `/api/contact`. For email delivery, create a Resend account and set these environment variables in `.env.local` or Render:

```env
RESEND_API_KEY=re_xxxxxxxxx
CONTACT_TO=you@example.com
CONTACT_FROM=PixelCraft Website <verified-sender@yourdomain.com>
NEXT_PUBLIC_EMAIL=you@example.com
NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210
```

`CONTACT_FROM` must be a sender/domain verified with Resend. If email delivery is not configured, the API returns a clear setup message and the page still offers direct email and WhatsApp links.

## Deploy to Render
1. Push this folder to a GitHub repository.
2. In Render, choose **New + → Web Service** and connect the repository.
3. Runtime: **Node**.
4. Build command: `npm install && npm run build`
5. Start command: `npm start`
6. Add the environment variables above in Render's Environment tab.
7. Deploy.

Render detects the Next.js app as a Node web service. Do not use the Static Site option because the contact API requires a server runtime.

## Before launch
- Replace the demo project links in `app/page.tsx` with final project URLs where needed.
- Set your real email and WhatsApp number in environment variables.
- Review the indicative INR prices and adjust them to your actual packages.
- Add your own domain in `app/layout.tsx` metadataBase after domain setup.
