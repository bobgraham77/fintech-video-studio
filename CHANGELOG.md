# Changelog

## 2026-11-27 — Hook Pack, articles SEO & pages internes

### Home page → école hybride
- Hero recadré sur le hook (« The first 3 seconds decide… »), vidéo
  éducative, capture Hook Pack, 3 portes (hooks / articles / studio)
- Lecteur YouTube custom (`components/YouTubeVideo.tsx`) : facade
  thumbnail custom + bouton play maison, embed `youtube-nocookie`
  chargé au clic (`autoplay`, `modestbranding`, `rel=0`, `hl=en`)
- CTA « Join AI Viral School community » → groupe Skool sous la vidéo
- Metadata SEO recadrée hooks/AI video

### Hook Pack (lead magnet)
- `content/hooks.json` : **1 059 hooks** parsés depuis le xlsx
  (`scripts/xlsx_to_hooks.py`), 8 catégories
- `/hooks` : hero, preview 3 hooks/catégorie, gate email → succès →
  bouton « Open the Hook Pack » (nouvelles props LeadForm
  `successHref`/`successCtaLabel`)
- `/hooks/pack` : bibliothèque complète (`noindex`), recherche +
  filtres catégories, liens inspo Instagram (`HookPackBrowser.tsx`)
- `/api/leads` : `source` désormais stockée (`leads.meta.source` +
  event meta) — distinction hook_pack vs sales_page dans /stats

### Articles SEO — 11 articles
- Conversion des posts Skool (unicode → markdown propre, frontmatter
  SEO : title/description/keywords/date)
- Nouveau champ `image` : hero image + OG image + JSON-LD
  (`lib/articles.ts`, `app/articles/[slug]`)
- Cartes `/articles` avec thumbnails 16:9 + fallback stylé
- Maillage interne (ex. ai-video-creation-reality → ai-video-director)
- CTA Hook Pack en fin d'article ; article fintech placeholder supprimé

### Pages internes
- `/opportunities` : parse `YOUTUBE_OPPORTUNITIES.md` (source unique),
  13 opportunités, scores mécaniques vs statuts éditoriaux, légende
- `/internal` : hub protégé listant les pages internes
- `/stats` : visiteurs récents en modal (`VisitorsModal.tsx`),
  classification humain/bot/test via UA ; `/api/track` capture `ua`+`ref`
- Fix auth : cookie `STATS_COOKIE` en `path:/`, redirect vers page
  demandée (`next`)
- `SiteHeader` : lien Articles en dur retiré (doublons), navs explicites

### Landing pages
- `/lp`, `/lp-infopreneur`, `/lp-infopreneur-light` : pages de vente
  produit (CTAs préservés — le Hook Pack ne remplace que les CTAs
  éditoriaux)

## 2026-11-14 — MVP

### Stack
- Migration du site statique (HTML/CSS/JS) vers **Next.js 16** (App Router, TypeScript)
- Page de vente `/` et page `/video-analyze` portées à l'identique
- Base **Neon Postgres** dédiée (projet `fintech-video-studio`, eu-central-1) :
  tables `events` et `leads` (`db/schema.sql`)

### Tracking (adapté de proprio-malin)
- `lib/tracking/` : `visitor_id` first-party post-consentement, `session_id`
  éphémère sans consentement (CNIL), persistance UTM/fbclid/gclid
- `components/Tracking.tsx` : `page_view` interne, `scroll_depth` (25/50/75/100),
  pixels GA4 + Meta chargés uniquement après consentement
- `POST /api/track` → Neon. Events : `page_view`, `scroll_depth`, `vsl_play`,
  `vsl_progress`, `cta_click`, `lead_submit`, `lead_success`, `lead_error`,
  `article_view`, `scan_submit`
- Bandeau consentement RGPD (`components/CookieConsent.tsx`)

### Leads
- `POST /api/leads` : upsert email + rattachement `visitor_id` + event
  `lead_success`. Formulaire intégré à la page de vente (`components/LeadForm.tsx`)
- VSL : tracking play + progression 25/50/75/100 (`components/VslVideo.tsx`)

### Articles SEO (markdown comme proprio-malin)
- `content/articles/*.md` + `lib/articles.ts` (gray-matter)
- Pages `/articles` et `/articles/[slug]` : metadata dynamique, keywords,
  OpenGraph type article, JSON-LD `Article`, `generateStaticParams`
- `app/sitemap.ts` et `app/robots.ts` (`/stats` et `/api/` disallow)

### Dashboard
- `/stats` protégé par mot de passe (`STATS_PASSWORD`, cookie httpOnly 30j) :
  compteurs jour vs hier, courbe pages vues 7/14/30j, funnel
  visiteurs → scroll 50% → VSL play → VSL 50% → submit → lead,
  répartition UTM (visiteurs + leads par source/medium/campagne),
  events par type

### Config
- `.env.example` : `DATABASE_URL`, `STATS_PASSWORD`, `NEXT_PUBLIC_BASE_URL`,
  `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_META_PIXEL_ID`
- `PLAN.md` : architecture et roadmap (Resend, agent rédacteur, A/B testing)
