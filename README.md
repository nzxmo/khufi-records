# 🎵 KHUFI Records — Full Stack Web

> East Africa's most dangerous record label website. Built with React + Node.js + PostgreSQL.

---

## 📁 Project Structure

```
khufi/
├── frontend/     → React + Vite + Tailwind
└── backend/      → Node.js + Express + PostgreSQL
```

---

## ⚡ Quick Start

### 1. Database Setup (PostgreSQL)

```bash
# Create the database and run schema
psql -U postgres
CREATE DATABASE khufi_db;
\q

psql -U postgres -d khufi_db -f backend/db/schema.sql
```

### 2. Backend Setup

```bash
cd backend

# Copy env file and fill in your values
cp .env.example .env

# Edit .env:
# DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/khufi_db
# JWT_SECRET=anything_long_and_random
# SETUP_KEY=any_key_you_choose

# Install deps
npm install

# Create admin account (one time)
curl -X POST http://localhost:5000/api/auth/setup \
  -H "Content-Type: application/json" \
  -d '{"password":"yourpassword","setupKey":"khufi_setup_2024"}'

# Start backend
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend

# Copy env file
cp .env.example .env

# Install deps
npm install

# Start frontend
npm run dev
```

### 4. Open in browser

- **Website:** http://localhost:3000
- **Admin Portal:** http://localhost:3000/admin
- **API:** http://localhost:5000/api/health

---

## 🗂️ Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, artists preview, latest drops, news |
| Artists | `/artists` | Full roster with search |
| Music | `/music` | Releases catalog with type filter |
| News | `/news` | Press & updates with category filter |
| Contact | `/contact` | Demo submissions, bookings, general |
| Admin | `/admin` | Manage artists, releases, news, messages |

---

## 🔐 Admin

The admin portal at `/admin` requires a password. Set it up once with the `/api/auth/setup` endpoint (see step 2 above).

From admin you can:
- Add / edit / delete artists
- Add / edit / delete releases
- Publish news posts
- View contact form messages

---

## 🛠️ Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18 + Vite + Tailwind CSS v3 |
| Routing | React Router v6 |
| HTTP | Axios |
| Icons | Lucide React |
| Backend | Node.js + Express |
| Database | PostgreSQL |
| Auth | JWT + bcryptjs |

---

## 🎨 Design System

- **Primary font:** Bebas Neue (display)
- **Body font:** Inter
- **Mono font:** Space Mono
- **Brand black:** `#0A0A0A`
- **Gold accent:** `#C9A84C`

---

## 📦 Deployment

### Frontend → Vercel
```bash
cd frontend
npm run build
# Deploy /dist to Vercel
```

### Backend → Railway / Render
```bash
# Set environment variables on platform
# Set DATABASE_URL to your hosted PostgreSQL
# Deploy backend folder
```
