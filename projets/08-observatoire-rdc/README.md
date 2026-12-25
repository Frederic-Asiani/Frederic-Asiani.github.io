# Observatoire RDC | Croissance, PIB réel par habitant et accès à l’électricité

**Données publiques :** World Development Indicators (Banque mondiale), code pays COD, 2015–2024, extraction 25 décembre 2026 ; date de dernière mise à jour WDI signalée par l'API : 16 décembre 2026. L'année 2024 est la borne du jeu de données choisi, et non l'affirmation qu'aucune donnée plus récente n'existe.

## Question

Comment distinguer la dynamique de croissance de l’économie, le PIB réel par habitant et un indicateur d'accès aux services essentiels en RDC ? Ces indicateurs décrivent des dimensions différentes ; ils ne permettent pas d'établir à eux seuls une causalité.

| Indicateur | Code WDI | Unité |
|---|---|---|
| Croissance du PIB réel | NY.GDP.MKTP.KD.ZG | % annuel |
| PIB réel par habitant | NY.GDP.PCAP.KD | dollars US constants de 2015 |
| Accès à l’électricité | EG.ELC.ACCS.ZS | % de la population |

Sources : [croissance](https://data.worldbank.org/indicator/NY.GDP.MKTP.KD.ZG?locations=CD), [PIB réel par habitant](https://data.worldbank.org/indicator/NY.GDP.PCAP.KD?locations=CD), [électricité](https://data.worldbank.org/indicator/EG.ELC.ACCS.ZS?locations=CD), [documentation API](https://datahelpdesk.worldbank.org/knowledgebase/articles/889392).

## Reproduction

`python extract.py --output-dir snapshots/AAAA-MM-JJ` récupère les séries WDI, vérifie les codes pays/indicateurs, les 10 dates uniques et l'absence de valeurs manquantes sur cette fenêtre, puis écrit `wdi.csv` et `wdi.json` dans un nouveau répertoire de collecte. L'extracteur refuse d'écraser l'instantané publié ou un fichier existant. Comparer les révisions et recalculer les artefacts (graphiques, KPI, notes) avant une promotion du nouvel instantané. Le code R `analyse.R`, lancé dans le dossier du projet, utilise le CSV et reproduit les mesures descriptives. Les données enregistrées sont un instantané reproductible ; toute nouvelle extraction peut différer après révision.

### Résultats calculés à partir du CSV

- Croissance du PIB réel : 6,10 % en 2024, contre 8,53 % en 2023 (−2,43 points de pourcentage) ; le PIB réel a augmenté, mais la croissance a ralenti.
- PIB par habitant en dollars constants 2015 : 495,83 en 2015 et 554,12 en 2024, soit +11,76 % sur la période. Cela ne mesure pas le revenu individuel, la répartition ou le pouvoir d'achat courant.
- Accès à l'électricité : 16,6 % en 2015 et 22,5 % en 2024 (+5,9 points). L'indicateur d'accès ne mesure pas directement la fiabilité ni la qualité de l'approvisionnement.

**Limites :** agrégats nationaux, absence d'analyse causale et de ventilation provinciale, définitions et révisions WDI. Ne pas comparer les unités sur un même axe. Aucune donnée administrative confidentielle.
