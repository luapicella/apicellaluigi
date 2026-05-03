# apicellaluigi.dev

Personal portfolio site built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), hosted on [Cloudflare Pages](https://pages.cloudflare.com).

## Dev

```bash
npm run dev       # start dev server at localhost:4321
npm run build     # build for production
npm run preview   # preview production build locally
```

## Deploy

```bash
npm run deploy    # build + deploy to Cloudflare Pages
```

Requires authentication with Cloudflare:

```bash
npx wrangler login
```

## Stack

- [Astro](https://astro.build) — static site generator
- [Tailwind CSS](https://tailwindcss.com) — styling
- [Cloudflare Pages](https://pages.cloudflare.com) — hosting
