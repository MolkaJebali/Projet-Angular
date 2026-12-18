# Backend — API REST Conférences (Spring Boot)

API RESTful Spring Boot gérant les entités **Conference** et **Organizer** avec base de données H2 en mémoire, validation des données, documentation Swagger et configuration CORS pour le front Angular (`http://localhost:4200`).

## Stack technique

| Élément | Version / Configuration |
| --- | --- |
| Java | 17 |
| Spring Boot | 3.5.6 |
| Base de données | H2 en mémoire (`jdbc:h2:mem:conferencedb`, initialisée par `data.sql`) |
| Documentation | springdoc-openapi (Swagger UI) |
| Port | 8080 |

## Démarrage et tests

```bash
mvn spring-boot:run
```

Pour exécuter les tests d'intégration :

```bash
mvn test
```

| URL | Rôle |
| --- | --- |
| [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html) | Interface Swagger UI |
| [http://localhost:8080/v3/api-docs](http://localhost:8080/v3/api-docs) | Spécification OpenAPI JSON |
| [http://localhost:8080/h2-console](http://localhost:8080/h2-console) | Console H2 (`sa`, sans mot de passe) |

## Modèle de données

- **Organizer** : `id`, `name`, `email` (unique), `picture`, `university`
- **Conference** : `id`, `title`, `description`, `date` (`yyyy-MM-dd`), `nbrMax`, `nbrReservation`, `picture`, `organizers` (`ManyToMany` via `conference_organizer`)

Au démarrage, `data.sql` insère 4 organisateurs et 6 conférences (dont une complète et une sans organisateur).

## Endpoints principaux

### Organisateurs (`/api/organizers`)

| Méthode | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/organizers` | Liste tous les organisateurs |
| `GET` | `/api/organizers/{id}` | Récupère un organisateur par id |
| `POST` | `/api/organizers` | Crée un organisateur |
| `PUT` | `/api/organizers/{id}` | Met à jour un organisateur |
| `DELETE` | `/api/organizers/{id}` | Supprime un organisateur (et le détache des conférences) |
| `GET` | `/api/organizers/{id}/conferences` | Conférences d'un organisateur |

### Conférences (`/api/conferences`)

| Méthode | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/conferences?title=` | Liste triée par date (filtre optionnel par titre) |
| `GET` | `/api/conferences/{id}` | Détail d'une conférence avec ses organisateurs |
| `POST` | `/api/conferences` | Crée une conférence |
| `PUT` | `/api/conferences/{id}` | Modifie une conférence |
| `DELETE` | `/api/conferences/{id}` | Supprime une conférence |
| `POST` | `/api/conferences/{id}/reservations` | Réserve une place (`nbrReservation + 1`) |
| `DELETE` | `/api/conferences/{id}/reservations` | Annule une réservation (`nbrReservation - 1`) |
| `PUT` | `/api/conferences/{id}/organizers/{organizerId}` | Associe un organisateur |
| `DELETE` | `/api/conferences/{id}/organizers/{organizerId}` | Retire un organisateur |

## Configuration CORS

La classe `CorsConfig` autorise les requêtes provenant de `http://localhost:4200` sur `/api/**`. Pour autoriser d'autres origines (par exemple un front déployé sur Vercel), modifiez la propriété `app.cors.allowed-origins` dans `src/main/resources/application.properties`.

## Structure du code

```text
src/
├── main/java/com/awd/conference/
│   ├── ConferenceBackendApplication.java
│   ├── common/config/        # CorsConfig, OpenApiConfig
│   ├── common/exception/     # GlobalExceptionHandler et exceptions métier
│   ├── conference/           # controller, dto, entity, mapper, repository, service
│   └── organizer/            # controller, dto, entity, mapper, repository, service
└── main/resources/
    ├── application.properties
    └── data.sql
```
