
# NestJS Telegram Bot API

API service untuk Telegram Bot yang terintegrasi dengan PostgreSQL dan Pokemon API.

---

## 🌐 Contoh Online Sudah Tersedia

Service online sudah tersedia menggunakan AWS EC2 di URL berikut:

```
http://16.176.211.129:3000/
```

Semua endpoint sama persis seperti dokumentasi di bawah, bisa langsung digunakan untuk testing dan integrasi.

---

## 📋 Daftar Isi

## 📋 Daftar Isi

- [Live Service](#-live-service-aws)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the App](#running-the-app)
- [API Endpoints](#api-endpoints)
- [Quick Start](#quick-start)
- [Deployment](#deployment)

---

## Prerequisites

Sebelum memulai, pastikan Anda sudah menginstall:

- **Node.js** v16+ ([Download](https://nodejs.org/))
- **npm** atau **yarn**
- **PostgreSQL** v12+ ([Download](https://www.postgresql.org/download/))
- **Git** (untuk clone repository)
- **Postman** atau **Insomnia** (untuk testing API - opsional)

---

## Installation

### 1. Clone Repository

```bash
git clone <repository-url>
cd nestjs-prisma-pg-main
```

### 2. Install Dependencies

```bash
npm install
```

---

## Configuration

### 1. Setup Database PostgreSQL

**Buat database baru:**

```sql
CREATE DATABASE todo_db;
```

### 2. Konfigurasi Environment Variables

Buat file `.env` di root folder dengan isi:

```env
DATABASE_URL="postgresql://postgres:root@localhost:5432/todo_db"
```

Sesuaikan:
- `postgres` - Username PostgreSQL Anda
- `root` - Password PostgreSQL Anda
- `localhost:5432` - Host dan port PostgreSQL
- `todo_db` - Nama database

### 3. Jalankan Prisma Migrations

```bash
npx prisma migrate dev --name init
```

### 4. Generate Prisma Client

```bash
npx prisma generate
```

---

## Running the App

### Development Mode (dengan auto-reload)

```bash
npm run start:dev
```

Server akan berjalan di `http://localhost:3000`

### Production Mode

```bash
npm run build-with-package
npm run start:prod
```

### Testing

```bash
npm test
```

---

## API Endpoints

Semua endpoint dapat diakses melalui:
- **Local Development:** `http://localhost:3000`
- **AWS Production:** `http://16.176.211.129:3000`

### 1. Register User (Telegram)

**Endpoint:**
```
POST /register/:username
```

**Local Example:**
```
POST http://localhost:3000/register/john_telegram
```

**AWS Example:**
```
POST http://16.176.211.129:3000/register/john_telegram
```

**Response:**
```json
{
  "id": 1,
  "username": "john_telegram",
  "createdAt": "2025-11-18T10:30:00Z"
}
```

**Postman:**
- Method: `POST`
- URL: `http://localhost:3000/register/john_telegram` (atau gunakan AWS URL)
- Body: (Kosong, username di URL)
- Click Send

---

### 2. Get All Users

**Endpoint:**
```
GET /users
```

**Local Example:**
```
GET http://localhost:3000/users
```

**AWS Example:**
```
GET http://16.176.211.129:3000/users
```

**Response:**
```json
[
  {
    "id": 1,
    "username": "john_telegram",
    "createdAt": "2025-11-18T10:30:00Z"
  },
  {
    "id": 2,
    "username": "alice_bot",
    "createdAt": "2025-11-18T10:31:00Z"
  }
]
```

**Postman:**
- Method: `GET`
- URL: `http://localhost:3000/users` (atau gunakan AWS URL)
- Click Send

---

### 3. Get Pokemon Data

**Endpoint:**
```
GET /pokemon/:name
```

**Local Example:**
```
GET http://localhost:3000/pokemon/pikachu
```

**AWS Example:**
```
GET http://16.176.211.129:3000/pokemon/pikachu
```

**Response:**
```json
{
  "name": "pikachu",
  "id": 25,
  "height": 4,
  "weight": 60,
  "types": ["electric"],
  "image": "https://raw.githubusercontent.com/...",
  "abilities": ["static", "lightning-rod"]
}
```

**Postman:**
- Method: `GET`
- URL: `http://localhost:3000/pokemon/pikachu` (atau gunakan AWS URL)
- Click Send

**Contoh Pokemon Lain:**
- `/pokemon/charizard`
- `/pokemon/blastoise`
- `/pokemon/venusaur`
- `/pokemon/dragonite`

---

### 4. Create Todo

**Endpoint:**
```
POST /todo
```

**URL:**
```
http://localhost:3000/todo
```

**Body (JSON):**
```json
{
  "description": "Buy groceries",
  "isDone": false
}
```

**Response:**
```json
{
  "id": 1,
  "description": "Buy groceries",
  "isDone": false
}
```

**Postman:**
- Method: `POST`
- URL: `http://localhost:3000/todo`
- Tab Body → Raw → JSON
- Paste JSON di atas
- Click Send

---

### 5. Get All Todos

**Endpoint:**
```
GET /todo
```

**URL:**
```
http://localhost:3000/todo
```

**Response:**
```json
{
  "todos": [
    {
      "id": 1,
      "description": "Buy groceries",
      "isDone": false
    }
  ]
}
```

**Postman:**
- Method: `GET`
- URL: `http://localhost:3000/todo`
- Click Send

---

### 6. Update Todo

**Endpoint:**
```
PUT /todo/:id
```

**URL:**
```
http://localhost:3000/todo/1
```

**Body (JSON):**
```json
{
  "description": "Buy groceries and cook",
  "isDone": true
}
```

**Response:**
```json
{
  "id": 1,
  "description": "Buy groceries and cook",
  "isDone": true
}
```

**Postman:**
- Method: `PUT`
- URL: `http://localhost:3000/todo/1`
- Tab Body → Raw → JSON
- Paste JSON di atas
- Click Send

---

### 7. Delete Todo

**Endpoint:**
```
DELETE /todo/:id
```

**URL:**
```
http://localhost:3000/todo/1
```

**Response:**
```json
{
  "id": 1,
  "message": "Success: deleted todo"
}
```

**Postman:**
- Method: `DELETE`
- URL: `http://localhost:3000/todo/1`
- Click Send

---

## Quick Start

### Cara Paling Cepat (Tanpa Setup Lokal)

Jika Anda ingin langsung testing tanpa setup PostgreSQL lokal, gunakan AWS URL yang sudah live:

```
http://16.176.211.129:3000/
```

**Contoh dengan curl:**

```bash
# Register user
curl -X POST http://16.176.211.129:3000/register/yourname

# Get all users
curl -X GET http://16.176.211.129:3000/users

# Get pokemon
curl -X GET http://16.176.211.129:3000/pokemon/pikachu
```

**Atau gunakan Postman, lihat API Endpoints di atas.**

---

### Cara Setup Lokal untuk Development

#### Step 1: Install Dependencies

```bash
npm install
```

#### Step 2: Setup PostgreSQL

Buat database:
```sql
CREATE DATABASE todo_db;
```

#### Step 3: Konfigurasi .env

```env
DATABASE_URL="postgresql://postgres:root@localhost:5432/todo_db"
```

#### Step 4: Jalankan Migrasi

```bash
npx prisma migrate dev --name init
```

#### Step 5: Generate Prisma Client

```bash
npx prisma generate
```

#### Step 6: Jalankan Aplikasi

```bash
npm run start:dev
```

Server akan berjalan di `http://localhost:3000`

---

## Testing dengan Postman

### Import Collection (Optional)

Anda bisa membuat collection di Postman dengan endpoint berikut:

### Collection JSON

```json
{
  "info": {
    "name": "NestJS Telegram API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Register User",
      "request": {
        "method": "POST",
        "url": "http://localhost:3000/register/{{username}}"
      }
    },
    {
      "name": "Get All Users",
      "request": {
        "method": "GET",
        "url": "http://localhost:3000/users"
      }
    },
    {
      "name": "Get Pokemon",
      "request": {
        "method": "GET",
        "url": "http://localhost:3000/pokemon/{{pokemon_name}}"
      }
    },
    {
      "name": "Create Todo",
      "request": {
        "method": "POST",
        "url": "http://localhost:3000/todo",
        "body": {
          "mode": "raw",
          "raw": "{\n  \"description\": \"Your todo\",\n  \"isDone\": false\n}"
        }
      }
    },
    {
      "name": "Get All Todos",
      "request": {
        "method": "GET",
        "url": "http://localhost:3000/todo"
      }
    },
    {
      "name": "Update Todo",
      "request": {
        "method": "PUT",
        "url": "http://localhost:3000/todo/{{todo_id}}",
        "body": {
          "mode": "raw",
          "raw": "{\n  \"description\": \"Updated todo\",\n  \"isDone\": true\n}"
        }
      }
    },
    {
      "name": "Delete Todo",
      "request": {
        "method": "DELETE",
        "url": "http://localhost:3000/todo/{{todo_id}}"
      }
    }
  ]
}
```

---

## Project Structure

```
src/
├── app.controller.ts      # API endpoints (register, users, pokemon, todo)
├── app.service.ts         # Main service untuk todo operations
├── app.module.ts          # Root module yang mengimport services
├── user.service.ts        # Service untuk user registration
├── pokemon.service.ts     # Service untuk fetch Pokemon API
├── prisma.service.ts      # Database connection service
├── main.ts                # Application entry point
├── Todo.model.ts          # Todo interface/model
├── PostTodo.dto.ts        # DTO untuk create todo
├── UpdateTodo.dto.ts      # DTO untuk update todo
└── CreateUser.dto.ts      # DTO untuk create user

prisma/
├── schema.prisma          # Database schema definition
└── migrations/            # Database migration files
```

---

## Database Schema

### User Model

Menyimpan data user yang register melalui Telegram:

```prisma
model User {
  id        Int     @id @default(autoincrement())
  username  String  @unique
  createdAt DateTime @default(now())
}
```

**Fields:**
- `id` - Unique identifier (auto increment)
- `username` - Username unik (tidak boleh duplikat)
- `createdAt` - Timestamp registrasi

---

### Todo Model

Menyimpan daftar todo:

```prisma
model Todo {
  id          Int     @id @default(autoincrement())
  description String
  isDone      Boolean
}
```

**Fields:**
- `id` - Unique identifier (auto increment)
- `description` - Deskripsi todo
- `isDone` - Status todo (done/not done)

---

## Build dan Production

### Build Project

```bash
npm run build-with-package
```

Command ini akan:
- Compile TypeScript ke JavaScript
- Copy `package.json` ke `dist/`
- Copy `schema.prisma` ke `dist/`
- Copy `.env` ke `dist/`

### Jalankan Production Mode

```bash
npm run start:prod
```

---

## Deployment ke AWS

API ini sudah di-deploy di AWS EC2 dan dapat diakses di:

```
http://16.176.211.129:3000/
```

### Jika ingin deploy versi baru:

#### 1. Build Project Lokal

```bash
npm run build-with-package
```

#### 2. Upload ke EC2

```bash
scp -i your-key.pem -r ./dist/* ubuntu@16.176.211.129:/home/ubuntu/nestjs-api/
scp -i your-key.pem ./prisma/schema.prisma ubuntu@16.176.211.129:/home/ubuntu/nestjs-api/prisma/
```

#### 3. Connect ke EC2 dan Update

```bash
ssh -i your-key.pem ubuntu@16.176.211.129

# Di server EC2
cd /home/ubuntu/nestjs-api
npm install
npx prisma migrate deploy
npm run start:prod
```

#### 4. Update Database URL

Pastikan `.env` di EC2 memiliki database URL yang benar (RDS endpoint):

```env
DATABASE_URL="postgresql://postgres:password@your-rds-endpoint:5432/todo_db"
```

---

## Environment Variables

### Local Development

```env
DATABASE_URL="postgresql://postgres:root@localhost:5432/todo_db"
```

### AWS Production

```env
DATABASE_URL="postgresql://postgres:PasswordAnda123@database-1.c9iimyks65fz.ap-southeast-2.rds.amazonaws.com:5432/nestjsdb"
```

---

## Troubleshooting

### Error: "Can't reach database server"

**Penyebab:** PostgreSQL service tidak running atau koneksi database gagal

**Solusi:**
1. Pastikan PostgreSQL service sudah running
   ```bash
   net start postgresql-x64-15
   ```
2. Verifikasi credential di `.env`
3. Cek koneksi: 
   ```bash
   Test-NetConnection -ComputerName localhost -Port 5432
   ```

### Error: "Environment variable not found: DATABASE_URL"

**Penyebab:** File `.env` tidak ada atau tidak terbaca

**Solusi:**
1. Pastikan file `.env` ada di root folder project
2. Isi dengan credential yang benar:
   ```env
   DATABASE_URL="postgresql://postgres:root@localhost:5432/todo_db"
   ```
3. Restart aplikasi:
   ```bash
   npm run start:dev
   ```

### Error: "Username already exists"

**Penyebab:** Username sudah terdaftar di database

**Solusi:**
- Gunakan username yang berbeda
- Atau hapus user dari database:
  ```sql
  DELETE FROM "User" WHERE username = 'old_username';
  ```

### Error: "Pokemon tidak ditemukan"

**Penyebab:** Nama pokemon tidak valid atau salah spell

**Solusi:**
- Pastikan nama pokemon benar (lowercase)
- Contoh yang valid: `pikachu`, `charizard`, `blastoise`
- Akses API Pokemon langsung: `https://pokeapi.co/api/v2/pokemon/pikachu`

### Error: "Port 3000 already in use"

**Penyebab:** Port 3000 sudah digunakan aplikasi lain

**Solusi:**
```bash
# Kill proses yang menggunakan port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

---

## Performance Tips

1. **Gunakan Prisma Client yang sudah di-generate:**
   ```bash
   npx prisma generate
   ```

2. **Untuk production, gunakan mode optimize:**
   ```bash
   npm run build && npm run start:prod
   ```

3. **Monitor database connection:**
   - Limit connection pool di `.env`
   - Gunakan connection pooling untuk RDS

4. **Cache Pokemon responses:**
   - Implementasikan caching untuk Pokemon API calls

---

## Testing Endpoints

### Dengan cURL

```bash
# Register user
curl -X POST http://16.176.211.129:3000/register/john_telegram

# Get users
curl -X GET http://16.176.211.129:3000/users

# Get pokemon
curl -X GET http://16.176.211.129:3000/pokemon/pikachu

# Create todo
curl -X POST http://16.176.211.129:3000/todo \
  -H "Content-Type: application/json" \
  -d '{"description":"Buy milk","isDone":false}'

# Get todos
curl -X GET http://16.176.211.129:3000/todo
```

### Dengan Python

```python
import requests

BASE_URL = "http://16.176.211.129:3000"

# Register user
response = requests.post(f"{BASE_URL}/register/john_telegram")
print(response.json())

# Get pokemon
response = requests.get(f"{BASE_URL}/pokemon/pikachu")
print(response.json())
```

### Dengan JavaScript/Node.js

```javascript
const axios = require('axios');

const BASE_URL = 'http://16.176.211.129:3000';

// Register user
axios.post(`${BASE_URL}/register/john_telegram`)
  .then(res => console.log(res.data))
  .catch(err => console.error(err));

// Get pokemon
axios.get(`${BASE_URL}/pokemon/pikachu`)
  .then(res => console.log(res.data))
  .catch(err => console.error(err));
```

---

## Contributing

Jika ingin berkontribusi:

1. Fork repository
2. Buat branch feature: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push ke branch: `git push origin feature/amazing-feature`
5. Open Pull Request

---

## Tech Stack

- **Framework:** NestJS v9
- **Database:** PostgreSQL v12+
- **ORM:** Prisma v5.11
- **Runtime:** Node.js v16+
- **Language:** TypeScript v4.7
- **External API:** PokeAPI v2

---

## License

UNLICENSED

---

## Contact & Support

Jika ada pertanyaan atau issue:
- Email: developer@example.com
- Repository: https://github.com/muhammad-muchson/praktik
- Live API: http://16.176.211.129:3000/

---

## Changelog

### v1.0.0 (November 19, 2025)
- ✅ User registration endpoint
- ✅ Pokemon API integration
- ✅ Todo CRUD operations
- ✅ AWS EC2 deployment
- ✅ Complete documentation

---

**Last Updated:** November 19, 2025  
**Status:** Live on AWS ✅
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://kamilmysliwiec.com)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](LICENSE).
