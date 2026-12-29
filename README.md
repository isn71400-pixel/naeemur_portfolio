# NAEEMUR. — Personal Portfolio Website

Personal portfolio website for **Naeemur Rahman Naeem** (Sylhet, Bangladesh) — HSC Science Graduate (2024), aspiring Computer Science undergraduate, graphic designer, and front-end web developer.

## 1. Design Direction & Reference Synthesis

| Reference | Strongest Principle | Adopted Here | Not Copied |
| --- | --- | --- | --- |
| **Adenekan** (`adenekan.me`) | Typography-driven minimalism, clear project cards, open-source and writing focus | Editorial hierarchy, restrained color palette, dedicated Open Source & Writing sections | Personal branding or layout clones |
| **Josh Comeau** (`joshwcomeau.com/about-josh/`) | Warm, human storytelling and accessible technical writing | First-person narrative flow in *About Me* and readable *Article Drafts* with code examples | Whimsical illustrations or heavy custom micro-animations |
| **Adham Dannaway** (`adhamdannaway.com`) | Clear dual identity positioning as designer + developer | Distinct Graphic Design and Web Development categories inside *Selected Works* | Split-face hero graphic |
| **Matt Farley** (`mattfarley.ca`) | Calm whitespace, straightforward structure, content-first readability | Generous vertical pacing, hairline dividers, plain-language CTAs | Client testimonial blocks or agency framing |

## 2. Technology Stack

- **React 19 + TypeScript** — Modular, type-safe components separating structured portfolio content (`src/data/`) from UI (`src/components/`).
- **Vite 8** — Fast local dev server and optimized static production builds.
- **Tailwind CSS v4** — Utility-first styling with CSS custom properties for the exact color palette (`#F8FAFC`, `#FFFFFF`, `#111827`, `#64748B`, `#2563EB`, `#0D9488`, `#E2E8F0`).
- **Lucide React** — Minimal functional interface icons.
- **Google Fonts** — `Manrope` (headings), `Inter` (body prose), `DM Mono` (technical labels & tabular numerals).

## 3. Project Folder Structure

```text
├── index.html                        # SEO metadata, Open Graph, Twitter Card, JSON-LD Person schema, favicon
├── metadata.json                     # App metadata
├── .env.example                      # Optional VITE_FORMSPREE_ENDPOINT & VITE_CANONICAL_URL
├── package.json
├── vite.config.ts
├── tsconfig.json
├── README.md
└── src/
    ├── main.tsx                      # React entry point
    ├── index.css                     # Tailwind import, color tokens, typography, reduced motion
    ├── App.tsx                       # Root layout with all 12 sections & active-section observer
    ├── assets/
    │   └── images/
    │       └── editorial_study_desk_1798568249662.jpg # Editorial workspace visual
    ├── data/
    │   ├── portfolioData.ts          # All structured content, Off the Clock data, URLs & placeholders
    │   └── articles.ts               # Three original article drafts (Draft · Learning Note)
    └── components/
        ├── PageLoader.tsx            # Minimal branded intro reveal (skipped for reduced motion)
        ├── CustomCursor.tsx          # Desktop-only dual-layer cursor dot + eased contextual ring
        ├── Magnetic.tsx              # Desktop-only subtle magnetic button response
        ├── ScrollReveal.tsx          # Lightweight Intersection Observer reveal helper
        ├── Navbar.tsx                # 3-zone sticky top bar + accessible 12-section index drawer
        ├── Hero.tsx                  # Section 01 — Home / Hero (left-side portrait) + CV modal
        ├── About.tsx                 # Section 02 — About Me (8-step narrative)
        ├── Education.tsx             # Section 03 — SSC (2022) & HSC (2024) timeline
        ├── Achievements.tsx          # Section 04 — Filterable milestones gallery
        ├── Skills.tsx                # Section 05 — 4 skill groups + future learning interests
        ├── ProjectThumbnails.tsx     # 8 brand-accurate project previews (4 identity boards + 4 browser mockups)
        ├── Projects.tsx              # Section 06 — Featured Projects + detail lightbox modal
        ├── OpenSource.tsx            # Section 07 — GitHub status (dark editorial band)
        ├── Leadership.tsx            # Section 08 — Kishorkonto Pathok Forum + PDF component
        ├── Certifications.tsx        # Section 09 — Filterable certification slots
        ├── Writing.tsx               # Section 10 — College annual poem + 3 draft essays + reader modal
        ├── OffTheClock.tsx           # Section 11 — Beyond the Screen (moments, interests, music, curiosity)
        ├── Contact.tsx               # Section 12 — Direct links + Formspree-ready accessible form
        ├── Footer.tsx                # Branding, socials, quick links, back-to-top, dynamic copyright
        └── Modal.tsx                 # Accessible reusable dialog modal (ESC close, focus return)
```

