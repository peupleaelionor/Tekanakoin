# Mabeleshop (Mshop)

Marketplace agricole pour la RDC. Producteurs, coopératives et acheteurs — manioc, maïs, cacao, café, fruits, légumes. Lancé depuis la France.

## Apps

```
apps/web     → vitrine Next.js (marché, annonce, mobile money)
apps/admin   → modération
apps/api     → API Express
packages/    → ui, auth, paiements (Stripe + mobile money), ia, chat…
```

## Parcours prêt

- Catégories agricoles et annonces de démonstration par province
- Formulaire : rôle (producteur, coopérative, acheteur), quantité, unité, province, ville, photos, prix
- Paiement : Airtel Money, Orange Money, M-Pesa — intent créé, **aucun débit** tant que l’opérateur n’est pas branché
- Français par défaut, anglais et lingala (base) via le sélecteur FR / EN / LN

## Démarrage

```bash
pnpm install
pnpm --filter @mabeleshop/web dev
```

Vercel build : `pnpm turbo build --filter=@mabeleshop/web`.

## Reste à brancher

- Compte opérateur Airtel / Orange / Vodacom
- Persistance des annonces (Prisma, schéma encore à ajouter)
- Upload photos (Cloudinary)
- Traduction lingala relue par un locuteur
