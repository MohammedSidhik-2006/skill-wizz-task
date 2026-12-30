# SkillKwiz — Skill Assessment Platform

**SkillKwiz** is a Next.js 15 (App Router) web application for authenticated, secure-center skill assessments, candidate evaluation, and streamlined hiring workflows.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js `15.2.4` (App Router, Turbopack dev) |
| UI Library | React `^19`, TypeScript `^5` (`strict: true`) |
| Styling | Tailwind CSS `^3.4.17`, `tailwindcss-animate`, CSS custom properties |
| Components & Icons | shadcn/ui primitives (`components/ui/`), `lucide-react` |
| Font | `Inter` via `next/font/google` (`display: "swap"`) |
| Package Manager | `npm` (matching `package-lock.json`) |

---

## Architecture

### Directory Structure

```text
skillKwiz 1/
├── app/
│   ├── globals.css              # Tailwind layers, brand tokens, .sk-reveal & .sk-card-shadow
│   ├── layout.tsx               # Root layout: Inter font, skip link, SiteHeader, SiteFooter
│   ├── loading.tsx              # Route loading fallback
│   ├── page.tsx                 # Home (/)
│   ├── about/page.tsx           # About Us (/about)
│   ├── services/page.tsx        # Portal: Login, Registration, Scheduling, Employer views (/services)
│   └── blog/page.tsx            # Blog & Resources (/blog)
├── components/
│   ├── site-header.tsx          # Fixed pill navbar, logo + wordmark, eager route prefetch, mobile menu
│   ├── site-footer.tsx          # 3-column responsive footer with brand, links, and contact info
│   ├── reveal.tsx               # Lightweight IntersectionObserver scroll-reveal wrapper
│   ├── letter-carousel.tsx      # 4-slide GPU-composited hero carousel (SKILL/QUIZ/LEARN/HIRE)
│   ├── authenticate-skills-section.tsx
│   ├── why-choose-section.tsx
│   ├── testimonials-section.tsx # 3-card client testimonial carousel
│   ├── login-section.tsx        # Home Sign In / Sign Up card + light SVG illustration
│   ├── about-video-player.tsx   # Custom video player with real frame preview & play overlay
│   ├── login-form.tsx           # Services portal login form (Employee / Employer)
│   ├── employee-registeration.tsx
│   ├── employer-registeration.tsx
│   ├── schedule-assessment.tsx  # Employee assessment slot booking
│   ├── employer-profile.tsx     # Employer profile card
│   ├── employer-assessment-request.tsx
│   ├── employer-candidate-list.tsx # Searchable/filterable candidate list + View Report PDF download
│   ├── success-message.tsx      # High-contrast Thank You modal popup (Esc / backdrop / Close)
│   └── ui/                      # shadcn/ui primitives
├── hooks/
│   ├── use-mobile.tsx
│   └── use-toast.ts
├── lib/
│   └── utils.ts
├── public/
│   ├── downloads/
│   │   ├── skillkwiz-sample-document.pdf
│   │   └── skillkwiz-sample-report.pdf
│   └── images/
│       ├── logo.png
│       ├── skill-assessment-light.svg
│       ├── homepage/            # Hero video, globe GIF, carousel JPEGs, feature icons, photos
│       ├── aboutpage/           # Vision/mission/purpose GIFs, team & CEO photos, about_video.mp4
│       ├── blogpage/            # Article thumbnails (1.png - 8.png)
│       └── servicespage/        # services-bg.jpg
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

### High-Level Architecture Flow

```mermaid
flowchart TD
    Root["app/layout.tsx (Inter + Skip Link)"] --> Header["SiteHeader (Eager Prefetch + Scroll State)"]
    Root --> Main["<main id='main-content'>"]
    Root --> Footer["SiteFooter"]

    Main --> Home["/ (app/page.tsx)"]
    Main --> About["/about (app/about/page.tsx)"]
    Main --> Services["/services (app/services/page.tsx)"]
    Main --> Blog["/blog (app/blog/page.tsx)"]

    Home --> LC["LetterCarousel (4 Slides)"]
    Home --> AuthSec["AuthenticateSkillsSection"]
    Home --> Why["WhyChooseSection"]
    Home --> Testi["TestimonialsSection"]
    Home --> LoginSec["LoginSection (Sign In / Sign Up)"]

    About --> Vid["AboutVideoPlayer (about_video.mp4)"]
    Services --> Portal["Suspense Portal (?mode=signup)"]