## 4. External Inspection Transparency

- **Live Web Projects (Inspected via HTTP):**
  - `pixelhub-bynaeemur.vercel.app` — Verified HTML5, CSS3, JavaScript (`style.css`, `script.js`), Space Grotesk & Inter, colors `#101828`, `#38fadb`, `#426bff`, `#fc0ef5`.
  - `nrnloop.vercel.app` — Verified HTML5, CSS3, JavaScript (`css/style.css`, `js/main.js`), Space Grotesk, Inter, DM Mono, colors `#101820`, `#222e38`, `#b6f23a`.
  - `vyfit-naeemur.vercel.app` — Verified HTML5, CSS3, JavaScript (`css/style.css`, `js/script.js`), Montserrat & Poppins, colors `#0B3D2E`, `#F59E0B`, `#F8F6ED`.
  - `nexora-caffee.vercel.app` — Verified HTML5, CSS3, JavaScript (`style.css`, `script.js`), Manrope & DM Sans, colors `#fafaf7`, `#0b3935`, `#087d76`.
- **Behance Gallery Pages:** Returned HTTP `400` to automated HTTP requests. Instead of generating unrelated visuals or inventing brand names, the four Graphic Design identity board previews use each companion brand's verified palette, typography, and real project name. Replace them with exported Behance slides when ready.
- **GitHub API (`https://api.github.com/users/isn71400-pixel/repos`):** Returned `[]` (0 public repositories) at inspection time. Zero stars, forks, or commits are fabricated.

## 5. Customizing Content & Assets

1. **Edit Personal Info, Links & Projects:** Open `src/data/portfolioData.ts`.
   - Confirm `email` (`naeemur.cs@gmail.com`) and set `emailNeedsConfirmation: false` once confirmed.
   - Replace `[EDITABLE_GITHUB_REPOSITORY_URL]`, `[ADD_ACADEMIC_DISTINCTION]`, `[PUBLICATION_LINK]`, and certification placeholders as real records become available.
2. **Replace Hero Portrait:** Place your portrait photo inside `src/assets/images/` and update `SITE_CONFIG.portraitSrc` in `src/data/portfolioData.ts`.
3. **Add CV PDF:** Place your final CV at `public/documents/naeemur-cv.pdf` and set `SITE_CONFIG.cvFilePath` to `'/documents/naeemur-cv.pdf'`.
4. **Add Leadership Evidence PDF:** Place your approved PDF (redacted of private personal data) at `public/documents/leadership-evidence.pdf` and update `LEADERSHIP_DATA.pdfDocument.filePath`. Visitors can also preview a local PDF privately in their browser before publishing.
5. **Edit Article Drafts:** Open `src/data/articles.ts` to update titles, dates, content, or publication status.
6. **Connect Contact Form (Formspree):**
   - Create a form at [formspree.io](https://formspree.io/).
   - Copy `.env.example` to `.env.local` and set `VITE_FORMSPREE_ENDPOINT="https://formspree.io/f/your_form_id"`.
   - Until configured, the form validates inputs honestly and displays an integration-ready notice rather than pretending to send emails.
7. **Update Canonical URL:** Replace `https://naeemur-portfolio.example.com/` in `index.html` with your live domain.

## 6. Deployment

### Option A — Vercel (Recommended)
1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Framework preset: **Vite** | Build command: `npm run build` | Output directory: `dist`.
4. Add `VITE_FORMSPREE_ENDPOINT` under Project Settings → Environment Variables (optional).

### Option B — GitHub Pages
1. In `vite.config.ts`, set `base: '/<your-repo-name>/'` (or `'/'` for a `<username>.github.io` repo).
2. Run `npm run build`.
3. Deploy the generated `dist/` folder via GitHub Actions (`actions/upload-pages-artifact` + `actions/deploy-pages`).

## 7. Local Development

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Production build to dist/
npm run lint     # TypeScript / lint verification
```
