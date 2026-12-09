# Tekanakoin

Petites annonces pour toute la République démocratique du Congo. Un particulier vend ce qu’il a. Un professionnel propose un service, un local ou un emploi. On se met d’accord, et on paie sur place.

Le site : [tekanakoin-fa.vercel.app](https://tekanakoin-fa.vercel.app)

## Ce qu’on peut publier

Mode, téléphones, véhicules, immobilier, emploi, services, maison, agricole, loisirs, et le reste. Les 26 provinces sont dans le formulaire, avec la ville principale de chacune.

## Sécurité

- La carte montre la ville, jamais l’adresse exacte.
- On paie après avoir vu le bien. Pas d’acompte à un inconnu, pas de code PIN.
- Les annonces d’exemple portent le badge **Exemple**. Le contact y est coupé : aucun nom réel, aucun numéro.
- `SHOW_DEMO=false` retire ces exemples dès qu’il y a assez de vraies annonces.

## Démarrage

```bash
pnpm install
pnpm --filter @tekanakoin/web dev
```

Sur Vercel, le répertoire racine est `apps/web`.

## Ce qui est déjà branché

- Publication d’une annonce, recherche et filtres.
- Photos via Cloudinary, dès que les clés sont dans l’environnement.
- Enregistrement en base via Prisma, dès que `DATABASE_URL` est défini. Sans ça, l’annonce reste visible le temps de la session.
- Airtel Money, Orange Money et M-Pesa préparent le paiement. Rien n’est débité tant que l’opérateur n’est pas connecté.

## Monorepo

`apps/web` est le site. `apps/admin` et `apps/api` sont là pour la suite. Les packages partagent l’interface, l’authentification et les paiements.
