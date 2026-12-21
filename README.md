# Sinan's portfolio

This single-page React site uses Vite. The page order is defined in
`src/pages/PortfolioPage.jsx`.

## Local development

Run `npm ci` to install the locked dependencies, then `npm run dev` to start
the development server. Run `npm run build` to generate the production site
in `dist/` and `npm run preview` to inspect it.

## Editing the portfolio

| Change | Location |
| --- | --- |
| Profile, social links, skills and project data | `src/data/content.js` |
| Section order and page composition | `src/pages/PortfolioPage.jsx` |
| Navigation and page sections | `src/components/layout/`, `src/components/sections/` |
| Project cards and case studies | `src/components/projects/` |
| Skill categories, block icons and physics | `src/components/skills/` |
| Headings, ribbon and cursor | `src/components/ui/` |
| Scroll behavior | `src/hooks/usePortfolioScroll.js` |
| Shared styles and color variables | `src/styles/` |
| Hero, favicon and project screenshots | `public/` |

Each project ID matches two files in `public/projects/` named
`<id>-preview.jpg` and `<id>-phone.jpg`. When adding a skill category, add its
icon in `Skills.jsx`. Individual block icons are mapped in `FallingSkills.jsx`.
