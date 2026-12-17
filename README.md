# Promise App Backend

A RESTful API for creating and tracking promises. The backend supports user registration and login, Google authentication, profile and category management, and promise status tracking.

## Tech Stack

- Node.js and Express
- PostgreSQL
- Prisma ORM
- JWT authentication
- Argon2 password hashing
- Joi validation
- Google OAuth

## Prerequisites

- Node.js 18 or later
- npm
- A PostgreSQL database

## Installation

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root:

   ```env
   DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"
   GOOGLE_CLIENT_ID="your-google-client-id"
   ```

3. Configure the environment in `config/development.json` or `config/production.json`. Required settings include:

   - `PORT`
   - `appSecret`
   - `frontendUrl`

4. Generate the Prisma client and apply migrations:

   ```bash
   npx prisma generate
   npx prisma migrate deploy
   ```

5. Start the server:

   ```bash
   npm start
   ```

   For development with automatic restarts:

   ```bash
   npm run dev
   ```

The API runs on `http://localhost:5000` by default.

## API Routes

### Authentication

- `POST /users/register` - Register a user
- `POST /auth/login` - Log in with email and password
- `POST /auth/google` - Log in with Google

### Promises

- `POST /promise/create` - Create a promise
- `PUT /promise/update/:id` - Update a promise
- `PATCH /promise/status/:id` - Update promise status
- `GET /promise/allpromises` - Get the authenticated user's promises
- `GET /promise/single/:id` - Get one promise
- `DELETE /promise/delete/:id` - Delete a promise

Promise routes require a bearer token:

```http
Authorization: Bearer <access_token>
```

Allowed promise statuses are `pending`, `kept`, and `broken`.

### Profiles and Categories

- `GET /profile` - Get the authenticated user's profile
- `PUT /profile/update` - Update the authenticated user's profile
- `GET /categories/all` - List categories
- `POST /categories/create` - Create a category
- `PUT /categories/update/:id` - Update a category
- `DELETE /categories/delete/:id` - Delete a category

## Project Structure

```text
routes/       Express route handlers
middleware/   Authentication and error middleware
helper/       Prisma client setup
services/     Email and external service integrations
joischema/    Request validation schemas
prisma/       Database schema and migrations
config/       Environment-specific configuration
```