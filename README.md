# Emmanuel Chisom — Portfolio

Personal portfolio for **Emmanuel Chisom Osita**, positioned as a **Machine Learning & AI Developer**. The site presents practical ML work, professional background, and a direct way to get in touch.

**Purpose:** Demonstrate problem framing, data work, model evaluation, and software delivery through a clean, recruiter-friendly web presence—not just a list of projects.

**Target audience:** Recruiters, hiring managers, collaborators, and reviewers evaluating ML internship or early-career work (including FlyRank AI Fluency coursework).

**Live site:** [https://portfolio-five-eta-aq9lbjpif1.vercel.app](https://portfolio-five-eta-aq9lbjpif1.vercel.app)

---

## Overview

This portfolio is a single-page home experience with dedicated case-study routes. It includes:

- **Professional profile** — role, claim, about section, and “How I work” principles
- **Skills** — four grouped skill areas (ML, data analysis, Python/tooling, workflow)
- **Experience** — FlyRank AI internship with link to the full case study
- **Certifications** — 20 Anthropic AI Fluency credentials
- **Five project case studies** — FlyRank AI, GridSense, Tank/Logistics Optimization, Customer Segmentation, House Price Prediction
- **Resume** — downloadable PDF summary
- **Contact form** — server-side email delivery via Resend
- **FlyRank AI case study** — featured internship project documenting a client-holdout ML evaluation (Precision@50 baseline vs. logistic regression)

Content is maintained as TypeScript modules rather than a CMS. The site is deployed on Vercel.

---

## Features

| Feature | Description |
| --- | --- |
| Responsive single-page portfolio | Home page with anchored sections (Hero, About, Skills, Experience, Projects, Certifications, Resume, Contact) |
| Sticky navigation | Header stays visible on scroll with section-aware active state on the home page |
| Mobile navigation | Hamburger menu below the `md` breakpoint |
| Project showcase | Five project cards with metrics, tags, and links to case studies or external repos |
| Static case-study pages | Pre-rendered routes at `/work/[slug]` for all five projects |
| Scroll reveal animations | CSS + `IntersectionObserver` reveal on scroll |
| Reduced-motion support | Animations disabled when `prefers-reduced-motion: reduce` |
| Resume download | PDF served from `/resume/chisom-emmanuel-resume.pdf` |
| Contact form | Client form posting to `/api/contact` with validation and status feedback |
| Resend email delivery | Server route sends contact messages via the Resend API |
| SEO metadata | Title, description, Open Graph, and Twitter card metadata |
| Open Graph image | Dynamically generated at `/opengraph-image` |
| Sitemap | `/sitemap.xml` listing home and all case-study URLs |
| robots.txt | `/robots.txt` allowing crawlers with sitemap reference |
| Favicon | `/icon.svg` (EC monogram) |
| Accessibility basics | Skip link, form labels, ARIA feedback, focus-visible styles, touch targets |
| Custom 404 page | Friendly not-found page for invalid routes |

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15.5.23 (App Router) |
| UI | React 19 |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS 3 |
| Components | shadcn/ui (New York style), Radix UI primitives |
| Icons | Lucide React |
| Email | Resend |
| Deployment | Vercel |

**Why these choices**

- **Next.js + React** — Server Components by default, static generation for case studies, built-in routing, metadata API, and API routes in one codebase.
- **TypeScript** — Typed content modules and shared interfaces reduce errors when updating projects and site copy.
- **Tailwind CSS + shadcn/ui** — Fast, consistent, mobile-first styling with accessible primitives.
- **Resend** — Simple server-side email delivery without running a separate mail server.
- **Vercel** — Straightforward deployment for a Next.js App Router project.

---

## Architecture

```mermaid
flowchart TD
    A[User Browser] --> B[Next.js App]
    B --> C[Server-rendered / static pages]
    B --> D[Client components]
    B --> E[Content modules]
    B --> F[Contact form]
    F --> G["/api/contact"]
    G --> H[Resend]
    H --> I[Email inbox]
    G --> F
```

**Separation of concerns**

| Directory | Role |
| --- | --- |
| `content/` | Site copy, projects, skills, experience, certifications (data) |
| `components/` | Presentation (sections, layout, UI, case-study blocks) |
| `app/` | Routing, root layout, metadata, API routes |
| `types/` | Shared TypeScript interfaces |
| `lib/` | Utilities (e.g. `cn()` for class names) |
| `public/` | Static assets (resume PDF, project images) |

There is **no database**, **no CMS**, **no authentication system**, and **no middleware**.

---

## Project Structure

```
Portfolio/
├── app/                    # Routes, layout, metadata, API, global styles
│   ├── page.tsx            # Home page (all sections)
│   ├── layout.tsx          # Root layout, fonts, SEO metadata
│   ├── work/[slug]/        # Case study pages (SSG)
│   ├── api/contact/        # Contact form POST handler
│   ├── robots.ts           # robots.txt
│   ├── sitemap.ts          # sitemap.xml
│   └── opengraph-image.tsx # Dynamic OG image
├── components/
│   ├── layout/             # Header, footer, section wrapper
│   ├── sections/           # Hero, About, Skills, Projects, etc.
│   ├── case-study/         # Case study layout and navigation
│   ├── motion/             # Scroll reveal wrapper
│   ├── media/              # Image/cover components
│   ├── icons/              # Social SVG icons
│   └── ui/                 # shadcn/ui primitives
├── content/                # All editable site content (TypeScript)
├── lib/                    # Shared utilities
├── types/                  # Project and site interfaces
└── public/                 # Resume PDF and project images
```

---

## Getting Started

### Prerequisites

- **Node.js 20** (recommended runtime)
- **npm**

The repository does **not** currently pin a Node version in `package.json` or an `.nvmrc` file. Node 20 is a reasonable choice based on the project's `@types/node` dependency.

### Setup

1. **Clone this repository from GitHub**

   ```bash
   git clone https://github.com/Chisman001/Portfolio.git
   cd Portfolio
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Add your Resend API key to `.env.local` (see [Environment Variables](#environment-variables)).

4. **Run the development server**

   ```bash
   npm run dev
   ```

5. **Open the site**

   Visit [http://localhost:3000](http://localhost:3000).

---

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes (for contact email) | Resend API key for the contact form. Create one at [resend.com/api-keys](https://resend.com/api-keys). |

**Important**

- **Server-side only** — do **not** prefix with `NEXT_PUBLIC_`.
- **Never commit** `.env.local` or real keys to version control (`.env*.local` is gitignored).
- Without this key, the contact API returns a configuration error and messages cannot be sent.

---

## Usage

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server with hot reload |
| `npm run build` | Create an optimized production build |
| `npm start` | Serve the production build locally (run `build` first) |
| `npm run lint` | Run ESLint via Next.js (`next lint`) |
| `npx tsc --noEmit` | Run TypeScript type checking without emitting files |

**Example — production build locally**

```bash
npm run build
npm start
```

---

## Contact Form

### Flow

```
Browser (Contact section)
  → POST /api/contact (JSON: name, email, message)
  → Server-side validation
  → Resend API
  → Email inbox (site owner)
  → JSON response { success, message | error }
  → Success or error UI in the browser
```

### Validation

**Client-side** (`components/sections/contact.tsx`)

- Required name, email, and message
- Email format check
- Length limits: name ≤ 100, email ≤ 254, message ≤ 5000

**Server-side** (`app/api/contact/route.ts`)

- Same validation rules applied before sending
- Invalid JSON → 400
- Missing or invalid fields → 400 with a specific error message

### Security measures (implemented)

- API key read only on the server (`process.env.RESEND_API_KEY`)
- HTML escaping for email body content (`escapeHtml`)
- Generic client-facing error messages (no stack traces or internal details exposed)

### Not implemented

- Rate limiting
- Spam protection / CAPTCHA / honeypot
- Custom verified sending domain (currently uses Resend test sender `onboarding@resend.dev`)

CSRF tokens are not explicitly implemented; the form uses same-origin `fetch` to the API route.

---

## Responsive Design

The site uses a **mobile-first** Tailwind CSS approach.

**Breakpoints in use**

| Breakpoint | Typical use |
| --- | --- |
| Default | Single-column layouts, stacked project cards, mobile hamburger nav |
| `sm` (640px) | Row layouts for buttons and some flex groups |
| `md` (768px) | Desktop navigation, larger typography, side-by-side project cards |
| `lg` (1024px) | Two-column About layout, wider grids |

**Patterns**

- Mobile hamburger navigation (`md:hidden` toggle; desktop nav at `md+`)
- Responsive project cards (`flex-col` → `md:flex-row`)
- Responsive typography (`text-4xl md:text-5xl`, etc.)
- Minimum touch targets (`min-h-11` on buttons and key links)
- Desktop multi-column layouts where content warrants it
- Reduced-motion behavior disables scroll animations and shortens transitions

Formal pixel-perfect viewport testing (e.g. automated screenshots at 375px, 768px, 1440px) was **not** part of the final verification pass.

---

## SEO and Accessibility

### SEO (implemented)

| Feature | Location / route |
| --- | --- |
| Page title & description | `app/layout.tsx` metadata |
| Open Graph tags | `app/layout.tsx` |
| Twitter card | `app/layout.tsx` |
| `metadataBase` | `https://portfolio-five-eta-aq9lbjpif1.vercel.app` |
| Sitemap | `/sitemap.xml` |
| Robots | `/robots.txt` |
| Dynamic OG image | `/opengraph-image` |
| Favicon | `/icon.svg` |

An explicit `<link rel="canonical">` tag is **not** present in rendered HTML; routing relies on `metadataBase`.

### Accessibility (practical implementation)

| Feature | Notes |
| --- | --- |
| `lang="en"` | Set on `<html>` |
| Skip link | “Skip to content” in header |
| Form labels | `Label` + `htmlFor` / `id` on contact fields |
| `aria-live="polite"` | Contact form feedback region |
| `aria-invalid` | Set on fields when validation fails |
| Focus-visible styles | Global `:focus-visible` ring in `globals.css` |
| Reduced motion | CSS and `Reveal` component respect `prefers-reduced-motion` |
| Heading structure | `h1` on home hero; section headings use `h2` / `h3` |
| Touch targets | `min-h-11` on interactive elements |

This reflects a **practical implementation check**, not a claim of WCAG compliance. A full keyboard-only audit and conformance testing were not completed in the final verification pass.

---

## V2 / Final Verification

This project does **not** have a controlled numeric V1→V2 benchmark (no before/after Lighthouse scores, load-time comparisons, or percentage improvements were recorded). The **final iteration** is documented through implementation choices and verification evidence—not fabricated metrics.

### Verified (final verification pass)

| Check | Result |
| --- | --- |
| `npm run build` | Passed (exit code 0) |
| Next.js compile | 15.5.23 — compiled successfully |
| Routes generated | 14 total (home, API, SEO assets, 404, 5 case studies) |
| Case study SSG | 5 routes at `/work/[slug]` |
| `npm run lint` | Passed — no warnings or errors |
| `npx tsc --noEmit` | Passed |
| Home page | HTTP 200 |
| All 5 case studies | HTTP 200 |
| Invalid routes | HTTP 404 |
| Resume PDF | HTTP 200 (`application/pdf`) |
| `/robots.txt`, `/sitemap.xml`, `/opengraph-image`, `/icon.svg` | HTTP 200 |
| Contact API invalid input | HTTP 400 with correct error messages |
| API key exposure | Not present in client bundle (`RESEND_API_KEY` server-side only) |
| Live deployment | [portfolio-five-eta-aq9lbjpif1.vercel.app](https://portfolio-five-eta-aq9lbjpif1.vercel.app) verified |

**Contact API validation tested (no email sent):**

- Invalid JSON → 400
- Empty body → 400
- Invalid email → 400
- Missing name / message → 400

### Not measured

- Lighthouse scores
- Formal Core Web Vitals
- Automated viewport screenshots at 375 / 768 / 1440 px
- Manual keyboard-only walkthrough
- Actual contact email delivery during automated verification
- WCAG conformance
- Numerical V1 vs V2 comparison

Build success alone does **not** mean the site is “performance optimized” in a quantified sense.

### Iteration context (from git history)

Recent work toward the final version included contact form integration, code structure improvements, certificate link fixes, and a **“Harden portfolio for launch”** commit adding SEO files (`robots.ts`, `sitemap.ts`), dynamic OG image, favicon, and improved reduced-motion handling.

---

## Design Decisions

### 1. Content as TypeScript + static case studies

Project and site content live in typed `content/` modules. Case studies are pre-rendered with `generateStaticParams()`.

**Why:** Type safety, version-controlled copy, simple maintenance, no CMS or database overhead, and fast static pages—appropriate for a personal portfolio with a small, known set of projects.

### 2. Server-side contact email

The contact form posts to a Next.js Route Handler that validates input and calls Resend on the server.

**Why:** Keeps the API key off the client, centralizes validation, and separates UI from delivery logic.

### 3. Custom scroll reveal + reduced motion

Reveal animations use CSS transitions and `IntersectionObserver`, with fallbacks when reduced motion is preferred.

**Why:** Avoids a heavy animation library, keeps the bundle lean, and respects accessibility preferences.

### 4. Minimal client component boundary

Most sections are React Server Components. Client components are limited to the header (scroll/menu state), contact form, scroll reveal wrapper, and Radix separator.

**Why:** Less client JavaScript, faster initial render, and alignment with Next.js App Router best practices.

---

## Limitations

These are known constraints of the current implementation—areas for future iteration, not blockers for use:

1. **No automated unit or E2E test suite**
2. **No rate limiting or spam protection** on the contact API
3. **Resend test sender** — emails send from `onboarding@resend.dev`, not a custom verified domain
4. **No formal Lighthouse or Core Web Vitals measurements** recorded
5. **No automated viewport screenshot testing**
6. **Contact success / email delivery** was not exercised in the final automated verification (to avoid sending test emails)
7. **No explicit canonical tag** in rendered HTML
8. **Skills and Certifications** are on the home page but not in the primary header navigation
9. **Production URL is hardcoded** in `layout.tsx`, `robots.ts`, and `sitemap.ts`

---

## AI Transparency

**AI-assisted development:** I used Claude and Cursor as development tools during this project for code exploration, implementation assistance, debugging, documentation, and critique. I remained responsible for product direction, architecture and design decisions, integration choices, testing, and final verification of the deployed result. AI suggestions were reviewed and checked rather than accepted blindly.

The site’s “How I work” section also states that AI is used as a tool for exploration and iteration while maintaining human judgment.

---

## Future Improvements

Realistic next steps based on current limitations:

- Add automated E2E tests (e.g. Playwright) for navigation, case studies, and form validation
- Add rate limiting and spam protection on `/api/contact`
- Configure a verified Resend sending domain
- Run and track Lighthouse / Core Web Vitals on the live deployment
- Add formal visual regression testing at key breakpoints
- Add explicit canonical metadata
- Move shared contact validation to a single schema (e.g. Zod) used by client and server
- Configure a custom domain and centralize site URL configuration

None of the above are implemented yet.

---

## Links

| Resource | URL |
| --- | --- |
| Live portfolio | [https://portfolio-five-eta-aq9lbjpif1.vercel.app](https://portfolio-five-eta-aq9lbjpif1.vercel.app) |
| Repository | [https://github.com/Chisman001/Portfolio](https://github.com/Chisman001/Portfolio) |
| GitHub profile | [https://github.com/Chisman001](https://github.com/Chisman001) |
| LinkedIn | [https://www.linkedin.com/in/chisom-emmanuel-bb183038a/](https://www.linkedin.com/in/chisom-emmanuel-bb183038a/) |

---

No license file is present in this repository; no license has currently been specified.
