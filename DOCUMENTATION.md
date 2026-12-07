# MABELESHOP - Documentation des 12 Systèmes Intelligents

## Vue d'ensemble

Le site web Mabeleshop intègre les 12 Systèmes Intelligents conçus pour créer une plateforme de commerce digital fiable et adaptée aux réalités africaines.

---

## 1. Anti-Arnaque Express

**But** : Réduire les faux vendeurs en 30 secondes.

**Fonctionnement** :
- À la première annonce, Mabeleshop génère un code unique à 6 caractères (ex: TKK678)
- Le vendeur doit prendre une photo de son produit avec ce code affiché
- Les bots et arnaqueurs sont éliminés
- Les vrais vendeurs obtiennent le badge "Vendeur vérifié"

**Implémentation** :
- Génération automatique du code dans le modal de publication
- Upload de photo de vérification
- Validation côté serveur

---

## 2. Prix Juste

**But** : Éviter les prix abusifs.

**Fonctionnement** :
- Calcul de la fourchette de prix locale (P25-P75)
- Alerte vendeur si prix trop haut ou trop bas
- Badge "Bon prix" si dans la norme
- Badge "Au-dessus du marché" si trop cher
- Badge "Prix suspect" si anormalement bas

**Implémentation** :
- Indicateur en temps réel lors de la saisie du prix
- Badges colorés sur chaque annonce (vert, orange, rouge)

---

## 3. File d'Attente Offline

**But** : Continuer à vendre sans internet.

**Fonctionnement** :
- Annonces, messages, demandes stockés localement (localStorage)
- Synchronisation automatique au retour du réseau
- Bannière "Mode hors ligne" visible

**Implémentation** :
- Détection navigator.onLine
- Queue d'actions en localStorage
- Sync automatique avec événements online/offline

---

## 4. Agent de Quartier

**But** : Créer de la confiance humaine.

**Fonctionnement** :
- Bouton "Demander un Agent proche" sur chaque annonce
- L'agent peut valider vendeur/produit physiquement
- Badge "Agent vérifié" sur les annonces validées
- Commission pour l'agent

**Implémentation** :
- Badge vert "Agent vérifié" sur les annonces
- Bouton d'appel à agent dans le détail annonce

---

## 5. Demande Publique

**But** : Inverser la recherche.

**Fonctionnement** :
- L'acheteur publie ce qu'il cherche (ex: "Chargeur Samsung à Masina")
- Les vendeurs et agents proches reçoivent une alerte
- Système de réponses avec compteur

**Implémentation** :
- Section "Demandes Publiques" en haut de page
- Modal de création de demande
- Bouton "Répondre" sur chaque demande

---

## 6. Livraison Locale

**But** : Résoudre le transport.

**Fonctionnement** :
- Bouton "Demander livraison" dans le chat
- Agent ou partenaire récupère et livre
- Suivi de livraison

**Implémentation** :
- Bouton dans le modal de chat
- Notification de demande envoyée

---

## 7. Mode Faible Data

**But** : Économiser les forfaits.

**Fonctionnement** :
- Version texte + thumbnails compressés
- Audio compressé
- Images HD à la demande
- Toggle "Mode Éco" / "Mode Normal"

**Implémentation** :
- Bouton flottant en bas à droite
- Changement dynamique de la qualité des images (w=400 → w=100)
- Sauvegarde de la préférence en localStorage

---

## 8. Score Quartier

**But** : Confiance communautaire.

**Fonctionnement** :
- Affiche "Connu à: Ndjili, Masina" sur chaque annonce
- Basé sur les ventes confirmées par zone
- Renforce la confiance locale

**Implémentation** :
- Ligne "Connu à:" sous chaque annonce
- Liste des quartiers où le vendeur a vendu

---

## 9. Paiement Sécurisé Simple

**But** : Éviter les litiges.

**Fonctionnement** :
- Argent bloqué (escrow)
- Libéré après "OK" acheteur ou validation agent
- Badge "Paiement sécurisé" sur les annonces

**Implémentation** :
- Tag "Paiement sécurisé" cyan sur les annonces
- Encart explicatif dans le détail annonce
- Option à cocher lors de la publication

---

## 10. Signalement Intelligent

**But** : Auto-nettoyage de la plateforme.

**Fonctionnement** :
- Bouton "Signaler cette annonce" sur chaque détail
- Si 3 signalements crédibles → annonce masquée
- Agent notifié pour vérification

**Implémentation** :
- Lien de signalement en bas du détail annonce
- Prompt de sélection de raison
- Envoi au backend pour traitement

---

## 11. Assistant Réponse

**But** : Aider ceux qui ne savent pas quoi écrire.

**Fonctionnement** :
- Boutons de réponses rapides dans le chat
- Suggestions en français et lingala
- Messages polis et efficaces

**Implémentation** :
- Barre de quick replies sous les messages
- Clic = insertion dans le champ de saisie
- Options: "Oui, disponible", "Prix final?", "Où se trouve?", "Merci!"

---

## 12. Horaires Réels

**But** : Éviter les appels inutiles.

**Fonctionnement** :
- Vendeur définit sa disponibilité
- Badge "Disponible maintenant" ou "Disponible plus tard"
- Visible sur chaque annonce

**Implémentation** :
- Sélecteur dans le formulaire de publication
- Badge coloré sur l'image de l'annonce (vert = dispo, orange = plus tard)

---

## Fichiers du projet

| Fichier | Description |
|---------|-------------|
| `index.html` | Site web complet avec les 12 systèmes |
| `Logo.png` | Logo Mabeleshop principal |
| `Logo2.png` | Logo Mabeleshop alternatif |
| `vercel.json` | Configuration pour déploiement Vercel |
| `DOCUMENTATION.md` | Ce fichier |

---

## Déploiement

### Vercel

```bash
cd /home/ubuntu/mabeleshop-brain
vercel --prod
```

### Serveur HTTP simple

```bash
cd /home/ubuntu/mabeleshop-brain
python3 -m http.server 8002
```

---

## Backend Railway

**URL** : https://mabeleshop-backend-production.up.railway.app

Le site est configuré pour se connecter au backend Railway. Les routes API sont définies dans la variable `API_URL`.

---

## Prochaines étapes

1. Implémenter les routes API manquantes sur le backend Railway
2. Ajouter l'authentification OTP réelle
3. Intégrer Mobile Money (Vodacom, Airtel, Orange)
4. Ajouter le système de paiement diaspora Europe → Afrique
5. Développer le dashboard agents
6. Implémenter les notifications push

---

## Contact

Pour toute question technique, contactez l'équipe Mabeleshop.
