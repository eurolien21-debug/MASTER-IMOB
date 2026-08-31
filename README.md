# HotelSuite — Prototype

Prototype interactif de l'application de gestion hôtelière **HotelSuite**, conçue par **Eurolien Group** pour **Résidence Souad**.

## Ce que contient ce prototype

- **Tableau de bord** : occupation, chiffre d'affaires, validations en attente, alertes stock/maintenance
- **Module Chambres** : plan des chambres en temps réel, calendrier des réservations, liste des réservations, tarifs & suppléments
- **Module Clients** : fiches clients, identification digitale (lien + QR code), prospection
- Interface responsive (mobile, tablette, desktop)

Les autres modules du menu (Bar, Cuisine, RH, Fournisseurs, etc.) sont navigables mais pas encore développés — ils affichent un écran "en préparation".

## Démarrer le projet en local

Prérequis : [Node.js](https://nodejs.org) installé (version 18 ou plus).

```bash
npm install
npm run dev
```

Puis ouvrir l'adresse affichée dans le terminal (en général `http://localhost:5173`).

## Construire une version de production

```bash
npm run build
```

Les fichiers prêts à déployer seront générés dans le dossier `dist/`.

## Stack technique

- [React](https://react.dev) + [Vite](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [lucide-react](https://lucide.dev) (icônes)
- [Recharts](https://recharts.org) (graphiques)

## Statut

Ceci est un **prototype de démonstration** avec des données fictives (aucune connexion à une base de données réelle). Il sert de base visuelle et fonctionnelle pour la conception de l'application définitive.
