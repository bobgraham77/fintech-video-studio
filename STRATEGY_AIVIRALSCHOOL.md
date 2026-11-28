# Stratégie aiviralschool.com — moteur de communication d'influra

> Synthèse consolidée au 27/11. Sources : `influra-app/STRATEGY_POSITIONING.md`
> (complaint mining Opus Clip, double wedge) + **mesures Keyword Planner
> propres** via Zernio → Google Ads API (FR vs US, voir tableau ci-dessous).
>
> **Thèse** : influra n'est pas un clipper — c'est un software de
> tracking/génération de contenu qui mesure des **leads**. aiviralschool
> est le moteur qui éduque cette catégorie, capte la demande et prouve
> le produit sur nos propres funnels. Slogan porteur :
> **« Opus vous montre les vues. Nous vous montrons les leads. »**

## Décision marché : EN-first (mesuré)

Le persona « opérateur leadgen » pense et cherche en anglais. Les
volumes FR sont quasi nuls pour les requêtes-outils — le wedge « langue »
est une **feature produit** (captions FR/ES/PT pour conquester Opus),
pas une stratégie de communication.

| Mot-clé | FR vol/mois | US vol/mois | Compétition US | Lecture |
|---|---|---|---|---|
| **hook examples** | — | **8 100** | **idx 0 — vierge** | LE gisement : lead magnet n°1 |
| **hook ideas** | — | **3 600** | **idx 0 — vierge** | idem, même page |
| ai video analyzer | — | **1 300** | idx 22 | terme outil (qualifier, pas entrée) |
| video analyzer | 20 | **720** | idx 18, ~5,8 € CPC | secondaire |
| hook generator | 30 | **590** | idx 19 | outil n°3 naturel |
| repurpose content | 10 | **260** | **idx 6 — vierge** | article/outcome n°1 |
| social media lead generation | — | **170** | idx 7 | article/outcome |
| marketing for coaches | — | ~140 | idx 40, bids ~50 € | valeur élevée, SEO |
| webinar funnel | — | 110 | idx 40, ~51 € bid | valeur élevée, SEO |
| ai clip maker / ai video clipper | — | 1 900 / 480 | idx 61-62 | saturé — éviter ads |
| opus clip | — | 90 500 | idx 49, ~1,8 € CPC | conquesting produit |
| opus clip pricing / free | — | 880 / 320 | idx 29-46 | intent achat — smoke test |
| vsl maker / vsl analyzer | ~10 | ~10 | — | mort — pas de demande |

## Positionnement de communication

- **Catégorie à enseigner** : « génère le contenu ET attribue les leads » —
  les outils vidéo mesurent des vues, les outils d'attribution ne créent
  rien. L'intersection est vide.
- **Segments** (ordre) : 1) infopreneurs/coaches/agences postant
  quotidiennement en anglais (persona Skool, organique) — LPs `/lp` +
  `/lp-infopreneur` existantes ; 2) media buyers (expansion N3).
- **Règle keywords** : les features ne se cherchent pas — la demande
  vit sous la marque concurrente et les outcomes. On entre par
  « opus clip » (conquesting) + outcomes + outils gratuits.

## La flywheel

```
Articles SEO EN + mini-outils gratuits (aiviralschool)
    ├── emails capturés → nurture → ventes influra
    │   └── la liste pousse chaque nouveau contenu (vues early → signal algo)
    ├── clips intégrés produits PAR influra → dwell ↑, SEO ↑, preuve produit
    └── chaîne YouTube = étude de cas vivante
            ├── rank YouTube search (2e moteur de recherche)
            ├── vidéos → liens school/outils
            └── stats chaîne = créas publicitaires → influra
                    └── le produit produit le contenu → la boucle tourne
```

Tracking first-party Neon déjà en place : events, UTM, visitor_id,
funnel /stats. Taxonomie à étendre : `tool_use`, `video_click`,
`trial_start`, `lp_view` par audience.

---

## P0 — À exécuter immédiatement (semaines 1–4)

