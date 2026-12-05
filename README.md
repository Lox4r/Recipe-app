# Recipe App

## Project Description

Recipe App is a full-stack web application that allows users to create,
organize, edit, and delete their personal recipes and categories.
Users can register, log in, and manage their collections through a
protected dashboard.

## Team

- Logan Oyolo - Developer and Team Leader

This project was completed independently because no teammates
were available.

## Technologies

- Next.js App Router
- TypeScript
- React
- Tailwind CSS
- MongoDB
- Auth.js
- Zod
- Prettier

## Features

- User registration, login, and logout
- Protected pages and API routes
- Recipe CRUD operations
- Category CRUD operations
- Dynamic dashboard with database statistics
- Responsive design
- Server-side validation
- Reusable UI components

## Local Setup

1. Clone the repository.
2. Run `npm install`.
3. Create a `.env.local` file with the following variables:

   MONGODB_URI=your_mongodb_connection_string
   AUTH_SECRET=your_auth_secret

4. Run `npm run dev`.
5. Open http://localhost:3000.

## API Routes

| Endpoint                | Methods                | Description       |
| ----------------------- | ---------------------- | ----------------- |
| /api/recipes            | GET, POST, PUT, DELETE | Manage recipes    |
| /api/categories         | GET, POST, PUT, DELETE | Manage categories |
| /api/auth/[...nextauth] | GET, POST              | Authentication    |

Recipe and category endpoints require authentication.
Users can only access and modify their own records.

## Reusable Components

- Header
- Footer
- CrudManager
- PageHeading
- Panel

## Deployment

The application is designed for deployment on Vercel.
Configure MONGODB_URI and AUTH_SECRET in the Vercel
environment variables before deploying.

## Known Limitations

- Recipes are private to each user.
- Categories are stored as text in recipe records.
- Recipe images and public sharing are not implemented.

## Repository

https://github.com/Lox4r/Recipe-app

## Project Board

https://github.com/users/Lox4r/projects/8/views/1
