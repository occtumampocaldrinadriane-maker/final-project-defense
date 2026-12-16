# Final Project — Mobile Application

A mobile application built using React Native and Expo, with a Laravel REST API backend and MySQL database.

This project includes user authentication and post management features.

## Technologies Used

### Mobile Application
- React Native
- Expo SDK 56
- Expo Router
- TypeScript
- Axios
- AsyncStorage

### Backend
- PHP 8.2+
- Laravel 12
- Laravel Sanctum
- MySQL

## Project Structure

```text
final-project/
├── backend/    # Laravel REST API
└── mobile/     # React Native Expo application
```

## Prerequisites

Install the following before running the project:

- Git
- PHP 8.2 or newer
- Composer
- Node.js and npm
- XAMPP (Apache and MySQL)
- Visual Studio Code
- Expo Go on your Android or iOS device

## 1. Clone the Repository

Open PowerShell and run:

```bash
git clone https://github.com/occtumampocaldrinadriane-maker/final-project-defense.git
```

Navigate into the project:

```bash
cd final-project-defense
```

Open the project in VS Code:

```bash
code .
```

## 2. Backend Setup (Laravel)

Open a terminal and navigate to the backend:

```bash
cd backend
```

Install dependencies:

```bash
composer install
```

Create your environment file:

```bash
Copy-Item .env.example .env
```

Generate the Laravel application key:

```bash
php artisan key:generate
```

### Database Configuration

1. Open XAMPP.
2. Start MySQL.
3. Open phpMyAdmin: http://localhost/phpmyadmin
4. Create a new database named:

```text
final_project_db
```

5. Open `backend/.env`.
6. Find the database configuration and update it:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=final_project_db
DB_USERNAME=root
DB_PASSWORD=
```

If your MySQL installation uses a password, enter it in `DB_PASSWORD`.

Save the file.

### Run Database Migrations

Make sure you are inside the `backend` directory.

Run:

```bash
php artisan migrate
```

Laravel will automatically create the required database tables.

### Start the Backend Server

Run:

```bash
php artisan serve --host=0.0.0.0 --port=8000
```

The backend API will be available at:

```text
http://127.0.0.1:8000
```

Keep this terminal running.

## 3. Mobile Application Setup (Expo)

Open another terminal.

Navigate to the mobile directory:

```bash
cd mobile
```

Install dependencies:

```bash
npm install
```

Create the mobile environment file:

```bash
Copy-Item .env.example .env
```

### Configure the API URL

Your phone needs to connect to the Laravel backend running on your laptop.

First, find your laptop's IPv4 address.

Open another PowerShell terminal and run:

```bash
ipconfig
```

Look for the IPv4 Address under your active Wi-Fi adapter.

For example:

```text
192.168.1.24
```

Open `mobile/.env` and update:

```env
EXPO_PUBLIC_API_URL=http://YOUR_LAPTOP_IP:8000
```

Replace `YOUR_LAPTOP_IP` with your actual IPv4 address.

Example:

```env
EXPO_PUBLIC_API_URL=http://192.168.1.24:8000
```

Save the file.

**Important:** Use your own laptop's IP address. Do not copy another group member's IP address.

## 4. Run the Mobile Application

Make sure:

- Your Laravel backend is running.
- Your phone and laptop are connected to the same Wi-Fi network.
- Your mobile `.env` contains the correct laptop IP address.

Inside the `mobile` directory, run:

```bash
npx expo start --lan -c
```

Wait for the QR code to appear.

Open Expo Go on your phone and scan the QR code.

The application should now open on your device.

## 5. Application Features

### Authentication
- User Registration
- User Login
- User Logout
- Authenticated API access

### Post Management
- View all posts
- View individual post details
- Create a post
- Upload a post image
- Update an existing post
- Keep or change an existing post image
- Delete a post with confirmation

### User Access
- Authentication using Laravel Sanctum
- Protected post API endpoints
- Post ownership validation for update and delete operations

## 6. API Routes

All routes are prefixed with:

```text
/api
```

### Public Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/register` | Register a new account |
| POST | `/login` | Log in |

### Protected Routes

These endpoints require authentication.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/logout` | Log out |
| GET | `/user` | Get authenticated user |
| GET | `/post` | Get all posts |
| GET | `/post/{id}` | Get a specific post |
| POST | `/post` | Create a post |
| PUT | `/post/{id}` | Update a post |
| DELETE | `/post/{id}` | Delete a post |

## 7. Troubleshooting

### Cannot connect to the backend

- Make sure the Laravel server is running.
- Check your laptop's IPv4 address.
- Make sure your phone and laptop are connected to the same Wi-Fi.
- Check that the IP address in `mobile/.env` is correct.

### Database connection error

- Make sure MySQL is running in XAMPP.
- Check your database name and credentials in `backend/.env`.
- Make sure the database exists in phpMyAdmin.

### Expo cannot connect

Try restarting Expo with:

```bash
npx expo start --lan -c
```

Check that your phone and laptop are on the same network.

### Missing dependencies

For the backend:

```bash
composer install
```

For the mobile application:

```bash
npm install
```

## 8. Important Notes

- Each developer must create their own environment files.
- Do not upload private `.env` files or database passwords to GitHub.
- Each developer must configure their own MySQL database.
- The mobile application must use the developer's own laptop IPv4 address.
- Keep the Laravel and Expo servers running while testing the application.

---

## Repository

GitHub: https://github.com/occtumampocaldrinadriane-maker/final-project-defense

**Developed as a Final Project.**