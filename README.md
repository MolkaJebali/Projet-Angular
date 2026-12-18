# Gestion des Conférences — Angular & Spring Boot

Application web full-stack réalisée dans le cadre du module Angular / Applications Web Distribuées à **ESPRIT**. Elle permet de consulter, rechercher, créer, supprimer et réserver des conférences ainsi que de gérer leurs organisateurs.

## Structure du dépôt

```text
Projet/
├── Backend/      # API REST Spring Boot (Java 17, JPA, H2, Swagger, CORS)
├── Frontend/     # Application Angular 21 (Signals, Reactive Forms, Routing, HttpClient)
└── vercel.json   # Configuration de déploiement Vercel pour le Frontend
```

## Prérequis

- **Java 17** (ou supérieur) et **Maven**
- **Node.js** (v20+) et **npm**

## Lancement du projet en local

### 1. Démarrer le Backend

```bash
cd Backend
mvn spring-boot:run
```

L'API démarre sur `http://localhost:8080`.
- Swagger UI : [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)
- Console H2 : [http://localhost:8080/h2-console](http://localhost:8080/h2-console) (JDBC URL : `jdbc:h2:mem:conferencedb`, utilisateur `sa`, mot de passe vide)

### 2. Démarrer le Frontend

Dans un second terminal :

```bash
cd Frontend
npm install
npm start
```

Ouvrir ensuite [http://localhost:4200](http://localhost:4200).

## Documentation détaillée

- [Documentation du Frontend](Frontend/README.md)
- [Documentation du Backend](Backend/README.md)
