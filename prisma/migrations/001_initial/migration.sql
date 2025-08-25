CREATE TABLE Users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Roles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT
);

CREATE TABLE Permissions (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT
);

CREATE TABLE Applications (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    created_by INT REFERENCES Users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Components (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    application_id INT REFERENCES Applications(id),
    config JSONB
);

CREATE TABLE Templates (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    application_id INT REFERENCES Applications(id),
    content TEXT
);

CREATE TABLE Workflows (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    application_id INT REFERENCES Applications(id)
);

CREATE TABLE Triggers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    workflow_id INT REFERENCES Workflows(id)
);

CREATE TABLE Integrations (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    service_name VARCHAR(100),
    application_id INT REFERENCES Applications(id)
);

CREATE TABLE APIs (
    id SERIAL PRIMARY KEY,
    endpoint VARCHAR(255) NOT NULL,
    integration_id INT REFERENCES Integrations(id)
);

CREATE TABLE Logs (
    id SERIAL PRIMARY KEY,
    message TEXT NOT NULL,
    level VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE UserRoles (
    user_id INT REFERENCES Users(id),
    role_id INT REFERENCES Roles(id),
    PRIMARY KEY (user_id, role_id)
);

CREATE TABLE RolePermissions (
    role_id INT REFERENCES Roles(id),
    permission_id INT REFERENCES Permissions(id),
    PRIMARY KEY (role_id, permission_id)
);