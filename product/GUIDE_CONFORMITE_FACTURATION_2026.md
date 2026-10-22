# 📘 Facturation Électronique 2026 : Le Guide Pratique & Réglementaire
### Économisez jusqu'à 15 000 € d'amendes et sécurisez vos encaissements dès maintenant
*Édition Pixelthings — Conforme à l'Arrêté du 15 octobre 2024 et à l'article 242 nonies A de l'annexe II au CGI.*

---

## 🧭 Sommaire Exécutif
1. **L'Urgence du Calendrier : Où en sommes-nous aujourd'hui ?**
2. **L'Évolution Majeure : Fin de la saisie sur le Portail Public (PPF)**
3. **Les 4 Nouvelles Mentions Obligatoires (2026)**
4. **Comprendre les Formats : Factur-X, UBL, CII**
5. **E-Invoicing vs E-Reporting : Ce que vous devez déclarer**
6. **Plan d'Action Immédiat en 4 Étapes**
7. **Barème des Sanctions en cas de non-conformité**

---

## 1. 📅 L'Urgence du Calendrier : Où en sommes-nous ?

La réforme de la facturation électronique s'applique selon un calendrier progressif mais **absolument contraignant** :

### Depuis le 1er Septembre 2026 :
* **Obligation de RÉCEPTION pour 100% des entreprises et indépendants** : Toute entité assujettie à la TVA en France (y compris les micro-entreprises et freelances en franchise en base de TVA) doit être techniquement capable de recevoir des factures électroniques conformes de ses fournisseurs.
* **Obligation d'ÉMISSION** pour les Grandes Entreprises (GE) et Entreprises de Taille Intermédiaire (ETI).

### À compter du 1er Septembre 2027 :
* **Généralisation de l'Obligation d'ÉMISSION** pour l'intégralité des Petites et Moyennes Entreprises (PME), micro-entreprises, artisans et professions libérales.

> ⚠️ **Attention au piège fréquent :** "Je suis micro-entrepreneur, je n'émets pas encore de factures électroniques donc je ne suis pas concerné." **FAUX.** Vos fournisseurs (téléphonie, hébergement web, logiciels, sous-traitants ETI) vous transmettent désormais leurs factures sous format électronique via une plateforme. Si vous n'êtes pas raccordé, vos factures s'égarent et votre comptabilité devient non conforme.

---

## 2. 🏛️ L'Évolution Majeure : Fin de la saisie directe sur le PPF

L'État français a clarifié et simplifié l'architecture de la réforme (décision du 15 octobre 2024) :
- **Le PPF (Portail Public de Facturation)** ne propose **PAS de portail de saisie gratuit** pour éditer ou valider manuellement vos factures en ligne.
- Le PPF se concentre exclusivement sur deux rôles d'infrastructure étatique :
  1. **L'Annuaire Central** : La base de données recensant toutes les entreprises françaises et indiquant via quelle plateforme elles reçoivent leurs flux.
  2. **Le Concentrateur Fiscal** : Le canal technique qui transmet les données de TVA et de facturation à la DGFiP.

### Les 2 Acteurs Opérationnels :
1. **Les Plateformes Agréées (PA / PDP)** : Prestataires certifiés par l'administration pour émettre, recevoir et acheminer directement les flux entre acheteurs et vendeurs.
2. **Les Opérateurs de Dématérialisation (OD) / Logiciels de Facturation** : Les outils de gestion (comme FactureFast, votre outil de facturation ou vos modèles conformes) qui génèrent les factures au bon format (Factur-X) et se connectent aux PDP ou à l'annuaire.

---

## 3. ✍️ Les 4 Nouvelles Mentions Obligatoires (Article 242 nonies A CGI)

Chaque facture émise doit impérativement comporter, en plus des mentions classiques, ces **4 nouvelles données légales** :

