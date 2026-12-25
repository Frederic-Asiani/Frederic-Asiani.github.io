# Budget public & trésorerie — laboratoire SQLite

Cas pédagogique inédit, entièrement fictif, sans lien avec une institution réelle ou un dossier professionnel. Six lignes de budget sur deux trimestres et trois secteurs ; cinq mouvements de trésorerie. Les montants sont en USD. Les objectifs physiques sont spécifiques à chaque secteur : prestations de santé, activités éducatives et infrastructures, et ne doivent pas être additionnés entre secteurs.

## Reproduire
Importer `schema.sql` dans SQLite ou ouvrir directement `budget_demo.sqlite`, puis exécuter `analyses.sql`. Le tableau de bord sur la page d'accueil utilise les mêmes données. Les six requêtes ont été exécutées dans SQLite ; résultats enregistrés dans `resultats_valides.json`. Les CSV contiennent exactement les deux tables.

Le budget global vaut 98 000 USD, les dépenses 94 300 USD, soit une exécution de 96,22 %. Deux lignes dépassent leur budget (infrastructures T1 : 2 000 USD ; éducation T2 : 700 USD). Un taux d'exécution financier ne mesure pas directement la qualité, l'effet ou la réalisation physique d'une politique publique.