1. **Lead magnet n°1 = Hook Pack** (« 100+ hook examples that actually
   convert » — bibliothèque/swipe file de hooks, quelques exemples
   gratuits + pack complet email-gated). Terrain mesuré :
   `hook examples` 8 100/mois + `hook ideas` 3 600/mois US, **idx 0 —
   zéro annonceur**. Preuve marché : des comptes Instagram VENDENT
   déjà ces packs — la version gratuite capte l'intention d'achat.
   Principe : **entrée large, filtre ensuite** — le volume de ce terme
   est ~10× celui des termes-outils, on qualifie à l'intérieur du
   funnel plutôt qu'à la porte.
2. **Video Lead Score = qualifier, pas entrée** (rebasé sur
   `/video-analyze` → `/video-analyzer`, existant). Son intent
   « ai video analyzer » (1 300/mois) est floue (résumé/transcription),
   mais il excelle **dans** le funnel : proposé aux inscrits du hook
   pack (« teste ton hook → score »), ceux qui l'utilisent = signaux
   chauds. Aussi l'outil de démo B2B. Rapport email-gated — les emails
   entrants y sont déjà qualifiés.
3. **Landing waitlist influra** : « generate content AND see which one
   brings leads » + smoke test ~50 € ads sur `opus clip pricing`/`free`
   (intent achat, CPC mesurés 1,8–2,4 €). Mesure la demande pendant le
   build.
4. **Benchmark head-to-head = contenu n°1** : 10–20 vidéos FR dans Opus
   et influra → WER captions, % clips publiables, intégrité punchline.
   Si on gagne : article + preuve publique + créas ads. Si on perd :
   pivot avant de communiquer.
5. **3–5 articles SEO outcome EN** sur les requêtes vierges :
   `repurpose content` (idx 6), `social media lead generation` (idx 7),
   `marketing for coaches`, `webinar funnel`. 10 excellents > 100
   génériques (spam updates Google).
6. **Alignement copy LP** : recadrer le hero de « plus de contenu » vers
   « le contenu qui génère des leads mesurés » — la créa est
   commoditisée, le résultat mesurable ne l'est pas. Ajouter un lien
   vers l'outil gratuit en porte d'entrée haute.

## P1 — Amorcer la boucle (mois 2–3)

6. **Email automation** (Resend) : nurture → trial influra. La liste
   poussée sur chaque article/outil = signal de vrai lectorat
   (croissance des recherches de marque = signal SEO le plus fort).
   À faire au branchement : envoi auto du lien `/hooks/pack` après
   soumission du form (accès immédiat déjà en place — l'email sert de
   bookmark durable + warmup deliverability + vérif basique des faux
   emails). **Import des leads Skool** au même moment : ~225 membres
   du groupe « Le Cercle de l'Attention » à importer dans `leads`
   (source `skool_import`) — attention au consentement/GDPR pour la
   séquence nurture : **email d'annonce via Skool juste avant
   l'import** pour prévenir les membres + opt-out très visible au
   premier message (protège la deliverability du domaine d'envoi).
7. **Chaîne YouTube** : clips produits par influra + stats réelles comme
   preuve — chaque vidéo lie vers un outil gratuit. Étude de cas
   vivante « we grow with our own product — here are the numbers ».
8. **Outil gratuit n°2 = Hook Generator** (590/mois US) : colle ton
   hook → score + 5 variantes. Deuxième porte d'entrée, même trojan
   vers la feature multi-hooks d'influra.
9. **Attribution visible** : exposer « ce contenu → X leads » sur nos
   propres funnels (dashboard public ou preuves dans les articles).
   SigniScore = moteur interne ; on montre le résultat.
10. **Agent de rédaction** : contenu IA mais avec données réelles (nos
    clips, nos stats). Rituel : monitorer `opusclip.canny.io` —
    leurs clients écrivent nos briefs.
11. **Lead magnet n°3 = AI Commercial Playbook** (dérivé, à préparer
    plus tard) : condenser les 12 Action Checklists de l'article
    pilier `/articles/successful-ai-commercials` en checklist
    printable/email-gated. L'article reste public (pilier SEO), le
    playbook capte les emails des lecteurs déjà convaincus — CTA en
    conclusion de l'article. Même logique : la valeur du lead magnet
    est le format, pas le contenu.

## P2 — Accélérer (mois 3–6)

11. **Conquesting FR = le wedge langue, au bon moment** : page « the
    Opus Clip alternative that actually gets French » quand le produit
    shippe — cible les créateurs FR, pas les opérateurs. CPC FR
    probablement plus bas, personne ne conqueste hors US.
12. **Conquesting sélectif US** : `opus clip pricing` + `free`.
    Couper chaque ad dès que l'article rank sur le terme.
13. **YouTube/Demand Gen ads** : custom segment = visiteurs opusclip.pro.
    Créatives = les propres clips du produit.
14. **Couche IA analytique** sur les données collectées : « où
    accélérer » — si ça prouve sur nous-mêmes, produit vendable.
15. **Hook DB vivante** : brancher les APIs Instagram, TikTok et
    YouTube pour récupérer et analyser des hooks de vidéos en continu
    → base de données de hooks scorés (plateforme, vues, format,
    pattern). **Côté influra uniquement** — les connexions API et
    l'analyse vivent dans la plateforme tools (cohérent avec la
    frontière « capture ici, tools sur influra »). aiviralschool ne
    fait que **servir** le lead magnet : un export régénère
    `content/hooks.json` et le pack reste frais. Bonus : détection
    de nouveaux formats émergents.

