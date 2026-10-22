# 📋 Checklist d'Audit Express : Facturation Électronique 2026
### Score de Conformité Immédiat sur 10 Points

Cochez chaque point ci-dessous pour tester votre conformité légale immédiate :

---

### Phase 1 : Données Obligatoires sur vos Factures d'Émission
- [ ] **1. Numéro SIREN du Client** : Le SIREN à 9 chiffres de chaque client professionnel est-il présent sur la facture ?
- [ ] **2. Validité Algorithmique** : Le SIREN a-t-il été contrôlé avec la formule de Luhn pour éviter les rejets automatiques PDP ?
- [ ] **3. Catégorie de l'Opération** : La mention `Livraison de biens (LB)`, `Prestation de services (PS)` ou `Mixte (LBPS)` est-elle expressément inscrite ?
- [ ] **4. Adresse de Livraison** : Si l'adresse de livraison diffère du siège, est-elle mentionnée distinctement ?
- [ ] **5. Option Débits** : Si vous avez souscrit à l'option de paiement de la taxe sur les débits, la mention est-elle cochée/écrite ?
- [ ] **6. Pénalités de Retard** : La mention obligatoire du taux d'intérêt BCE majoré de 10 points et de l'indemnité de 40 € est-elle présente ?

---

### Phase 2 : Réception & Architecture Comptable
- [ ] **7. Canal de Réception Déclaré** : Avez-vous une adresse email dédiée ou une plateforme agréée configurée pour recevoir les factures de vos fournisseurs ?
- [ ] **8. Traçabilité des Règlements** : Votre outil enregistre-t-il la date précise de paiement de vos clients pour justifier l'exigibilité de la TVA ?
- [ ] **9. Format Factur-X / Hybride** : Êtes-vous en mesure de fournir ou lire un fichier Factur-X (PDF/A-3 intégrant XML) si votre client le requiert ?
- [ ] **10. Registre B2C / Export** : Vos ventes aux particuliers ou hors-France sont-elles isolées pour le futur reporting fiscal ?

---

### 📊 Barème d'Évaluation :
- **10/10** : 🟢 **Conformité Optimale** — Aucun risque d'amende ni de facture rejetée.
- **7 à 9/10** : 🟡 **Risque Modéré** — Corrigez rapidement les mentions manquantes grâce au modèle fourni.
- **Moins de 7/10** : 🔴 **Alerte Rouge** — Risque élevé de blocage de paiement par vos clients B2B et d'amende fiscale (jusqu'à 15 € par facture / mention).
