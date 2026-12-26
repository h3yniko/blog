# Nick K blog

A small static blog built with React Router and StyleX.

## Features

- 🚀 Static HTML generated at build time
- ⚡️ Hot Module Replacement (HMR)
- 📦 Asset bundling and optimization
- 🔄 Content loading at build time
- 🔒 TypeScript by default
- 🎉 StyleX for styling
- 📖 [React Router docs](https://reactrouter.com/)

## Getting Started

### Installation

Install the dependencies:

```bash
npm install
```

### Development

Start the development server with HMR:

```bash
npm run dev
```

Your application will be available at `http://localhost:5173`.

## Building for Production

Create a production build:

```bash
npm run build
```

## Deployment

### Docker Deployment

To build and run using Docker:

```bash
docker build --build-arg VITE_HOST_URL=https://your-domain.example -t my-app .

# Run the container
docker run -p 3000:80 my-app
```

The production container serves static files with Caddy. No Node server or backend is required.

To preview the production build locally, run `npm start` after `npm run build`.
Deploy the contents of `build/client` to a static host that serves directory `index.html` files.

## Posts and pagination

Content is a plain `links` array in `app/modules/content.ts`, listed newest first. Each link has a `title`, `href`, `date` (ISO date string), and optional `description`. The homepage shows the latest 5 entries. The full list starts at `/pages/1`, with up to 15 entries per page.

The build generates `index.html` for the homepage and `pages/1/index.html`, `pages/2/index.html`, etc. Pagination uses ordinary document navigation and works without JavaScript. Dates are rendered at build time in UTC. All static routes and RSS are also generated at build time. Adding or editing content requires a rebuild.

To add an internal page, create a route module, register its path in `app/routes.ts`, and add a link with that local path to the array:

```ts
{ title: "My article", href: "/my-article", date: "2026-10-06" }
```

Static routes are automatically included in the prerender build. Put their images and other assets in `public/`.

## Styling

Every HTML page inherits the lined paper, right margin and handwriting from `app/app.css`. The blog uses Notebook Semi-Cursive for body text and Notebook Cursive for headings. Vite bundles both WOFF2 files from `app/fonts/`.

Keep kerning and contextual alternates enabled for the handwritten spacing and joins. Set `lang: "ru"` on Russian entries so the full title uses the system font, including Latin words and numbers.

The ruled background and text share `--line` in `app/app.css`. Inherit that line height when resizing text. Use whole multiples of `var(--line)` for vertical gaps so the next row still lands on a rule.

The post and project lists place dates in the right margin on wide screens and below their titles on narrow screens. Other pages leave that margin blank.

Use [StyleX](https://stylexjs.com/) and `stylex.props` for component styles.

---

Built with ❤️ using React Router.
