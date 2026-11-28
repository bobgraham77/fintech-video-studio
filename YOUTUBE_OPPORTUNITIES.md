# Opportunités YouTube — aiviralschool / influra

> Scan YouTube Data API v3 du 27/11 (`scripts/yt_scan.py`).
> Signal mesuré : vidéos à >30k vues sur des chaînes <50k subs =
> la demande dépasse l'offre (★ opportunité).
>
> **Pour rescanner** : `python3 scripts/yt_scan.py "terme 1" "terme 2" ...`
> **Double scan par format** : `--duration=short` (<4 min, Shorts inclus)
> puis `--duration=medium` (4-20 min, vraies longues) — les paysages
> sont très différents (ex. "ai short drama" 1/10 shorts vs 4/10 long).
> La colonne `Format` du tableau = **ratio réel** de la vidéo (via
> yt-dlp) : Short = portrait, Long = landscape — pas la durée
> (une vidéo <4 min en landscape n'est PAS un Short).
>
> ⚠️ **Ce fichier alimente la page `/opportunities`** — les deux tableaux
> (Classement + Vidéos gagnantes) sont parsés automatiquement.
> Garder les en-têtes de colonnes et les statuts emoji (🟢🟡⬜🔴).

## 📊 Classement des opportunités (modifiable)

> Ajouter les nouveaux termes ici au fil des scans.
> Opportunités = nb de vidéos >30k vues sur chaînes <50k subs (/10).
> Statut : 🟢 attaquer · 🟡 affiner · 🔴 écarter · ⬜ à scanner.

| # | Terme / angle | Volume | Opportunités | Statut | Format gagnant | Action | Notes |
|---|---|---|---|---|---|---|---|
| 1 | opus clip alternative | — | 7/10 | 🟢 | "X tools better than Opus", "doing it WRONG" | Vidéo comparatif + benchmark | Slot principal — demande prouvée |
| 2 | opus clip tutorial / how to | — | — | ⬜ | tutoriel + astuce | Scanner | Porte conquesting |
| 2b | ai video analyzer (Google) | 1,3k | — | 🟢 | page outil indexable | **Terme cible du tool gratuit** | Google : 1,3k/mois, idx 22 — intent outil IA limpide. Décliner aussi "free video analyzer" (idx 6) |
| 3 | visual hooks / hook ideas | 11,7k | 3/10 | 🟢 | "Steal these N visual hooks", "N hook ideas for high retention" | Vidéo n°1 ou n°2 + lead magnet "hook pack" (Google : hook examples 8,1k + hook ideas 3,6k/mois, idx 0 !) | Cluster confirmé : 2,5k subs → 1,25M ; 18k → 847k ; 3,9k → 1,7M. ⚠️ éviter "hooks" seul (pollué pêche/boxe) — toujours qualifier |
| 4 | repurpose content | — | 3/10 | 🟡 | "turn 1 video into N" | Affiner angles | Terme flou — préciser |
| 5 | how to get coaching clients | — | — | ⬜ | outcome coach | Scanner | Sous-terme marketing for coaches |
| 6 | long video to shorts / repurpose podcast | — | — | ⬜ | workflow avant/après | Scanner | Angle repurpose précis |
| 7 | faceless video / youtube automation | — | — | ⬜ | aspirant | Scanner | Cluster idx 22-27 peu défendu |
| 8 | social media lead generation | — | 2/10 | 🟡 | "leads for free" | Sous-termes only | Grosses chaînes dominent |
| 9 | marketing for coaches | — | 2/10 | 🟡 | — | Sous-termes only | Pollué hindi/DE |
| 10 | webinar funnel | — | — | ⬜ | — | Scanner (SEO > YT) | Bids ~50 € = valeur |
| 11 | video analyzer | — | 2/10 | 🔴 | — | Écarter YT | Mauvaise intention |
| 12 | hook generator | — | 0/10 | 🔴 | — | Écarter | Power generators |
| 13 | vsl maker / analyzer | — | 0/10 | 🔴 | — | Écarter | ~0 demande |
| 14 | ai short drama | — | 1/10 | 🟡 | micro-drame IA vertical — produit = plot device | Phase 2 : accélérateur flywheel, pas un point de départ | Idée Bob (différée) : drama mettant en scène AI Viral School. À activer une fois tracking + outil gratuit + termes en place — sinon on commence par la fin |
| 15 | short drama | — | 0/10 | 🔴 | kdrama/cdrama clips | Écarter comme mot-clé | Pure consommation — pas une intention créateur |
| 16 | how to make short drama | — | 0/10 | 🔴 | — | Écarter | La SERP retourne des dramas, pas des tutos — intent inexistante |
| 17 | ai story video / ai short film | — | 0/10 | 🟡 | stories IA (Ghibli village, cat transformations) | Format à produire | 65-700M vues sur chaînes 200-400k — machine à vues |
| 18 | ai movie maker | — | 1/10 | 🟡 | review/ranking trailers IA | Angle "recréer un film" | Mixte — sondage possible mais pas prioritaire |
| 19 | faceless ai channel | — | 0/10 | 🔴 | — | Écarter | Saturé par les gros gurus (7M subs) |
| 20 | *(nouveau terme)* | — |  | ⬜ |  |  |  |

---

## 🟢 PRIORITÉ 1 — « opus clip alternative »

Le meilleur terrain mesuré : **des chaînes de 1 500–5 000 abonnés font
100k–1,4M vues**. La demande de l'utilisateur d'Opus insatisfait est
réelle, la concurrence est faible.

| Vues | Subs | Chaîne | Vidéo qui gagne | Lien | Date | Format | Terme |
|---|---|---|---|---|---|---|---|
| 1 432 454 | 2 260 | Fiorenzo Comini | Free #AI Tools Alternatives | https://youtu.be/Ot1rF24DTE8 | 2024-06-26 | Short | opus clip alternative |
| 762 429 | 1 280 | Technical Rakesh Sharma | How to use Opus Clip in India (wedge non-EN) | https://youtu.be/ag993od3cEI | 2023-06-08 | Short | opus clip alternative |
| 254 728 | 4 270 | Stephanie Garcia | ❌ Everyone is using Opus Clip WRONG | https://youtu.be/jEkjM5RV5qA | 2023-06-20 | Short | opus clip alternative |
| 107 597 | 1 560 | AI Marketry | Opus Clip Alternative — Long → Shorts | https://youtu.be/WPTw6PEgYyY | 2023-09-24 | Long | opus clip alternative |
| 53 063 | 30 200 | Kadak Content | Tool Name Opus Clip @opusclip | https://youtu.be/eJ_TPoT41pU | 2024-12-16 | Short | opus clip alternative |
| 33 302 | 2 890 | Anil Chandra Naidu | Free Open-Source Opus Clip Alternative | https://youtu.be/aJT-kRASzfE | 2026-07-29 | Long | opus clip alternative |
| 209 457 | 31 900 | Trent Kingdom | 7 AI Tools For Faceless Shorts/TikToks: Better Than Opus Clip | https://youtu.be/baj5mm0XJi0 | 2023-07-07 | Long | opus clip alternative |
| 194 773 | 1 590 | Eddie  AI | Claude Code Can Now Clip ANY Video (Free Skill) — angle "nouvel outil" | https://youtu.be/IY08-3TS2o8 | 2026-10-22 | Long | opus clip alternative |
| 158 440 | 110 000 | Ali Solanki | How to Make $500/day by Clipping (Klap vs Opus) | https://youtu.be/U5OxFZHdNTM | 2026-11-10 | Long | opus clip alternative |
| 109 024 | 2 020 | Sagar Search | Opus clip kaise use kare (hindi) | https://youtu.be/bTMbRLrSFos | 2024-10-27 | Long | opus clip alternative |
| 81 879 | 16 900 | Jono Bacon | Is OpusClip too good to be true? | https://youtu.be/u3EaM1W4iTQ | 2025-06-10 | Long | opus clip alternative |
| 51 368 | 369 000 | Dan - Smart Tutorials | 5 Best Opus Clip Alternatives (2026) | https://youtu.be/JgLoNm9lJ1c | 2026-10-20 | Long | opus clip alternative |
| 1 711 694 | 3 970 | Alex Price-Hunt | Steal these 5 visual hooks | https://youtu.be/m8J7t1JXCLA | 2025-01-18 | Short | visual hooks |
| 1 254 620 | 2 490 | Trikify-X | Viral Video Hook Ideas For High Retention | https://youtu.be/dvDJdpBlm9s | 2026-10-06 | Short | visual hooks |
| 848 474 | 18 100 | Hemant Vyas | Viral Hooks Ideas for Reels and Videos | https://youtu.be/O65BfiQKj1Q | 2024-04-02 | Short | visual hooks |
| 820 201 | 26 400 | Caroline Aprilia | Tutor ngedit visual hook | https://youtu.be/mn-zne9nAHk | 2024-09-24 | Short | visual hooks |
| 596 198 | 1 170 | RiseVoice | Steal these 5 visual hooks to go VIRAL | https://youtu.be/nmOPBzEQ34Y | 2024-11-02 | Short | visual hooks |
| 552 540 | 426 | Viral Hooks | Viral Transitional hooks | https://youtu.be/4zJAZdYpRdw | 2024-10-16 | Short | visual hooks |
| 6 140 293 | 190 000 | Learn By Leo | How to edit SO good your viewers get addicted | https://youtu.be/sLgHqZSe2o0 | 2024-03-19 | Long | visual hooks |
| 1 225 077 | 493 000 | Kallaway | Give me 15 mins, and I'll make your hooks | https://youtu.be/2byPP_9F0-Q | 2025-07-03 | Long | visual hooks |
| 906 669 | 493 000 | Kallaway | How to Create Irresistible Hooks | https://youtu.be/LmXpbP7dD48 | 2024-12-19 | Long | visual hooks |
| 634 242 | 44 400 | Anmol_type. | Boost Your CREATIVITY in Capcut with Premium | https://youtu.be/UrdTCE9GlK4 | 2025-10-23 | Long | visual hooks |
| 402 477 | 1 780 000 | NSB Pictures | How to Create VIRAL VIDEO HOOKS | https://youtu.be/_1FOJwqpZk8 | 2025-10-31 | Long | visual hooks |
| 1 391 379 | 7 710 | Bitz Digitech | How to generate leads for free | https://youtu.be/dfyhuQXc08M | 2024-08-26 | Short | generate leads for free |
| 902 038 | 7 710 | Bitz Digitech | How to generate leads for free using google maps | https://youtu.be/gLEraTFdjpg | 2025-07-03 | Short | generate leads for free |
| 462 122 | 911 | Marketing Expert | How to Generate 2000 Leads in Just 10 Min | https://youtu.be/Lvymp3TAeiA | 2024-08-23 | Short | generate leads for free |
| 341 754 | 7 710 | Bitz Digitech | How to generate leads for free | https://youtu.be/pWraEnNP1tc | 2025-05-06 | Short | generate leads for free |
| 1 629 108 | 431 000 | Alex Cattoni | The Instagram DM Strategy That Got Me Over 6 figures | https://youtu.be/a4QDpAYEh1Q | 2026-07-08 | Long | generate leads for free |
| 958 541 | 288 000 | Helena Liu | Using ChatGPT to Generate 1000s of Leads | https://youtu.be/XgclEibeoGc | 2024-07-15 | Long | generate leads for free |
| 31 139 881 | 66 500 | Riggy Vibes | Chowmein Ka Chakravyuh #ai | https://youtu.be/GYhyw7Ys6zw | 2026-07-20 | Short | ai short drama |
| 15 337 600 | 3 800 000 | Storys Meow | Nobody believed in them... until THIS happened | https://youtu.be/W7e1Xlw2954 | 2025-06-05 | Short | ai short drama |
| 8 836 543 | 70 500 | Usa Story | Secret Mother Revealed at Billionaire Wedding | https://youtu.be/AHfYPT0nAlI | 2026-06-17 | Short | ai short drama |
| 6 162 940 | 57 000 | Mateus Levi | cdramas behind the scenes | https://youtu.be/u67wdLvWj4o | 2026-06-15 | Short | ai short drama |
| 2 989 818 | 8 470 | Zeetalx Studio | She Was Humiliated at School — Then Her 8 Billionaire... | https://youtu.be/QfZsicnqhWA | 2026-10-16 | Long | ai short drama |
| 2 955 114 | 13 900 | Karma ai films | STRANDED: Survival Island — AI Short Film | https://youtu.be/ziw03BIcqdU | 2026-05-10 | Long | ai short drama |
| 1 763 702 | 1 050 000 | Max Barskih | RESET — AI Sci-Fi Short Film | https://youtu.be/BMLTQ0ouz1U | 2026-09-09 | Long | ai short drama |
| 1 597 480 | 28 200 | Suno Zara | FORCED MARRIAGE — Love Lies | https://youtu.be/ujpugomexjA | 2026-08-04 | Long | ai short drama |
| 1 548 737 | 9 790 | Sunehri Qissay | Ghareeb Larki Ki Zindagi Badal Gayi | https://youtu.be/qttLRuPE6rE | 2026-09-09 | Long | ai short drama |
| 701 027 184 | 1 560 000 | Toon Stories | Dadaji Ka Mango Tree | https://youtu.be/dH4gxobvr9I | 2025-03-31 | Short | ai story video |
| 248 414 135 | 246 000 | Manoranjan Tales | AI animation cat video | https://youtu.be/GYZJsM7sOKU | 2025-04-30 | Short | ai story video |
| 178 973 337 | 376 000 | Cozy Village Tales | The Little Tree Hut That Saved Their Farm (Ghibli) | https://youtu.be/95EGhuiNAIk | 2026-09-09 | Short | ai story video |
| 75 639 326 | 43 700 | AIVEVO | AI - Story | https://youtu.be/B2fPYlGKdXM | 2014-12-03 | Long | ai story video |
| 8 989 695 | 17 100 | AB Toon Tv | A Mysterious Shadow Appeared in the Foggy Night | https://youtu.be/my7qc0E0IbI | 2026-11-01 | Long | ai story video |
| 7 360 365 | 16 600 | AI Cinema Stories | hindi story — wife leaves poor husband | https://youtu.be/dEM6ZdDLoMI | 2026-07-17 | Long | ai story video |
| 6 620 631 | 22 200 | MB TOON STORY | hindi story — lazy wife | https://youtu.be/Fm8m1RsrTmg | 2026-09-23 | Long | ai story video |
| 153 567 832 | 220 000 | kitten Storys | The poor kitten has the Transformer | https://youtu.be/RM9-6FfZdgg | 2025-09-14 | Short | ai short film |
| 65 356 611 | 440 000 | little fairy | The Cat's Transformation | https://youtu.be/f7SF7tWQUuU | 2025-07-04 | Short | ai short film |
| 48 020 875 | 109 000 | GENER8ION | STORM starring Yung Lean | https://youtu.be/x6_mbnsh6VU | 2026-04-24 | Long | ai short film |
| 14 083 997 | 31 000 | Forevergreen Film | FOREVERGREEN — Academy Award-nominated animated | https://youtu.be/B4EPW7JUMTM | 2025-11-21 | Long | ai short film |
| 8 034 872 | 22 800 | Distant AI | Mega Tsunami Destroys A City | https://youtu.be/lP562WKytkY | 2025-04-09 | Long | ai short film |

**Formats gagnants à répliquer** :
- « Everyone is doing X WRONG » (pattern mistake)
- « N tools better than Opus Clip » (listicle comparatif)
- « [Nouvel outil] can now do what Opus does » (angle nouveauté)
- Tutoriels localisés par langue (hindi, espagnol — la niche non-EN)

**Nos vidéos à produire** :
1. « Opus Clip alternative that shows you the LEADS (not just views) »
2. Le benchmark head-to-head 10-20 vidéos FR (= contenu P0 aussi)
3. « Everyone is using Opus Clip wrong — here's what actually matters »

---

## 🟡 PRIORITÉ 2 — sous-niches leadgen

`social media lead generation` est dominé par les grosses chaînes
(4,6M subs) mais le **long tail des "visual hooks"** perce —
« Steal these 5 visual hooks » : 1,7M vues sur une chaîne de 3 970 subs
(voir tableau des vidéos gagnantes).

**À creuser au prochain scan** (termes plus précis à tester) :
- `how to get coaching clients`
- `video hooks examples`, `viral hooks tutorial`
- `faceless video`, `youtube automation` (cluster aspirant, idx 22-27)
- `repurpose podcast`, `long video to shorts`, `youtube to shorts`
- `opus clip` (tutoriels), `opus clip tutorial`, `opus clip vs`

`repurpose content` (3/10) : demande réelle mais résultats mélangés
avec le "reuse" lifestyle → écrire les angles précis plutôt que le terme.

`marketing for coaches` (2/10) : audience présente mais SERP noyée dans
le contenu hindi/allemand → viser `get coaching clients`, `webinar funnel`.

---

## 🔴 À écarter

- **`video analyzer`** → retourne des analyseurs de spectre/metal.
  Mauvaise intention de recherche. (Reste OK côté Google Ads/SEO où
  le contexte outil est plus clair, mais inutilisable en titre YouTube.)
- **`hook generator`** → générateurs électriques. Confirme la règle :
  les features ne se cherchent pas — seuls l'audience et l'outcome
  se cherchent.
- **`vsl maker` / `vsl analyzer`** → ~0 de demande partout.

## Principes dégagés

1. **Intent audience > features** : les gens cherchent « opus clip
   alternative », jamais « ai hook generator ».
2. **Le micro-canal qui rank = feu vert** : quand des chaînes <5k subs
   font >500k vues, l'algo pousse le sujet — on peut y entrer.
3. **Chaque vidéo = un outil gratuit derrière** : lier vers le Video
   Lead Score / Hook Generator → emails → influra.
4. **Les stats de notre propre chaîne = les créas ads** (flywheel).
