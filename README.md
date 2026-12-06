# Bryfo Documentation (`bryfo-docs`)

Official bilingual (`en` & `zh-CN`) documentation site for **[Bryfo](https://github.com/bryfo/bryfo)** (`https://docs.bryfo.com`), built with **Fumadocs + React Router v7 (`ssr: false` static prerender) + Vite + Tailwind CSS v4** and deployed to **Cloudflare Workers Static Assets**.

## Architecture Highlights

- **4 Root Sidebar Tabs**: `Guides`, `Self-Hosting & Admin`, `API & MCP` (including interactive OpenAPI pages generated from [`openapi/bryfo-v1.yaml`](./openapi/bryfo-v1.yaml)), and `Architecture & Security`.
- **Bilingual URL Parity**: Default English at `/...` (`/docs/guides`), Simplified Chinese at `/zh/...` (`/zh/docs/guides`).
- **Zero-Server Edge Hosting**: Pre-renders all HTML routes, multilingual Orama static search (`/api/search`), Takumi Open Graph cards, `sitemap.xml`, `robots.txt`, `/llms.txt`, `/llms-full.txt`, and per-page Markdown twins (`/llms.mdx/...`) into `./build/client`.

## Commands

```bash
# Install dependencies
pnpm install

# Start local development server
pnpm dev

# Run React Router typegen & TypeScript checks
pnpm typecheck

# Build full static bundle + SEO/GEO artifacts into ./build/client
pnpm build

# Preview static production output on http://127.0.0.1:4173
pnpm preview

# Deploy static assets to Cloudflare Workers (docs.bryfo.com)
pnpm deploy
```

## License

Licensed under the **[MIT License](./LICENSE)**.
