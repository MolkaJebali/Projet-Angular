# Frontend — Plateforme de Conférences (Angular 21)

Interface web développée avec **Angular 21** et **Bootstrap 5**, connectée à l'API REST Spring Boot (`http://localhost:8080`).

## Fonctionnalités

- **Accueil (`/home`)** : affichage des conférences, recherche par titre, affichage du nombre de places disponibles, liste des organisateurs associés (ou mention *Aucun organisateur*) et section des organisateurs.
- **Gestion des conférences (`/list`)** : consultation complète, ajout via formulaire réactif (`FormBuilder` / `Validators`) et suppression via l'API.
- **Détail et réservation (`/conference/:id`)** : consultation d'une conférence par son identifiant et réservation d'une place en base de données.
- **Organisateurs (`/organizers`)** : liste en cartes, ajout avec formulaire réactif piloté par Signals (`toSignal`, `computed`), lien `mailto:` et suppression.
- **Page 404 (`**`)** : redirection vers le composant `NotFound`.

## Structure du code

```text
src/
├── app/
│   ├── components/organizer-list/   # Liste et formulaire des organisateurs
│   ├── models/                      # Classes Conference et Organizer
│   ├── pages/
│   │   ├── home/                    # Page d'accueil
│   │   ├── liste-conference/        # Liste et création de conférences
│   │   ├── detail-conference/       # Détail d'une conférence et réservation
│   │   └── not-found/               # Page 404
│   ├── services/                    # Services HttpClient (ConferenceService, OrganizerService)
│   ├── shared/                      # Header et Footer
│   ├── app.config.ts                # provideRouter(routes), provideHttpClient()
│   └── app.routes.ts                # Table des routes
└── public/images/organizers/        # Portraits SVG des organisateurs
```

## Installation et commandes

```bash
npm install
npm start
```

| Commande | Description |
| --- | --- |
| `npm start` | Lance le serveur de développement sur `http://localhost:4200`. |
| `npm run build` | Compile l'application dans `dist/Frontend/browser`. |
| `npm test` | Exécute les tests unitaires avec Vitest. |
