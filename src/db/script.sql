
CREATE SCHEMA IF NOT EXISTS auth;
CREATE SCHEMA IF NOT EXISTS admin;

CREATE TABLE admin.status (status_id SERIAL PRIMARY KEY, name VARCHAR(100));

INSERT INTO admin.status (name)
VALUES ('Activo'), ('Inactivo'), ('Eliminado');

CREATE TABLE auth.profiles (
    profile_id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    fk_status_id INT DEFAULT 1,
    register_user INT,
    register_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    update_user INT,
    update_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE auth.profiles
ADD CONSTRAINT fk_profiles_status
FOREIGN KEY (fk_status_id) 
REFERENCES  admin.status(status_id);

INSERT INTO auth.profiles (name,  register_user, update_user)
VALUES ('Administrador', 1, 1);

CREATE TABLE auth.users (
    user_id SERIAL PRIMARY KEY,
    fk_profile_id INT NOT NULL DEFAULT 1,
    name VARCHAR(100),
    last_name VARCHAR(100),
    email VARCHAR(100),
    username VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(100),
    fk_status_id INT DEFAULT 1,
    register_user INT,
    register_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    update_user INT,
    update_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE auth.users
ADD CONSTRAINT fk_users_status
FOREIGN KEY (fk_status_id) 
REFERENCES  admin.status(status_id);

CREATE INDEX idx_users_username ON auth.users(username);

INSERT INTO auth.users (fk_profile_id, name, last_name, email, username, password, fk_status_id, register_user, update_user)
VALUES (1, 'Super', 'Admin', 'super@admin.com', 'superadmin', '$2b$10$i0JXinkVoKIhzJeHqGXLUOjdjVPPn7TzHNx9BiZfKfs.MC8jcwB4S', 1, 1, 1);

