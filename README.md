# Aro Ladiska A — Portfolio

A multi-page light-theme portfolio in Poppins built with React, Vite, React Router, Three.js, React Three Fiber, Drei, Framer Motion, GSAP, Lenis, and Tailwind CSS.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To build and serve the production files:

```sh
npm run build
npm run preview
```

## Edit the portfolio

- `src/data/data.js` contains the profile, navigation, skills, experience, education, credentials, activities, interests, projects, and SEO copy.
- `src/pages/` contains the home page, the shared section template, project details, the contact form, and the 404 page.
- `src/components/` contains the navigation, footer, cards, timelines, interaction components, and shared page layout.
- `src/3D/` contains the persistent particle scene, per-page models, and vector fallbacks.
- `src/styles.css` contains the Tailwind entry point and the responsive layout and motion styles.
- `public/` contains the favicon and Aro Ladiska A’s résumé PDF.

Edit the LinkedIn, GitHub, portfolio, and resume URLs in `src/data/data.js`. The contact form validates the fields and opens an email draft addressed to the portfolio email. It does not require a server or store visitor data.

Each route has a short loading curtain that waits for its page content. Headings and cards reveal as they enter the viewport. The loader and reveals respect the operating system’s reduced-motion setting.

## Deploy

Deploy `dist/` to a static host. The build writes an HTML entry for every known route, with its own title and description, plus `404.html`. Configure the host to serve directory indexes at clean URLs and to use `404.html` for unknown paths. On a host that only supports single-page fallback routing, direct links can use the fallback and React will set the route metadata after loading.
