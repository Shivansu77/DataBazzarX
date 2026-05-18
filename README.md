# DataBazzarX

Market Databank Generation & Sharing Platform built with Laravel and React.

## Simple Meaning

This project is a website where people collect and share market price data.

Users can:

- add market records like `Tomato = 40 INR/kg`
- store the data in the backend
- browse public records by product, category, and location
- download the shared databank as CSV

One-line definition:

> It is a web-based platform that allows users to collect, store, and share market-related data using Laravel MVC architecture.

## Features

- public market databank listing
- add market data form for contributors
- product price, location, date, and source tracking
- CSV export for public sharing
- authentication for viewer, contributor, and admin demo roles
- MongoDB-ready backend with safe local SQLite fallback when the PHP MongoDB extension is unavailable

## Tech Stack

- frontend: React + Vite
- backend: Laravel 12 + Sanctum
- database target: MongoDB
- local fallback: SQLite

## Demo Accounts

- Viewer: `buyer@databazaar.test`
- Contributor: `seller@databazaar.test`
- Admin: `admin@databazaar.test`
- Password: `password123`

## Backend Database Note

The backend is configured to prefer MongoDB.

If the PHP MongoDB extension is not installed on the machine, the app automatically falls back to SQLite so local development keeps working.

Relevant env values:

- `DB_CONNECTION=mongodb`
- `DB_FALLBACK_CONNECTION=sqlite`
- `MONGODB_URI=...`
- `MONGODB_DATABASE=databazzarx`
- `DB_SQLITE_DATABASE=.../backend/database/database.sqlite`

## Local Run

### Backend

```bash
cd backend
/Applications/XAMPP/xamppfiles/bin/php artisan migrate:fresh --seed
/Applications/XAMPP/xamppfiles/bin/php artisan serve
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## MVC Mapping

- Model: stores market records in the database
- View: shows the market prices on screen
- Controller: handles add/list/show/export logic

## Project Flow

1. User adds product name, price, location, and date.
2. Laravel stores the record in the databank.
3. Other users open the site and view the latest shared prices.
4. Public CSV export allows easy sharing and analysis.
