# 🌅 Guide de Lancement : Votre Machine de Revenus 2026

> **Mise à jour majeure effectuée :**
> 1. **Dossier PDF Haute Qualité Supérieure :** Généré en format vectoriel A4 haute définition ([`GUIDE_CONFORMITE_FACTURATION_2026.pdf`](product/GUIDE_CONFORMITE_FACTURATION_2026.pdf) - 764 Ko). Mise en page digne d'un cabinet de conseil (PwC/McKinsey), couverture prestige, diagrammes et typographies exécutives.
> 2. **Application Web SaaS & Abonnement à 10 $/mois :** Une plateforme web complète de mise en conformité automatique ([`funnel/app.html`](funnel/app.html)) avec audit en direct, moteur de correction automatique 1-clic, génération Factur-X XML, et tunnel d'abonnement Stripe à **10 $/mois**.

---

## 📦 Inventaire Complet de votre Plateforme :

| Produit / Outil | Emplacement | Modèle Économique |
|---|---|---|
| **Dossier Stratégique Vectoriel PDF (HD)** | `product/GUIDE_CONFORMITE_FACTURATION_2026.pdf` | Inclus dans le pack 9,90 € |
| **Application Web SaaS (Auto-Correction)** | `funnel/app.html` (Accessible sur `/app.html`) | **Abonnement 10 $/mois** |
| **Tunnel de Vente & Landing Page** | `funnel/index.html` (Accessible sur `/`) | Double offre (9,90 € & 10 $/mois) |
| **Générateur de Facture Conforme Interactif** | `product/MODELE_FACTURE_CONFORME_2026.html` | Inclus |
| **Simulateur d'Audit Gratuit 60s (Lead Magnet)** | `funnel/audit-gratuit.html` | Gratuit (Conversion client) |
| **Page d'Accès Post-Achat & Abonnement** | `funnel/success.html` | Livraison instantanée |
| **Serveur HTTP Natif (Node.js sans dépendances)**| `funnel/server.js` | Zéro installation requise |
| **Machine Cold Outreach & Prospects** | `marketing/send_campaign.py` | Prospection automatisée |

---

## ⚡ Vos 2 Actions pour Encaisser Immédiatement :

### 1. Configurer Stripe dans [`.env`](.env) (2 minutes)
Sur votre [Dashboard Stripe](https://dashboard.stripe.com/payment-links) :
- **Lien 1 (Achat Unique Pack à 9,90 €) :** Créez un Payment Link à `9.90 €` et collez-le dans `STRIPE_PAYMENT_LINK`.
- **Lien 2 (Abonnement Récurrent à 10 $/mois) :** Créez un Payment Link en mode **Abonnement récurrent** à `10 $ / mois` et collez-le dans `STRIPE_SUBSCRIPTION_LINK`.
*(Alternative : vous pouvez aussi renseigner votre `STRIPE_SECRET_KEY=sk_live_...` et le serveur génère automatiquement les sessions).*

### 2. Double-cliquer pour Lancer :
- **Double-cliquez sur [`LAUNCH.bat`](LAUNCH.bat)** :
  - Ouvre la Landing Page : `http://localhost:3000`
  - L'application SaaS de mise en conformité est active sur : `http://localhost:3000/app.html`
- **Double-cliquez sur [`LANCER_CAMPAGNE_EMAILS.bat`](LANCER_CAMPAGNE_EMAILS.bat)** : Déclenche les emails aux prospects pour obtenir vos premiers abonnés à 10 $/mois.
