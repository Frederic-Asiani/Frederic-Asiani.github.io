# Laboratoires SQL interactifs

Cinq laboratoires de démonstration, six requêtes par laboratoire, 30 requêtes testées sur des données synthétiques. Le moteur sql.js (SQLite WebAssembly 1.13.0) est hébergé localement dans `vendor/`.

Servir le site via HTTP (`python -m http.server 8000`). Ouvrir une étude SQL, attendre le badge SQLite prêt puis sélectionner une requête, exécuter et exporter les résultats en CSV. Les requêtes modifiantes sont bloquées ; la base de démonstration ne persiste aucune modification. Les alertes et métriques sont pédagogiques, non des résultats de clients réels.

[Contrôles de la version actuelle](QA-portfolio-studio.json).
