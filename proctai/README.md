# ProctAI — Marketing Website

Production-grade marketing website for [proctai.in](https://proctai.in), built with Next.js 15, TypeScript, Tailwind CSS v4, and Framer Motion.

## Tech Stack

| | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion |
| Icons | Lucide React |
| Forms | React Hook Form + Zod |
| Email | Resend |
| Fonts | Playfair Display + Inter |

## Project Structure

```
app/                    ← Next.js App Router
  api/contact/          ← Lead capture API (Resend)
  api/demo-request/     ← Demo booking API
components/
  common/               ← Navbar, Logo, ScrollReveal
  sections/             ← One file per page section (13 sections)
constants/              ← All structured content data
hooks/                  ← Custom React hooks
lib/                    ← Utilities, animations, validations
types/                  ← TypeScript interfaces
actions/                ← Server actions
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env.local
```

Fill in the required values in `.env.local`:

- `RESEND_API_KEY` — Get from [resend.com](https://resend.com)
- `PROCTAI_EMAIL` — Your email to receive lead notifications
- `RESEND_FROM_EMAIL` — Verified sending domain in Resend
- `NEXT_PUBLIC_GA_ID` — Google Analytics 4 Measurement ID
- `NEXT_PUBLIC_CLARITY_ID` — Microsoft Clarity Project ID

### 3. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Build for production

```bash
npm run build
npm run start
```

## Adding the Real ProctAI Logo

A finalized ProctAI logo will be supplied separately.

To add it:

1. Place the file in `/public/` (e.g., `logo.svg`, `logo.png`, or `logo.webp`)
2. Update the `Logo` component usage anywhere in the codebase:

```tsx
// In Navbar.tsx, FooterSection.tsx, etc.
<Logo src="/logo.svg" />
```

The `Logo` component in [`components/common/Logo.tsx`](components/common/Logo.tsx) accepts SVG, PNG, and WebP.

## Replacing Placeholder Screenshots

Every product UI mockup is built as inline JSX — easily replaceable with actual ProctAI screenshots.

To replace:

1. Add screenshot to `/public/screenshots/`
2. Replace the JSX mock component with:

```tsx
import Image from "next/image";

<Image
  src="/screenshots/exam-creation.png"
  alt="ProctAI Exam Creation"
  width={800}
  height={500}
  className="rounded-xl shadow-lg"
  priority
/>
```

## Environment Variables Reference

| Variable | Required | Description |
|---|---|---|
| `RESEND_API_KEY` | ✅ | Resend API key for email delivery |
| `PROCTAI_EMAIL` | ✅ | Destination email for leads |
| `RESEND_FROM_EMAIL` | ✅ | Verified "From" email address |
| `NEXT_PUBLIC_APP_URL` | ✅ | Full URL of the app (for API calls) |
| `NEXT_PUBLIC_GA_ID` | Optional | Google Analytics 4 ID |
| `NEXT_PUBLIC_CLARITY_ID` | Optional | Microsoft Clarity ID |

## Future Integration Points

The codebase is structured for seamless expansion:

- **Database**: Add Prisma to [`app/api/contact/route.ts`](app/api/contact/route.ts) — `saveLead()` is already stubbed
- **CRM**: Add webhook call inside `saveLead()` function
- **Calendar Booking**: Integrate Calendly/Cal.com in [`app/api/demo-request/route.ts`](app/api/demo-request/route.ts)
- **Analytics Events**: Add `gtag()` calls to form submission in [`actions/contact.ts`](actions/contact.ts)
- **Blog/CMS**: Add `app/blog/` with MDX or a headless CMS connection