### 1️⃣ Le Numéro SIREN de l'Acheteur (Client Professionnel)
- Indispensable pour l'adressage automatique dans l'annuaire central de l'État.
- Doit être valide (vérifié par l'algorithme de Luhn sur 9 chiffres).

### 2️⃣ L'Adresse de Livraison des Biens
- Obligatoire dès lors que le lieu de livraison physique des marchandises ou matériels diffère de l'adresse du siège social ou de facturation du client.

### 3️⃣ La Catégorie de l'Opération
Elle détermine la date d'exigibilité de la TVA pour le fisc. La mention expresse doit figurer clairement :
- `Livraison de biens (LB)`
- `Prestation de services (PS)`
- `Opération mixte (LBPS)` (ex: vente de matériel avec installation)

### 4️⃣ L'Option pour le Paiement de la Taxe d'après les Débits
- Obligatoire si le prestataire de services a exercé cette option fiscale auprès des impôts.
- Mention type à faire figurer : *"Option pour le paiement de la taxe d'après les débits"*. Si non exercée, la TVA sur prestations reste due à l'encaissement.

---

## 4. 📄 Comprendre les Formats : Qu'est-ce que Factur-X ?

Un simple fichier Word converti en PDF classique **n'est plus une facture électronique** au sens de la loi.
La facture électronique légale doit être structurée :

* **Le format hybride Factur-X (Norme Franco-Allemande EN 16931)** :
  - C'est un document visuel **PDF/A-3** (lisible à l'œil nu par un humain) contenant un fichier informatique **XML structuré** embarqué dans ses métadonnées.
  - C'est le standard de référence recommandé pour les indépendants et TPE car il concilie lisibilité immédiate et traitement automatique par les logiciels comptables.
* **Les formats 100% structurés (UBL / CII)** :
  - Fichiers purement informatiques sans rendu visuel par défaut, traités d'ordinateur à ordinateur par les grands groupes.

---

## 5. 📊 E-Invoicing vs E-Reporting : La Règle Claire

| Type de Flux | Destination | Mécanisme |
|---|---|---|
| **B2B Domestique** (Entre 2 entreprises françaises assujetties) | Autre pro français | **E-Invoicing** (Acheminement de la facture électronique complète via plateforme) |
| **B2C** (Vente à un particulier) | Client particulier | **E-Reporting** (Envoi d'une synthèse périodique des montants et de TVA à la DGFiP) |
| **B2B International / Export** (Client UE ou hors-UE) | Client étranger | **E-Reporting** (Facturation classique au client + transmission des données au fisc) |

---

## 6. 🚀 Plan d'Action Immédiat en 4 Étapes

1. **Vérifier ses modèles de factures dès aujourd'hui** : Intégrez immédiatement les 4 mentions obligatoires avec notre modèle fourni. Même avant septembre 2027, vos clients ETI ou grands comptes peuvent déjà vous refuser vos factures si ces mentions manquent !
2. **Collecter les SIREN et adresses de livraison de vos clients** : Utilisez nos modèles de courriers types pré-rédigés pour mettre à jour votre fichier client en 48 heures.
3. **Choisir une solution de réception (Plateforme / OD)** : Déclarez votre plateforme de réception dans l'annuaire central pour ne rater aucune facture de fournisseur.
4. **Vérifier la validité des SIREN** : Utilisez notre vérificateur d'audit interactif pour vous assurer qu'aucune faute de frappe n'invalide vos factures.

---

## 7. ⚖️ Sanctions Prévues par le Code Général des Impôts

L'administration fiscale a fixé des pénalités strictes pour garantir le respect de la transition :

- **Non-respect de l'obligation de facturation électronique (e-invoicing)** : **15 € par facture** non émise sous format électronique, dans la limite de **15 000 € par année civile**.
- **Défaut de déclaration e-reporting** : **250 € par omission ou manquement**, dans la limite de **15 000 € par an**.
- **Mention obligatoire manquante ou inexacte** : **15 € par mention** dans la limite légale.
- **Risque commercial direct** : Blocage du paiement par le client ou son service comptable automatique pour facture non recevable.

---
*Ce document est fourni par Pixelthings à titre d'information et d'outil opérationnel de conformité.*
