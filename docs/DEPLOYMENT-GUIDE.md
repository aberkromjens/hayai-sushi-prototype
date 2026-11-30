# Deployment-gids (GitHub → Vercel)

Publiceer alleen met toestemming van het team (en bij een publieke demo met logo/foto’s: van Hayai Sushi). De demo blijft `noindex`.

## 1. GitHub
```bash
git init
```
```bash
git add -A && git commit -m "Hayai Sushi prototype: The Art of the Roll"
```
Maak een (privé) repository op GitHub en push:
```bash
git remote add origin https://github.com/<team>/hayai-sushi-prototype.git
```
```bash
git push -u origin main
```

## 2. Vercel
1. vercel.com → **Add New… → Project** → importeer de GitHub-repo.
2. Framework: Next.js (automatisch). Build: `next build`. Node ≥ 20.9.
3. Environment variables (Production + Preview):
   - `NEXT_PUBLIC_SITE_URL` = de Vercel-URL (bijv. `https://hayai-sushi-prototype.vercel.app`)
   - `NEXT_PUBLIC_ALLOW_INDEXING` = `false`
   - `NEXT_PUBLIC_GTM_ID` = leeg laten
4. Deploy. Elke push naar `main` = productie-deploy; elke pull request = preview-URL.

Of via de CLI:
```bash
npx vercel
```
```bash
npx vercel --prod
```

## 3. Na deploy
- Controleer `/robots.txt` (`Disallow: /`) en response-header `X-Robots-Tag: noindex, nofollow`.
- Draai PageSpeed Insights (mobiel) op `/`, `/menu`, `/vestigingen/denhaag`, `/lp/sushi-bezorgen` en noteer de cijfers in het UX-rapport.
- Content verversen: `npm run content:sync && npm run check:content`, commit, push.

## 4. Naar productie (alleen na autorisatie Hayai Sushi)
`NEXT_PUBLIC_ALLOW_INDEXING=true`, eigen domein, redirects van oude URL’s, Search Console, analytics met consent (zie `SEO-STRATEGY.md`, `PRIVACY-AND-ETHICS.md`).
