CREATE TABLE budget_programmes (
 secteur TEXT NOT NULL, trimestre TEXT NOT NULL,
 budget_prevu INTEGER NOT NULL CHECK(budget_prevu>=0),
 depenses INTEGER NOT NULL CHECK(depenses>=0),
 objectif_physique INTEGER NOT NULL CHECK(objectif_physique>0),
 realise_physique INTEGER NOT NULL CHECK(realise_physique>=0),
 PRIMARY KEY(secteur,trimestre)
);
INSERT INTO budget_programmes VALUES
 ('Santé','T1',18000,16700,300,268),
 ('Éducation','T1',12000,11300,240,216),
 ('Infrastructures','T1',16000,18000,12,9),
 ('Santé','T2',20000,17600,320,280),
 ('Éducation','T2',14000,14700,260,251),
 ('Infrastructures','T2',18000,16000,14,10);
CREATE TABLE transactions (
 id INTEGER PRIMARY KEY, libelle TEXT NOT NULL,
 type_transaction TEXT NOT NULL CHECK(type_transaction IN ('CREDIT','DEBIT')),
 montant_usd INTEGER NOT NULL CHECK(montant_usd>=0)
);
INSERT INTO transactions VALUES
 (1,'Vente client','CREDIT',1200),
 (2,'Fournisseur','DEBIT',350),
 (3,'Transport','DEBIT',45),
 (4,'Vente client','CREDIT',800),
 (5,'Loyer','DEBIT',420);
