# Taskflow — Backend (NestJS + TypeORM + PostgreSQL)

## Stack technique
- **NestJS** — framework Node.js
- **TypeORM** — ORM pour PostgreSQL
- **class-validator** — validation des DTOs
- **ConfigModule** — gestion des variables d'environnement

## Prérequis
- Node.js >= 18
- Docker & Docker Compose

## Démarrage

### 1. Lancer PostgreSQL
```bash
docker-compose up -d
```
- PostgreSQL → `localhost:5432`
- pgAdmin → `http://localhost:5050` (admin@todo.com / admin)

### 2. Configurer l'environnement
```bash
cp .env.example .env
```

### 3. Lancer le serveur
```bash
npm install
npm run start:dev
```
API disponible sur `http://localhost:3000`

## Variables d'environnement (.env)
```
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=todoapp
NODE_ENV=development
```
> En `development`, TypeORM synchronise le schéma automatiquement.
> En `production`, utiliser des migrations TypeORM.

## API REST

| Méthode | Route          | Description             |
|---------|----------------|-------------------------|
| GET     | /todos         | Lister toutes les tâches|
| GET     | /todos/stats   | Statistiques            |
| GET     | /todos/:id     | Détail d'une tâche      |
| POST    | /todos         | Créer une tâche         |
| PUT     | /todos/:id     | Modifier une tâche      |
| DELETE  | /todos/:id     | Supprimer une tâche     |

### Exemple — Créer une tâche
```bash
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Ma tâche","priority":"high"}'
```

## Structure
```
src/
├── todos/
│   ├── dto/create-todo.dto.ts   # Validation création
│   ├── dto/update-todo.dto.ts   # Validation mise à jour
│   ├── todo.entity.ts           # Entité TypeORM (@Entity)
│   ├── todos.controller.ts      # Routes HTTP
│   ├── todos.service.ts         # Logique + Repository
│   └── todos.module.ts
├── app.module.ts                # TypeORM + ConfigModule
└── main.ts                      # CORS + ValidationPipe
```

## Migrations (production)
```bash
# Désactiver synchronize: true dans app.module.ts
# Puis :
npm run typeorm migration:generate -- -n InitTodos
npm run typeorm migration:run
```
