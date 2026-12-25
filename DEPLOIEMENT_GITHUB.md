# Publication — Data Analytics Studio 2027

Le dépôt est la source unique du site. Le workflow `.github/workflows/deploy.yml` copie les seuls fichiers de production dans `site/` puis publie sur la branche `gh-pages`. Pas d'archive ZIP intermédiaire, pas d'ancien fichier HTML/CSS à la racine.

1. Modifier les sources actives dans `main`.
2. Tester localement via `python -m http.server 8000`.
3. Contrôler l'exécution du workflow GitHub Actions et le site public.
4. Ne pas changer la source GitHub Pages si elle fonctionne.

L'ancienne version complète est conservée dans la branche `archive/portfolio-v13-before-cleanup`. Les pages d'études en cours, les deux CV PDF, les jeux de données et le moteur SQL ont été préservés.
