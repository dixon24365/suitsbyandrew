# Suits by Andrew
`npm install`, then `npm run dev`. Check with `npm run lint` and `npm run build`.

## Before launch
- `src/data.js`: add the real phone, WhatsApp, email, address and hours, and real testimonials.
- Confirm garment descriptions, mills, weights, the 32-point and four-week claims.
- Photos: add to `public/images/work/<number>.webp` and add a row to `WORK` in `src/data.js`.
- Get permission from the people shown, including for any children’s photos.

## Deploy with Git
    git init && git add . && git commit -m "Site"
    git branch -M main && git remote add origin <your-repo-url> && git push -u origin main
In Cloudflare: Workers & Pages > create a Pages project > connect the repo. Build command `npm run build`, output `dist`.

## Deploy with Wrangler
    npx wrangler login
    npx wrangler pages project create suits-by-andrew
    npm run build && npx wrangler pages deploy

## Partner logos
Add official files to `public/images/partners/` named `canalbox`, `freedom-bus`, `serena` and `global-link` (png, svg, webp or jpg), then rebuild. Until then the brand name shows as text.

## SEO checklist (after deploying)
1. Set `SITE` in `src/seo.js` to the live address and redeploy.
2. In Google Search Console, add a Domain property and verify it with the DNS TXT record.
3. Submit `sitemap.xml`, then use URL Inspection on the home page and choose Request indexing.
4. Create a Google Business Profile with the same name, address and phone as the site.
5. Add the link to Instagram, Facebook, TikTok, LinkedIn and business directories.
6. Test with https://pagespeed.web.dev and check the mobile score.
