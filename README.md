# Yumzo — landing page

Static landing page for the Yumzo protein food brand. No framework, no build step.

## Run locally

```bash
cd /Users/KRRISH/dev/yumzo
python3 -m http.server 4173
# open http://localhost:4173
```

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole page + JSON-LD structured data (Organization, WebSite, HowTo, Product nutrition, FAQPage) |
| `styles.css` | Design system + motion (hero loop sequence, hover gating, `prefers-reduced-motion` respected) |
| `main.js` | Interactive protein-gap demo in the hero + menu reveal |
| `sitemap.xml` / `robots.txt` | Indexing |
| `llms.txt` | GEO — machine-readable brand summary for AI answer engines |
| `favicon.svg` | Brand mark |

## Things to swap before going live

1. **Domain** — `yumzo.com` is used in: `index.html` (canonical, OG, JSON-LD), `sitemap.xml`, `robots.txt`, `llms.txt`. Find-and-replace.
2. **Menu items & prices** — edit the `<ul class="menu-board">` block in `index.html` (each `<li class="menu-row">` is one product) **and** mirror protein grams in `MEALS` inside `main.js` (drives the hero demo) **and** the JSON-LD `ItemList` in `<head>`. Three places by design: static HTML ranks better than JS-rendered content.
3. **Delivery city** — currently "Delhi NCR" in FAQ, `llms.txt`, and order band.
4. **OG image** — add a `og.png` (1200×630) at the root; referenced by OG/Twitter tags.
5. **CTA destination** — all CTAs (nav, hero, order band, footer) point to WhatsApp `+91 88510 77964` with the prefilled message "Hi I want to complete my protein." Change the number in the `wa.me` links if it ever changes.
6. **Pricing currency** — ₹ (INR) used in menu + JSON-LD offers.

## SEO / AEO / GEO checklist (done)

- Single `<h1>`, semantic sections, descriptive link text
- Title/meta description answer-first, canonical URL, OG + Twitter cards
- JSON-LD: Organization, WebSite, HowTo (the 3-step loop), ItemList of Products with `NutritionInformation.proteinContent`, FAQPage matching on-page FAQ
- FAQ answers written as quotable, standalone statements (answer-engine friendly)
- `llms.txt` for AI crawlers; `robots.txt` + `sitemap.xml` in place
- Fast: no framework, two font families via `display=swap`, preconnects, three lazy-loaded menu photos (~400 KB total)

## Photo credits (required — CC licenses)

| Photo | Creator | License | Source |
|---|---|---|---|
| Burrito bowl | sarahstierch | CC BY | https://www.flickr.com/photos/7633518@N08/52493469421 |
| Moong dal chilla (pesarattu) | ukanda | CC BY | https://commons.wikimedia.org/wiki/File:Pesarattu_and_Ginger_chutney.jpg |
| Protein pasta | Katrin Gilger | CC BY-SA | https://www.flickr.com/photos/26242865@N04/4365945848 |

Attribution is kept visible in the site footer. CC BY-SA allows commercial use but requires adapted versions (crops/resizes) to carry the same license — replace these with your own food photography before a serious pitch or ad spend.
- Accessible: skip link, focus-visible styles, `aria-live` demo status, contrast-checked palette

## Deploy

Any static host works — Netlify, Vercel, Cloudflare Pages, GitHub Pages, S3+CloudFront. Drag-and-drop the folder or connect the repo.
