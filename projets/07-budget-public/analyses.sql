-- Execution globale
SELECT SUM(budget_prevu) AS budget_prevu_usd, SUM(depenses) AS depenses_usd, SUM(depenses-budget_prevu) AS ecart_usd, ROUND(100.0*SUM(depenses)/NULLIF(SUM(budget_prevu),0),2) AS execution_pct FROM budget_programmes;

-- Ecart par secteur
SELECT secteur, SUM(budget_prevu) AS budget_prevu_usd, SUM(depenses) AS depenses_usd, SUM(depenses-budget_prevu) AS ecart_usd FROM budget_programmes GROUP BY secteur ORDER BY ecart_usd DESC;

-- Depassements a examiner
SELECT secteur, trimestre, budget_prevu, depenses, depenses-budget_prevu AS ecart_usd FROM budget_programmes WHERE depenses>budget_prevu ORDER BY ecart_usd DESC;

-- Execution par trimestre
SELECT trimestre, SUM(budget_prevu) AS budget_prevu_usd, SUM(depenses) AS depenses_usd, ROUND(100.0*SUM(depenses)/NULLIF(SUM(budget_prevu),0),2) AS execution_pct FROM budget_programmes GROUP BY trimestre ORDER BY trimestre;

-- Realisation physique par secteur
SELECT secteur, trimestre, objectif_physique, realise_physique, ROUND(100.0*realise_physique/NULLIF(objectif_physique,0),2) AS realisation_pct FROM budget_programmes ORDER BY secteur,trimestre;

-- Filtrer les sorties de tresorerie
SELECT id, libelle, type_transaction, montant_usd FROM transactions WHERE montant_usd>=300 AND type_transaction='DEBIT' ORDER BY id;
