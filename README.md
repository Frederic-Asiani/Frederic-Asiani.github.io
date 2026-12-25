# Data Analytics Studio 2027 — Freddy Asiani

**Finance & politiques publiques | Data Analyst certifié Google | Économiste**

[Portfolio bilingue](https://frederic-asiani.github.io/index.html) · [Observatoire économique RDC](https://frederic-asiani.github.io/projets/08-observatoire-rdc/) · [Profil GitHub](https://github.com/Frederic-Asiani)

Cette édition présente 10 projets, 5 laboratoires SQLite et 30 requêtes testées, deux démonstrations financières interactives, trois séries WDI 2015–2024, des études BI, des CV FR/EN, huit publications MPRA et deux ouvrages. Les cas de démonstration sont explicitement fictifs. Les données WDI sont sourcées.

## Architecture actuelle

- `index.html` et `en/index.html` : accueil français et anglais.
- `assets/css/base.css` : système visuel commun et styles des études.
- `assets/css/studio.css` : en-tête, pied de page, accueil et études harmonisés.
- `assets/js/` : contrôles partagés (menu/thème), laboratoire financier, observatoire et moteur SQL.
- `projets/` : huit études locales (HTML, sources, données et résultats), complétées par les rapports externes publics.
- `vendor/` : moteur SQLite sql.js 1.13.0 et licence MIT, hébergé localement.
- `docs/` : benchmark, sources, présentation GitHub et sources HTML d'impression des CV.
- Les PDF de profil restent accessibles aux mêmes adresses.

## Exécution

```bash
python -m http.server 8000
```

Ouvrir http://localhost:8000/ (ou /en/). Les laboratoires fonctionnent dans le navigateur sans backend. Les éléments nécessaires au déploiement et la procédure de contrôle sont décrits dans [DEPLOIEMENT_GITHUB.md](DEPLOIEMENT_GITHUB.md).

## Validation

[Tests actuels](QA-portfolio-studio.json) : navigation et filtres FR/EN, 30 requêtes WASM, données WDI, export, thèmes, affichage mobile et PDF. Le benchmark est [ici](docs/BENCHMARK-INTERNATIONAL-2027.md). Les versions historiques sont conservées dans la branche Git d'archive, sans encombrer la version active.

Toutes les études emploient désormais le même en-tête, le même pied de page, la palette Studio, et une navigation entre études. Le thème sélectionné reste actif au passage d’une page à l’autre.

Les études existantes en français restent identifiées comme telles dans le catalogue anglais. L’observatoire a une page FR et une page EN reliées directement par le sélecteur de langue.