## Note structurelle — convergence vers influra

À terme, ce repo (aiviralschool/fintech-video-studio) est appelé à
**se regrouper avec influra-app** : influra devient le moteur de
tracking et d'analyse (le pattern SigniScore de proprio-malin, appliqué
au contenu) — la couche « ce contenu → X leads » servie à tous les
actifs.

**Frontière décidée au 27/11** : aiviralschool = **capture uniquement**
(articles SEO, hook pack, LPs, tracking, emails) — aucun outil
développé ici. influra = **la plateforme des tools** (video analyzer,
hook generator, clipper, attribution) : les outils gratuits vivent sur
influra où la pipeline existe déjà, l'utilisateur convertit en trial
sans saut de contexte. Les CTAs de la school pointent vers les tools
influra ; le `ScanForm` actuel de `/video-analyze` reste un placeholder
jusqu'à ce que l'outil existe côté influra. Conséquence : tout ce qu'on
construit ici (events, taxonomie, funnel) doit rester portable —
schéma simple, pas de logique propre à ce repo qui bloquerait la
migration.

## Données YouTube mesurées (scan 27/11, `scripts/yt_scan.py`)

- **`opus clip alternative` = meilleur slot YouTube** : 7/10 vidéos
  rankent sur des micro-chaînes (2k subs → 1,4M vues). Titres gagnants :
  « Everyone is using Opus Clip WRONG », « X tools better than Opus
  Clip », « Claude Code can now clip ANY video ».
- **Visual hooks** performent sur micro-chaînes (3,9k subs → 1,7M vues).
- Termes pollués à écarter : `video analyzer` (spectrum analyzers),
  `hook generator` (power generators), `vsl maker` (~0).
- Règle confirmée : l'intent audience (`opus clip alternative`,
  `how to get coaching clients`) bat les termes-features.

## P3 — Expansion (6 mois+)

15. **Localisation ES puis PT** : répliquer le playbook (landing +
    outils localisés + QA natif). Pricing localisé LATAM/BR.
16. **Ads unifiées organique+payant** (N3) exposées côté influra —
    la school documente avec nos chiffres.
17. Jamais la catégorie avatars/UGC generators (HeyGen, CPC 10–14 €) —
    seconde bataille, pas le wedge.

## Principes permanents

- **Ads ≠ SEO direct** : labo de validation keywords (20–50 €/batch),
  pansement de trafic, capture via outils — jamais de socle.
- **Toujours parler leads, jamais vues** — y compris dans les
  screenshots de stats.
- **Vélocité > perfection** : 10 hooks par clip, 5 variantes de titre,
  tester vite.
- **Horizon** : flywheel lente (3–6 mois). Valider la trajectoire
  composée (emails, marque recherchée, trials), pas le volume immédiat.

## Liens

- Doc source positionnement : `../influra-app/STRATEGY_POSITIONING.md`
- Pipeline produit : `../influra-app/roadmap.md`, `CHANGELOG.md`
- Assets existants : `/lp` (agences), `/lp-infopreneur` (+ `-light` A/B),
  `/articles`, `/video-analyze`, `/stats`, tracking Neon (events + leads)