```

---

## Core Workflows

### 1. Navigation & Instant Route Switching
- `SiteHeader` (`components/site-header.tsx`) is fixed at the top with `router.prefetch()` called on mount for `/`, `/about`, `/services`, `/blog`, and `/services?mode=signup`.
- Clicking any route shows an immediate thin top progress indicator (`isNavigating`) and closes the mobile drawer.
- `Escape` closes the mobile navigation drawer; `Skip to main content` in `app/layout.tsx` supports keyboard-first navigation.

### 2. Home Page & Carousels (`/`)
- **Hero:** Plays `/images/homepage/banner_video.mp4` with `home_globe.gif` and `pt-24` clearance below the fixed header.
- **4-Slide Banner (`components/letter-carousel.tsx`):** Displays `Skill Assessment`, `Quiz Excellence`, `Learning Journey`, and `Hiring Simplified`. Supports Prev/Next buttons, clickable dot indicators, keyboard `ArrowLeft`/`ArrowRight`, touch swipe, and auto-advance that pauses on hover or hidden browser tab.
- **Below-the-Fold Sections:** Wrapped in `components/reveal.tsx` for subtle one-shot entrance transitions (`prefers-reduced-motion` respected).
- **Home Auth Card (`components/login-section.tsx`):** Features a light-themed illustration (`/images/skill-assessment-light.svg`) on the left and a **Sign In / Sign Up** tab switcher on the right.

### 3. Services Portal (`/services`)

```mermaid
flowchart LR
    Login["LoginForm (Employee / Employer)"] -->|Login or Sign Up| Role{"User Role"}
    Role -->|Employee| EmpReg["EmployeeRegistration"]
    EmpReg -->|Submit -> SuccessMessage| Sched["ScheduleAssessment (5 Providers)"]
    Sched -->|Submit| Popup["SuccessMessage Modal"]

    Role -->|Employer| EmprReg["EmployerRegistration"]
    EmprReg -->|Submit -> SuccessMessage| Tabs["Employer Tabs"]
    Tabs --> Prof["EmployerProfile"]
    Tabs --> Req["EmployerAssessmentRequest"]
    Tabs --> Cand["EmployerCandidateList"]
    Req -->|Submit| Popup
    Cand -->|View Report| ReportPDF["skillkwiz-sample-report.pdf"]
```

- Supports `/services?mode=signup` (linked from the header and About Us `Sign Up` buttons) via `useSearchParams()` inside `<Suspense>`.
- **Employee Flow:** `EmployeeRegistration` → `SuccessMessage` modal → `ScheduleAssessment` (5 distinct providers: Microsoft, Google, Amazon, Meta, Apple; dynamic authorized-skills banner; single testing centre dropdown) → `SuccessMessage` modal.
- **Employer Flow:** `EmployerRegistration` → `SuccessMessage` modal → tabbed dashboard (`Profile`, `Assessment Request` with interactive skill toggles + `Submit Request` modal, and `Candidate List` with live search, location, job family, gender, and skill filtering + `View Report` PDF download).

### 4. About Us (`/about`) & Blog (`/blog`)
- **About Us:** Hero section with `Sign Up` CTA, distinct Vision / Mission / Purpose cards, side-by-side `Who We Are` section (`aboutus_whoweare.png`), centered CEO profile (`Venugopal.png`), and `AboutVideoPlayer` (`components/about-video-player.tsx`) using `about_video.mp4#t=0.5` with a click-to-play overlay that hides on playback.
- **Blog:** Featured, secondary, and knowledge-library cards with consistent `aspect-[4/3]` / `aspect-[16/9]` / `w-24 h-24` image framing. Blue links download `/downloads/skillkwiz-sample-document.pdf`.

---

## Summary of Corrections & Improvements

