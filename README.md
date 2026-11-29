[![Verify build](https://github.com/hondaya14/hondaya14.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/hondaya14/hondaya14.github.io/actions/workflows/ci.yml)
# hondaya14.github.io

This repository contains the source code for [hondaya.co](https://hondaya.co), Yasuhisa Honda's personal website and blog. The site is built with **Next.js** and styled with **Tailwind CSS**. the project is designed to be statically exported for deployment to GitHub Pages.

## Development

Install dependencies with **bun** and start the development server:

```bash
bun install
bun run dev
```

### Formatter

```bash
bun prettier . --write
```

### Linter

```bash
bun eslint .
```

## Build

`bun install` applies the checked-in Next.js font loader patch for [extensionless Google Fonts URLs](https://github.com/vercel/next.js/pull/100158). Run `bun run test:font-loader` to check this behavior without network access. Remove the patch when upgrading to a Next.js release that includes the upstream fix.

Generating the production build also creates the RSS feed and sitemap:

```bash
bun run build
```

- `bun run gen-rss` generates `public/blog/feed.xml`.
- `bun run gen-sitemap` generates `public/sitemap.xml` referenced by `public/robots.txt`.

## Scripts

- `bun run dev` - start Next.js in development mode
- `bun run build` - run RSS and sitemap generation then build
- `bun run lint` - run ESLint
- `bun run gen-rss` - generate RSS feed only
- `bun run gen-sitemap` - generate sitemap only

## License

All content and code in this repository are distributed under the MIT License unless otherwise noted.
