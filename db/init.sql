CREATE TABLE users (
    id         SERIAL PRIMARY KEY,
    name       TEXT        NOT NULL,
    email      TEXT        NOT NULL UNIQUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE customers (
    id      SERIAL PRIMARY KEY,
    user_id INT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    company TEXT
);

CREATE TABLE programmers (
    id      SERIAL PRIMARY KEY,
    user_id INT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    bio     TEXT
);

CREATE TABLE jobs (
    id             SERIAL PRIMARY KEY,
    customer_id    INT             NOT NULL REFERENCES customers(id),
    programmer_id  INT             REFERENCES programmers(id),
    title          TEXT            NOT NULL,
    description    TEXT,
    budget         NUMERIC(10, 2)  NOT NULL,
    status         TEXT            NOT NULL DEFAULT 'open'
                       CHECK (status IN ('open', 'in_progress', 'completed', 'cancelled')),
    created_at     TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE TABLE requirements (
    id          SERIAL PRIMARY KEY,
    job_id      INT     NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
    description TEXT    NOT NULL,
    met         BOOLEAN NOT NULL DEFAULT FALSE
);

-- Seed data for development (user switcher)
INSERT INTO users (name, email) VALUES
    ('Alice', 'alice@example.com'),
    ('Bob',   'bob@example.com'),
    ('Carol', 'carol@example.com'),
    ('Dave',  'dave@example.com');

INSERT INTO customers (user_id) VALUES (1), (3);   -- Alice, Carol
INSERT INTO programmers (user_id) VALUES (2), (4); -- Bob, Dave
