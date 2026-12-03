# Plateforme de découverte de conférences

Projet académique réalisé dans le cadre du cursus à **ESPRIT**. Cette application web a pour objectif de faciliter la consultation de conférences et d’événements technologiques organisés en Tunisie.

> **État du projet : en cours de développement.** Le dépôt présente une première version de l’interface et de ses données de démonstration. Les fonctionnalités et l’architecture sont amenées à évoluer ; l’application ne constitue pas encore une plateforme complète de réservation.

## Présentation

La version actuelle propose une page d’accueil permettant de consulter un catalogue de conférences et les personnes qui les organisent. Les informations sont fournies par des données locales de démonstration, affichées au moyen de composants Angular.

Le projet sert de base à un développement progressif : l’interface et le modèle de données pourront être complétés par des fonctionnalités interactives, une persistance des données et, selon l’évolution du travail, des services applicatifs supplémentaires.

## Fonctionnalités présentes

- Affichage de cartes de conférences avec titre, description, lieu, date et état des places.
- Présentation des organisateurs avec leur établissement et une adresse de contact.
- Association entre conférences et organisateurs.
- Mise en page responsive à l’aide de Bootstrap.
- Structure Angular organisée autour de composants, modèles et données de démonstration.

## Fonctionnalités en cours ou à réaliser

Les éléments ci-dessous sont visibles ou envisagés dans l’interface, mais ne sont pas encore implémentés comme fonctionnalités opérationnelles :

- recherche effective de conférences ;
- tri et pagination du catalogue ;
- réservation et gestion des inscriptions ;
- navigation entre des pages applicatives dédiées ;
- remplacement des données locales par une source persistante ou une API ;
- finalisation des contenus de navigation et du pied de page ;
- enrichissement des tests et validation des principaux parcours utilisateurs.

Cette liste décrit l’état observé dans le dépôt et pourra être révisée au fil des itérations.

## Technologies

- **Angular 21** et **TypeScript**
- **Bootstrap 5** pour la mise en page et les composants visuels
- **RxJS** (dépendance du projet Angular)
- **Vitest** via le système de tests Angular
- **npm** pour la gestion des dépendances et des scripts

## Prérequis

- Node.js dans une version prise en charge par Angular 21
- npm
- Git

## Installation et lancement

Cloner le dépôt, installer les dépendances, puis démarrer le serveur de développement :

```bash
git clone https://github.com/MolkaJebali/Projet-Angular.git
cd Projet-Angular
npm install
npm start
```

Ouvrir ensuite [http://localhost:4200](http://localhost:4200). Le serveur recharge l’application lors des modifications des fichiers source.

## Commandes disponibles

| Commande | Description |
| --- | --- |
| `npm start` | Lance le serveur Angular de développement. |
| `npm run build` | Compile l’application pour la production dans `dist/`. |
| `npm test` | Exécute les tests unitaires configurés pour le projet. |
| `npm run watch` | Relance la compilation de développement à chaque modification. |

## Organisation du code

```text
src/
├── app/
│   ├── components/       # Composants fonctionnels, dont la liste des organisateurs
│   ├── data/             # Données locales de démonstration
│   ├── models/           # Modèles Conference et Organizer
│   ├── pages/            # Pages de l’application, dont l’accueil
│   └── shared/           # Éléments partagés : en-tête et pied de page
├── index.html
├── main.ts
└── styles.css
public/
└── images/               # Ressources graphiques locales des organisateurs
```

## Développement académique

Le projet est développé de manière itérative dans un contexte académique à ESPRIT. Le périmètre, les choix techniques et les fonctionnalités peuvent donc évoluer à mesure de l’avancement. Les données affichées dans cette version sont des exemples destinés au développement de l’interface et ne doivent pas être considérées comme un catalogue de manifestations réellement disponibles.

## Dépôt

[MolkaJebali/Projet-Angular](https://github.com/MolkaJebali/Projet-Angular)