| Area | Issue Found | Correction Implemented |
| --- | --- | --- |
| **Dependencies & Config** | `node_modules` missing; `date-fns@4.1.0` vs `react-day-picker@8.10.1` peer conflict; corrupted `next.config.mjs` and duplicate `import "./globals.css"` in `app/layout.tsx`. | Installed packages via `npm install --legacy-peer-deps`; cleaned `next.config.mjs` and `app/layout.tsx`. |
| **TypeScript & Syntax** | Syntax error in `components/login-form.tsx` and 15 strict-mode errors in `components/testimonials-section.tsx`. | Cleaned `login-form.tsx`; added `Testimonial` interface and typed state/ref/callbacks in `testimonials-section.tsx` (`npx tsc --noEmit` exits `0`). |
| **Header & Clearance** | Header lacked `SkillKwiz` wordmark; `/` and `/blog` lacked top padding (`pt-24`), causing overlap under the fixed navbar. | Added `SkillKwiz` wordmark beside `/images/logo.png` in `site-header.tsx` and `site-footer.tsx`; added consistent top clearance across all 4 routes; fixed `375px` mobile hamburger menu. |
| **Carousel & Image Performance** | `Secure Center.jpg` (`10000×8000`, 80 MP), `Skill Library.jpg` (`7759×4091`, 31.7 MP), `Pick - Laptop.jpg` (`7400×3224`, 23.9 MP), and `services-bg.png` (`1.95 MB`) caused scroll and slide freezes; `isAnimating` dropped clicks. | Resized carousel JPEGs to `1600px` max width and added `services-bg.jpg` (**7.70 MB → 0.37 MB, -95%**; **138.7 MP → 7.6 MP**). Rebuilt `letter-carousel.tsx` with a single GPU `translate3d` track, zero click lockout, keyboard arrows, touch swipe, and `01 / 04` counter. |
| **Home Spacing & Animations** | Fragile `top: 50vh` / `mt-[65vh]` gaps on `/`; stacked/tilted photos obscured each other in `authenticate-skills-section.tsx`; rotated cards overlapped over a broken white band in `why-choose-section.tsx`. | Replaced absolute overlaps with responsive grids, switched to un-tilted `skills_5.png` & `skills_6.png`, made `why_choose_banner_2.png` continuous, removed duplicate `home_globe.gif` bg and `backdrop-blur-*` jank, and added `components/reveal.tsx`. |
| **About Us & Video** | `Who We Are` images overflowed horizontally; Vision/Mission/Purpose shared identical text; `about_video.png` had a fake play button baked in. | Replaced narrow strips with `aboutus_whoweare.png` in a 2-column grid; wrote distinct pillar copy; built `AboutVideoPlayer` showing the real `about_video.mp4` frame with interactive play overlay. |
| **Auth, Forms & Light Image** | Left panel of `login-section.tsx` used outline icons and empty pink target rings; `Sign Up` wasn't connected; `schedule-assessment.tsx` had duplicate `Facebook` buttons and duplicate `Select Testing Centre`; `employer-assessment-request.tsx` lacked a Submit button. | Created light-themed `/images/skill-assessment-light.svg`; wired **Sign In / Sign Up** tabs in `login-section.tsx` and `Sign Up` in `login-form.tsx`; fixed provider list (`Microsoft`, `Google`, `Amazon`, `Meta`, `Apple`), `ICICI Card`, and `SkillKwiz` typos; wired `Job Family` filter in `employer-candidate-list.tsx`. |
| **Downloads & Thank You Popup** | `SuccessMessage` used white text with no modal backdrop (appearing blank) and wasn't wired to assessment submissions; blue links and `View Report` had no downloads; footer had 404 routes. | Rebuilt `success-message.tsx` as a high-contrast white modal (`z-[100]`, dark text, `Esc`/backdrop/Close) wired to all registration and assessment forms; created valid static PDFs in `public/downloads/` and wired all blog/blue links and `View Report`; fixed footer links. |
| **Asset & CSS Hygiene** | `.DS_Store` metadata files in `public/images/`; unused CSS classes and conflicting `--primary`/`--secondary` hex vs HSL variables in `app/globals.css`. | Removed `.DS_Store` files, scoped brand tokens to `--brand-*`, removed dead CSS classes, and added `Skip to main content` + `prefers-reduced-motion` support. |

---

## Running Locally

### Prerequisites
- **Node.js** `v22+` and **npm** `v11+`

### 1. Install Dependencies
```bash
npm install --legacy-peer-deps
```
*(Uses `--legacy-peer-deps` due to the template's `react-day-picker@8.10.1` / `date-fns@4.1.0` peer range.)*

### 2. Development Mode (Hot Reload)
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000). Note that Next.js compiles routes lazily on first visit in dev mode.

### 3. Production Mode (Recommended for Instant Navigation)
```bash
npx tsc --noEmit
npm run build
npm run start
```
Open [http://localhost:3000](http://localhost:3000). All 4 routes (`/`, `/about`, `/services`, `/blog`) are prerendered statically and prefetched on header mount.

---

## Project Notes
- **External Brand Inputs:** Custom `Logo Information.txt`, `SVG File- logo.svg`, and exact word-for-word `skillkwiz.com` copy were not present in the workspace, so existing `/images/logo.png` and project copy were preserved.
- **Unreferenced Legacy Files:** `components/banner.tsx`, `components/theme-provider.tsx`, `styles/globals.css`, `components/ui/use-mobile.tsx`, `components/ui/use-toast.ts`, `public/images/servicespage/services-bg.png`, and unreferenced files in `public/images/` were left intact on disk.
- **Git Repository:** No `.git` directory exists inside `skillKwiz 1/` itself; if Source Control shows parent-directory changes, initialize a dedicated repository inside `skillKwiz 1/` (`git init`).
