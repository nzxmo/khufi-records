-- KHUFI Records Database Schema
-- Run this in psql: psql -U postgres -d khufi_db -f schema.sql

CREATE DATABASE khufi_db;
\c khufi_db;

-- Artists
CREATE TABLE artists (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  genre VARCHAR(100),
  bio TEXT,
  image_url TEXT,
  instagram VARCHAR(100),
  spotify_id VARCHAR(100),
  streams VARCHAR(20),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Releases
CREATE TABLE releases (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  artist_id INTEGER REFERENCES artists(id) ON DELETE SET NULL,
  artist_name VARCHAR(100),
  type VARCHAR(20) CHECK (type IN ('SINGLE','EP','ALBUM','MIXTAPE')),
  cover_url TEXT,
  year INTEGER DEFAULT EXTRACT(YEAR FROM NOW()),
  spotify_url TEXT,
  apple_url TEXT,
  boomplay_url TEXT,
  plays VARCHAR(20),
  tracks INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- News
CREATE TABLE news (
  id SERIAL PRIMARY KEY,
  title VARCHAR(300) NOT NULL,
  excerpt TEXT,
  content TEXT,
  category VARCHAR(50),
  featured BOOLEAN DEFAULT FALSE,
  image_url TEXT,
  published_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Contact messages
CREATE TABLE messages (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(200),
  subject VARCHAR(300),
  message TEXT,
  type VARCHAR(20) DEFAULT 'GENERAL',
  read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Admin (single user)
CREATE TABLE admins (
  id SERIAL PRIMARY KEY,
  password_hash VARCHAR(200) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed demo artists
INSERT INTO artists (name, genre, bio, streams) VALUES
('MWAS K', 'AFRO / TRAP', 'From Eastlands to everywhere. Mwas K is redefining what Kenyan trap sounds like.', '4.2M'),
('SELI', 'R&B / SOUL', 'Mombasa-born soul singer whose voice cuts through everything around it.', '2.8M'),
('DJUKA', 'HIP-HOP / DRILL', 'Lyricism meets street energy. DJUKA is what happens when talent has no ceiling.', '6.1M'),
('XYLA', 'AFROPOP / ALT', 'Alternative Afropop pioneer blending Kikuyu folk with modern production.', '1.9M');

-- Seed demo releases
INSERT INTO releases (title, artist_name, type, year, plays) VALUES
('MIDNIGHT RUN', 'MWAS K', 'SINGLE', 2024, '1.2M'),
('NAIROBI NIGHTS', 'SELI', 'EP', 2024, '800K'),
('STREETS OF EASTLANDS', 'DJUKA', 'ALBUM', 2024, '3.4M'),
('FREQUENCIES', 'XYLA', 'SINGLE', 2024, '650K');

-- Seed demo news
INSERT INTO news (title, excerpt, category, featured) VALUES
('KHUFI RECORDS SIGNS THREE NEW ARTISTS FOR 2024',
 'The label continues its expansion with three groundbreaking signings from Nairobi and Mombasa.',
 'LABEL NEWS', TRUE),
('DJUKA BREAKS STREAMING RECORD ON BOOMPLAY',
 'The Eastlands rapper''s debut album surpassed 1 million streams in just 72 hours.',
 'MILESTONE', FALSE),
('KHUFI ANNOUNCES EAST AFRICA''S FIRST ALL-LABEL TOUR',
 '12 cities. 6 countries. One movement.',
 'EVENTS', FALSE);

-- Default admin password: "khufi2024" (change this!)
-- Generate with: node -e "const b=require('bcryptjs');b.hash('khufi2024',10).then(h=>console.log(h))"
-- INSERT INTO admins (password_hash) VALUES ('$2a$10$...');
