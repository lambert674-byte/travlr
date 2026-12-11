# Travlr Getaways - CS 465 Module Seven

**Developer:** Matthew Lambert
**Course:** CS 465 - Full Stack Development

## Project Overview

Travlr Getaways is a full-stack travel management application developed using the MEAN stack: MongoDB, Express, Angular, and Node.js.

Module Seven implements authentication and security for the administrative application, allowing authenticated users to manage travel packages while preventing unauthorized modifications.

## Security Features

- User registration and authentication
- Salted password hashing
- JSON Web Token (JWT) authentication
- Protected API endpoints
- Angular authentication route guards
- HTTP authentication interceptor
- Login and logout functionality
- Conditional administrative controls
- Environment variable protection for JWT secrets

## Prerequisites

- Node.js 22.12 or newer within a supported LTS release
- npm
- MongoDB running locally
- Google Chrome for unit testing

## Installation

Open a terminal in the root `travlr` directory.

Install backend dependencies:

```powershell
npm ci
```

Install Angular dependencies:

```powershell
cd app_admin
npm ci
cd ..
```

## Environment Configuration

Create a `.env` file in the root `travlr` directory.

Generate a unique JWT secret using:

```powershell
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Add the generated value to the `.env` file:

```text
JWT_SECRET=YOUR_GENERATED_SECRET
```

The `.env` file is intentionally excluded from version control and the submission archive to protect sensitive configuration information.

## Database Setup

Ensure MongoDB is running locally at:

```text
mongodb://127.0.0.1:27017/travlr
```

Populate the database:

```powershell
node seed.js
```

## Start the Backend

From the root directory, run:

```powershell
npm start
```

The backend will be available at:

```text
http://localhost:3000
```

## Start the Angular Application

Open a separate terminal and run:

```powershell
cd app_admin
npm start
```

The administrative application will be available at:

```text
http://localhost:4200
```

## Authentication Testing

Register a new test account using the application's registration functionality or the registration API endpoint.

After logging in, authenticated users can add, edit, and delete trips. Unauthenticated users can view available trips but cannot perform administrative modifications.

## Unit Testing

From the `app_admin` directory, run:

```powershell
npx ng test --watch=false
```

## Production Build

From the `app_admin` directory, run:

```powershell
npx ng build
```

The production build is generated in `app_admin/dist/travlr-admin`.

## GitHub Repository

https://github.com/lambert674-byte/travlr/tree/module7

## Security Notice

Private credentials, JWT secrets, installed dependencies, and generated build directories are excluded from the submission archive. Each installation should use its own JWT secret.
