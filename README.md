# Studio60

Studio60 is a web development project delivered in three versions, combining WordPress, Laravel, Statamic, and Gatsby.

## Project Structure

```text
Studio60/
├── wordpress/   # WordPress custom theme
├── studio60/    # Laravel + Statamic backend
├── frontend/    # Gatsby frontend
└── README.md
```

## 1. WordPress Version

A custom WordPress theme featuring:
- Homepage
- Services
- Projects
- About
- Contact
- Custom post types for services and projects
- Responsive design

**Local setup:** Install WordPress using LocalWP, copy the `wordpress/studio60` theme into `wp-content/themes/`, and activate the Studio60 theme.

## 2. Laravel + Statamic Backend

The backend manages website content through the Statamic Control Panel.

**Local URL:** `http://127.0.0.1:8000`

**Control Panel:** `http://127.0.0.1:8000/cp`

### Installation

```bash
cd studio60
composer install
```

Configure your `.env` file using `.env.example`, then run:

```bash
php artisan key:generate
php artisan serve
```

### API Endpoints

- `/api/services`
- `/api/projects`

## 3. Gatsby Frontend

The Gatsby frontend contains:
- Home
- Services
- Projects
- About
- Contact
- English and French language options
- Responsive design
- Content fetched from the Laravel API

### Installation

```bash
cd frontend
npm install
npm run develop -- --port 8001
```

**Local URL:** `http://localhost:8001`

Make sure the Laravel backend is running before using the Gatsby frontend.

## Technologies

- WordPress
- PHP
- Laravel
- Statamic CMS
- Gatsby
- React
- JavaScript
- HTML
- CSS
- Git and GitHub

## Repository

[Studio60 on GitHub](https://github.com/noursriha/Studio60)

## Author

Nour Sriha