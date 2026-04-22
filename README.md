# Accredian Enterprise — Landing Page Clone

A production-quality partial clone of [enterprise.accredian.com](https://enterprise.accredian.com/), built with Next.js 16 (App Router), Tailwind CSS v4, and Framer Motion.

---

## Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Architecture

```
app/
├── api/
│   └── leads/
│       └── route.ts          # POST /api/leads — lead capture endpoint
├── components/
│   ├── Navbar.tsx            # Sticky navbar with active section tracking
│   ├── Hero.tsx              # Hero section with enquiry modal + form validation
│   ├── Stats.tsx             # Impact metrics cards
│   ├── Partnerships.tsx      # Enterprise partner logos grid
│   ├── DomainCards.tsx       # Domain expertise grid cards
│   ├── Timeline.tsx          # Accredian Edge — horizontal step timeline
│   ├── CourseCards.tsx       # Course segmentation cards
│   ├── Audience.tsx          # Who Should Join section
│   ├── CATFramework.tsx      # CAT (Concept → Application → Tools) flow
│   ├── FAQ.tsx               # Categorized FAQ accordion
│   ├── Testimonials.tsx      # Partner testimonials carousel
│   ├── CTA.tsx               # Contact CTA banner with modal
│   └── Footer.tsx            # Footer with links, social, contact info
├── lib/
│   └── constants.ts          # All data arrays — single source of truth
├── globals.css               # Tailwind v4 + smooth scroll + custom scrollbar
├── layout.tsx                # Root layout with metadata
└── page.tsx                  # Single-page composition — imports all sections
```

### Key design decisions

- **Single-page app with smooth scroll**: All sections on one page; Navbar tracks the active section using scroll position logic.
- **Data-first components**: Every section reads from `lib/constants.ts`. Changing content requires editing only one file.
- **Client components only where needed**: Navbar, Hero, FAQ, Testimonials, CTA use `"use client"` for interactivity; everything else is implicitly server-renderable.
- **Framer Motion**: Used for scroll-triggered entrance animations (`whileInView`), hover lift effects, and carousel transitions. All animations use `once: true` to avoid re-triggering.
- **API Route**: `/api/leads` (POST) validates input server-side (name, email, phone), generates a UUID, and logs the lead. In production, replace the `console.log` with a DB write or CRM webhook.

---

## AI Usage

Claude (claude-sonnet-4-6) was used as the primary engineering assistant for this project:

- **Component scaffolding**: Generated all 13 components from the product spec in a single session with no template copying.
- **Data modeling**: Suggested the `constants.ts` separation to avoid prop drilling and make content easily maintainable.
- **Animation patterns**: Advised on `whileInView` + `viewport: { once: true }` for performant scroll animations.
- **Form validation**: Implemented client-side regex validation with `errors` state and server-side re-validation in the API route.
- **Responsive layout**: Tailwind breakpoints (`sm:`, `lg:`) applied systematically — mobile-first grid to horizontal layout transitions.

---

## Potential Improvements

1. **Database integration**: Connect `/api/leads` to PostgreSQL (via Prisma) or send to a CRM like HubSpot/Salesforce.
2. **Email notifications**: Use Resend or Nodemailer to send confirmation emails on lead capture.
3. **Real partner logos**: Replace gradient-initial blocks with actual SVG/PNG logos using `next/image`.
4. **Analytics**: Add Vercel Analytics or PostHog for section engagement tracking.
5. **CMS integration**: Move `constants.ts` data to Sanity or Contentful for non-developer content editing.
6. **A11y audit**: Add `aria-*` labels to all interactive elements; run `axe` in CI.
7. **i18n**: Add `next-intl` for multi-language support.
8. **Rate limiting**: Add `@upstash/ratelimit` on the `/api/leads` route to prevent spam.
9. **Image optimization**: Add hero illustrations using `next/image` with blur placeholders.
10. **Testing**: Add Playwright E2E tests for the enquiry form flow and FAQ accordion behavior.

---

## Deployment (Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

The project is Vercel-ready out of the box — no additional configuration required.
