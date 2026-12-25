# Data Analytics Studio 2027 — Freddy Asiani

[Version actuelle](https://frederic-asiani.github.io/index.html) | [English portfolio](https://frederic-asiani.github.io/en/)

**Finance & politiques publiques | Data Analyst certifié Google | Économiste**

[Portfolio bilingue](https://frederic-asiani.github.io/index.html) · [Observatoire économique RDC](https://frederic-asiani.github.io/projets/08-observatoire-rdc/) · [Profil GitHub](https://github.com/Frederic-Asiani)

Cette édition présente 13 projets, 5 laboratoires SQLite et 30 requêtes testées, deux démonstrations financières interactives, trois séries WDI 2015–2024, des études BI, des CV FR/EN compilés à partir des propres sources moderncv de Freddy Asiani, huit publications MPRA et deux ouvrages. Les simulations utilisent des données synthétiques clairement signalées ; les séries WDI et FMI sont sourcées. Les rapports originaux et publications sont distincts des démonstrations.

## Sélection pour le recrutement

1. [Rapport Power BI interactif](https://frederic-asiani.github.io/projets/06-powerbi/) : rapport public d'origine ; [contrôle de qualité](https://frederic-asiani.github.io/projets/06-powerbi/#qualite).
2. [Tableau de bord bancaire Excel](https://frederic-asiani.github.io/projets/05-analyse-bancaire-excel/) : synthèse agrégée anonymisée, 500 clients et 20 agences ; origine non établie ; [contrôle de qualité](https://frederic-asiani.github.io/projets/05-analyse-bancaire-excel/#qualite).
3. [SQL appliqué à la data analyse — édition révisée](docs/presentations/SQL-For-Data-Freddy-Asiani-2026-Revision.pdf) : 32 diapositives, original et source LaTeX accessibles.

[Voir les trois travaux sélectionnés](https://frederic-asiani.github.io/index.html#selection). Les travaux de recherche historiques restent accessibles dans la rubrique [Recherche et publications](https://frederic-asiani.github.io/index.html#publications).

## Présentations pédagogiques LaTeX

Les deux supports originaux de janvier 2026 (83 diapositives) sont conservés. Les éditions révisées du 25 décembre 2026 (73 diapositives) reprennent le thème Beamer Warsaw avec corrections méthodologiques et assistance technique. Les sources et PDF sont disponibles à côté des originaux.

| Support | Édition originale | Édition révisée |
| :--- | :--- | :--- |
| SQL appliqué à la data analyse | [PDF 42 p.](docs/presentations/SQL-For-Data-Freddy-Asiani-2026.pdf) · [.tex](docs/presentations/SQL-For-Data-Freddy-Asiani-2026.tex) | [PDF 32 p.](docs/presentations/SQL-For-Data-Freddy-Asiani-2026-Revision.pdf) · [.tex](docs/presentations/SQL-For-Data-Freddy-Asiani-2026-Revision.tex) |
| Statistiques appliquées | [PDF 41 p.](docs/presentations/Stats-For-Data-Freddy-Asiani-2026.pdf) · [.tex](docs/presentations/Stats-For-Data-Freddy-Asiani-2026.tex) | [PDF 41 p.](docs/presentations/Stats-For-Data-Freddy-Asiani-2026-Revision.pdf) · [.tex](docs/presentations/Stats-For-Data-Freddy-Asiani-2026-Revision.tex) |

[Notes de lecture et précisions](https://frederic-asiani.github.io/docs/presentations/notes-de-lecture.html).

## Contrôles qualité (25 décembre 2026)

Les résultats des 30 requêtes des cinq laboratoires SQL et les 18 exports CSV ont été rapprochés. Les études synthétiques Excel ont fait l'objet de 195 recalculs des scénarios de filtre. Les instantanés WDI et FMI ont été vérifiés, ainsi que deux sélections du rapport Power BI original ; les rapports Tableau ont fait l'objet d'une revue fondée sur les captures d'origine, sans validation de leurs données détaillées ni de leur interactivité. Ces contrôles documentent les limites **sans transformer les études pédagogiques en missions clients**.

- [Power BI : vérification source et KPI](projets/06-powerbi/index.html#qualite)
- [Excel bancaire : cohérence et rapprochements](projets/05-analyse-bancaire-excel/index.html#qualite)
- [Tableau : revue des deux rapports](docs/audit-qualite-tableau.html)
- Chaque étude locale comporte désormais une section « Contrôles, limites et recommandations » ; les données d'origine sont préservées.

## Architecture actuelle

- `index.html` et `en/index.html` : accueil français et anglais.
- `assets/css/base.css` : système visuel commun et styles des études.
- `assets/css/studio.css` : en-tête, pied de page, accueil et études harmonisés.
- `assets/js/` : contrôles partagés (menu/thème), laboratoire financier, observatoire et moteur SQL.
- `projets/` : onze études locales (HTML, sources, données et résultats), complétées par les rapports externes publics.
- `vendor/` : moteur SQLite sql.js 1.13.0 et licence MIT, hébergé localement.
- `docs/` : benchmark, présentation GitHub, CV LaTeX publics, supports pédagogiques originaux et révisés (`docs/presentations/`).
- Les PDF de profil restent accessibles aux mêmes adresses.

## Exécution

```bash
python -m http.server 8000
```

Ouvrir http://localhost:8000/ (ou /en/). Les laboratoires fonctionnent dans le navigateur sans backend. Les éléments nécessaires au déploiement et la procédure de contrôle sont décrits dans [DEPLOIEMENT_GITHUB.md](DEPLOIEMENT_GITHUB.md).

## Validation

[Rapport de tests du socle technique](QA-portfolio-studio.json) : navigation et filtres FR/EN, 30 requêtes WASM, données WDI, export, thèmes, affichage mobile et PDF. Le benchmark est [ici](docs/BENCHMARK-INTERNATIONAL-2027.md). Les versions historiques sont conservées dans la branche Git d'archive, sans encombrer la version active.

Toutes les études emploient désormais le même en-tête, le même pied de page, la palette Studio, et une navigation entre études. Le thème sélectionné reste actif au passage d’une page à l’autre.

Les études existantes en français restent identifiées comme telles dans le catalogue anglais. L’observatoire a une page FR et une page EN reliées directement par le sélecteur de langue.

## Trois études Excel et Python complémentaires

- [Finance publique et inflation — Python](https://frederic-asiani.github.io/projets/09-python-macro-finance/) : données FMI WEO 2015–2024, scripts et notebook.
- [Pilotage des créances clients — Excel](https://frederic-asiani.github.io/projets/10-excel-recouvrement/) : classeur natif de 240 factures fictives.
- [Suivi des programmes publics — Excel](https://frederic-asiani.github.io/projets/11-excel-programmes-publics/) : 96 observations synthétiques.

Chaque nouvelle étude dispose d’une page française et anglaise, d’un aperçu calculé à partir de données vérifiées et d’un lien vers le dépôt indépendant. Les aperçus de classeurs proviennent des fichiers réels, pas d’une maquette.
