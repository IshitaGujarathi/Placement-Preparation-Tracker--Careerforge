# CareerForge Backend

AI-powered placement preparation tracker — Spring Boot 3 + Spring Security (JWT) + JPA/MySQL backend.

## Requirements
- Java 17+
- Maven (or use the bundled `./mvnw`)
- A MySQL database (connection is already configured in `src/main/resources/application.properties`)

## Running locally

```bash
./mvnw spring-boot:run
```

The server starts on **http://localhost:8080**.

On first run, Hibernate will auto-create/update all tables (`spring.jpa.hibernate.ddl-auto=update`).

## Authentication

- `POST /auth/register` — `{ "fullName", "email", "password" }` → creates a user
- `POST /auth/login` — `{ "email", "password" }` → returns `{ token, message, fullName, email }`

Send the returned `token` on every subsequent request as:
```
Authorization: Bearer <token>
```

All endpoints other than `/auth/**`, `/`, and the Swagger docs require this header.
Every user only ever sees and modifies their own projects, DSA problems, study logs,
interviews, and certifications — enforced server-side, not just hidden in the UI.

## API docs
Once running, Swagger UI is available at **http://localhost:8080/swagger-ui.html**.

## Configuration / secrets
`src/main/resources/application.properties` currently contains working database and
Groq API credentials so the project runs out of the box. Before deploying this
publicly, move these into environment variables (see `application-prod.properties`,
which already reads `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET`, and
`CORS_ORIGINS` from the environment) and rotate the Groq API key, since it has been
shared in this project archive.
