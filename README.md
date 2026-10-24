# 🚀 MoneyTrain — Plateforme & SaaS Facturation 2026

[![Deploy to GitHub Pages](https://github.com/je-tu-il/Pack-Conformit-2026/actions/workflows/deploy.yml/badge.svg)](https://github.com/je-tu-il/Pack-Conformit-2026/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Vercel Deployment](https://img.shields.io/badge/Deploy-Vercel-black.svg?logo=vercel)](https://vercel.com)

> Plateforme tout-en-un répondant à l'urgence de la réforme française de la facturation électronique 2026, combinant un **produit digital prêt-à-l'emploi (9,90 €)** et une **application web SaaS avec abonnement récurrent (10 $/mois)**.

---

## 📁 Architecture du Projet

```text
MoneyTrain/
├── GUIDE_DE_LANCEMENT_DEMAIN_MATIN.md  # Guide pas-à-pas de 2 minutes pour brancher Stripe
├── LAUNCH.bat                          # Double-clic pour lancer la boutique & le SaaS
├── LANCER_CAMPAGNE_EMAILS.bat          # Double-clic pour lancer la prospection automatisée
├── .env                                # Vos liens ou clés Stripe (Achat unique + Abonnement 10$/mois)
├── .env.example                        # Modèle de configuration
├── package.json                        # Configuration
│
├── product/                            # Livrables & Actifs de Haute Qualité
│   ├── GUIDE_CONFORMITE_FACTURATION_2026.pdf   # ⭐ Dossier Vectoriel HD Édition Luxe (764 Ko)
│   ├── GUIDE_CONFORMITE_FACTURATION_2026.html  # Version web interactive imprimable
│   ├── MODELE_FACTURE_CONFORME_2026.html       # Générateur officiel avec contrôle Luhn SIREN
│   ├── MODELES_EMAILS_COLLECTE_SIREN.md        # 3 modèles d'emails professionnels
│   └── CHECKLIST_AUDIT_CONFORMITE_EXPRESS.md   # Grille de contrôle en 10 points
│
├── funnel/                             # Tunnel de Vente & SaaS
│   ├── index.html                      # Landing page principale (Offre 9,90 € & 10 $/mois)
│   ├── app.html                        # ⭐ Application SaaS de mise en conformité automatique
│   ├── audit-gratuit.html              # Lead magnet interactif (Test SIREN en 60s)
│   ├── success.html                    # Espace client post-achat / post-abonnement
│   └── server.js                       # Serveur HTTP natif Node.js (Zéro dépendance npm)
│
└── marketing/                          # Machine de distribution & Cold Outreach
    ├── cold_email_sequences.md         # Séquences d'emails + messages X/LinkedIn
    ├── leads_sources_guide.md          # Guide pour trouver 100 prospects en 10 min
    ├── leads.sample.csv                # Structure du fichier de prospects
    └── send_campaign.py                # Script Python d'envoi automatique (Resend / SMTP)
```

---

## ⚡ Modèles Économiques Intégrés

1. **Pack Flash 2026 :** `9,90 €` en paiement unique (dossier vectoriel PDF, modèles de facture et emails).
2. **ConformiFacture Pro SaaS :** `10 $ / mois` en abonnement sans engagement (moteur d'audit automatique, correction 1-clic et génération Factur-X XML).

---

## 📄 Licence

Ce projet est sous licence **MIT**. Voir le fichier [LICENSE](LICENSE) pour plus de détails.
