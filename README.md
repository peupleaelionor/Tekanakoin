# SOZANDO - Site Web Complet

## Description

Site web soZando avec les 12 Systèmes Intelligents intégrés :
- Trust Score
- Agents terrain
- Mode Faible Data
- Anti-Arnaque Express
- Prix Juste
- File d'Attente Offline
- Demande Publique
- Livraison Locale
- Score Quartier
- Paiement Sécurisé
- Assistant Réponse
- Horaires Réels

## Fichiers

- `index.html` - Site web complet
- `Logo.png` - Logo principal
- `Logo2.png` - Logo alternatif
- `locations.json` - 280+ localisations africaines et diaspora
- `supabase_schema.sql` - Schéma SQL pour Supabase
- `vercel.json` - Configuration déploiement Vercel
- `DOCUMENTATION.md` - Documentation technique

## Déploiement sur Vercel

1. Créez un compte sur https://vercel.com
2. Importez le dossier `sozando-brain`
3. Déployez

## Configuration Supabase

### Étape 1 : Créer les tables

1. Allez sur https://supabase.com/dashboard
2. Sélectionnez votre projet
3. Cliquez sur **SQL Editor**
4. Copiez le contenu de `supabase_schema.sql`
5. Cliquez sur **Run**

### Étape 2 : Récupérer la clé anon

1. Allez dans **Project Settings** → **API**
2. Copiez la clé **anon** (commence par `eyJ...`)

### Étape 3 : Configurer le site

Dans `index.html`, trouvez cette ligne :
```javascript
const SUPABASE_ANON_KEY = 'VOTRE_CLE_ANON_ICI';
```

Remplacez `VOTRE_CLE_ANON_ICI` par votre vraie clé anon.

## URL Supabase

- **URL du projet** : https://zlmcajsqlxrhyazimmcv.supabase.co

## Fonctionnement actuel

Le site fonctionne avec **localStorage** (stockage local dans le navigateur).
Les données sont sauvegardées localement et persistent entre les sessions.

Quand Supabase sera configuré, les données seront synchronisées avec la base de données.

## Support

Contact : contact@sozando.com
