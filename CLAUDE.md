# Freelancing App

A web app where customers post jobs and programmers apply for and complete them. Payment is released when the customer marks all job requirements as met.

## Stack

- **Backend:** Go (stdlib `net/http`, Go 1.22+ routing)
- **Database:** PostgreSQL via `database/sql` + `github.com/lib/pq`
- **Frontend:** Vanilla JS + CSS, built via Make template composition
- **Auth:** User switcher (no passwords) for development/testing

## Core models

- `users` — base identity record
- `customers` — extend users; post jobs and verify requirements
- `programmers` — extend users; apply to and complete jobs
- `jobs` — posted by a customer, optionally assigned to a programmer
- `requirements` — checklist items on a job, marked met by the customer

## Build

```sh
make uidev    # build UI with testing=true (user switcher visible)
make fsdev    # build UI with testing=false
make run      # build UI + run Go server
```

Output lands in `ui/dist/`. Never edit dist files directly.

## Database

```sh
docker compose up -d   # postgres:16-alpine on port 5432
```

Schema in `db/init.sql`. Connection defaults to `postgres://ffa:ffa@localhost:5432/ffa?sslmode=disable`; override with `DATABASE_URL`.
