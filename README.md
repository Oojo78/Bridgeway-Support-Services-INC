# Bridgeway Support Services — Website

Marketing website for **Bridgeway Support Services INC**, Edmonton, Alberta.
Built with plain HTML, SCSS and vanilla JavaScript — no frameworks.

## Project structure

```
index.html, about.html, programs.html, contact.html   ← the four pages
css/main.css      ← compiled CSS (generated — don't edit by hand)
scss/             ← edit styles here
  main.scss         entry point, imports the partials below
  _variables.scss   colours, fonts, spacing — start here for brand changes
  _responsive.scss  tablet/desktop breakpoint mixins
  _reset.scss       browser reset
  _typography.scss  text, links, buttons, layout helpers, scroll animation
  _header.scss      top bar, logo, navigation, hamburger
  _hero.scss        home hero + inner page banners
  _sections.scss    page sections (split layouts, land acknowledgement, CTA, steps…)
  _cards.scss       value, service and team cards
  _forms.scss       contact form
  _footer.scss      footer
js/main.js        ← mobile menu, smooth scroll, scroll animation, form validation
img/              ← images
netlify.toml, _redirects   ← Netlify hosting config
```

## Setup

You need [Node.js](https://nodejs.org) installed (LTS version).

```bash
npm install        # one time — installs Sass
npm run sass       # watches scss/ and recompiles css/main.css every time you save
npm run build      # one-off compressed build (Netlify runs this on deploy)
```

Open `index.html` in your browser (or use the VS Code "Live Server" extension) to preview.

## Editing tips

- **Colours, fonts, spacing:** change the values in `scss/_variables.scss`.
- **Header and footer** are repeated in all four HTML files (static HTML has no
  "includes"). If you change one, copy the change to the other three.
- **Placeholders:** search the HTML for `[REPLACE` to find content to update
  (your story, mission, team, accreditations, street address, social links).
- **Class names use BEM:** `block__element--modifier`, e.g. `card__title`,
  `btn--primary`. Each block lives in its own SCSS partial.
- **Colour contrast:** the light ochre `$color-accent` is for decoration only.
  For text or buttons use `$color-accent-dark`, which passes WCAG AA.

## Images

Use web-sized images (about 900px wide for content, 1600px for banners) and keep
each under ~200 KB. [Squoosh](https://squoosh.app) is a free tool for compressing.
Only use photos you own, have permission for, or that are licensed for commercial use.
Always write `alt` text describing the image.

## Deploying to Netlify

1. Push this repository to GitHub.
2. In Netlify: **Add new site → Import an existing project →** pick the repo.
3. Netlify reads `netlify.toml` automatically (build command `npm run build`,
   publish directory `.`). Click **Deploy**.
4. Contact form submissions appear under **Forms** in the Netlify dashboard.
   Set up email notifications there (Forms → Form notifications).
5. Add your custom domain under **Domain management**, then update the
   `og:image` meta tags to full URLs (e.g. `https://yourdomain.ca/img/...`).

## Before launch checklist

- [ ] Replace all `[REPLACE ...]` placeholders and the sample phone number
- [ ] Real social media links
- [ ] Real accreditation names, links and logos
- [ ] Confirm image rights for every photo
- [ ] Run Lighthouse in Chrome DevTools (aim for 90+ on Accessibility)
- [ ] Test on a real phone
