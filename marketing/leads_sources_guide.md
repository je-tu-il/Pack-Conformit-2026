# 🎯 Guide Express : Où trouver 50 à 100 prospects qualifiés en 10 minutes
### Comment remplir votre fichier `leads.csv` gratuitement et légalement

Pour vendre une offre à 9,90 €, un taux de conversion de 2% à 5% sur 50 à 100 emails ciblés suffit amplement pour déclencher vos premières ventes (10 € à 50 € de CA).

Voici les 3 méthodes les plus rapides :

---

## Méthode 1 : Google Maps (Agences web, graphistes, consultants locaux)
1. Ouvrez Google Maps sur une grande ville (ex: Nantes, Bordeaux, Lyon, Lille, Toulouse).
2. Tapez : `agence web`, `consultant marketing`, `graphiste freelance`, ou `expert comptable`.
3. Cliquez sur chaque fiche :
   - Récupérez l'adresse du site web ou l'email affiché (souvent `contact@...` ou sur la page Contact / Mentions Légales).
   - Notez le prénom du fondateur (souvent sur la page "À propos" ou "L'équipe").
4. Remplissez 20 lignes en 10 minutes.

---

## Méthode 2 : Annuaires Publics d'Entreprises (Pappers / Societe.com)
1. Rendez-vous sur [pappers.fr](https://www.pappers.fr) (gratuit, données INPI officielles).
2. Filtrez par code NAF :
   - `62.01Z` : Programmation informatique
   - `70.22Z` : Conseil pour les affaires et autres conseils de gestion
   - `73.11Z` : Activités des agences de publicité
3. Vous obtenez les créations récentes de micro-entreprises et SASU. Vous pouvez vérifier les coordonnées publiques du dirigeant.

---

## Méthode 3 : LinkedIn & Communautés d'Indépendants
1. Tapez dans la barre de recherche LinkedIn : `Freelance OR Développeur OR Consultant AND "France"`.
2. Repérez les profils avec le badge "Open to Work" ou "Freelance".
3. Contactez-les directement par Message Privé avec le script fourni dans `marketing/cold_email_sequences.md`, ou trouvez leur email pro sur leur portfolio.

---

## Format à respecter dans `marketing/leads.csv`
Créez un fichier `leads.csv` dans le dossier `marketing` avec cette structure :
```csv
email,prenom,nom,entreprise,domaine
contact@mon-agence.fr,Alexandre,Dupont,Agence Alpha,Web
sarah.dev@gmail.com,Sarah,Lambert,Lambert Dev,Tech
```
Le script d'envoi automatique `send_campaign.py` lira directement ces colonnes pour personnaliser chaque message.
