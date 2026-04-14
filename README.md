# Interview Task — React + TypeScript + Vite

A simple user directory application built with React, TypeScript, Vite, Tailwind CSS, and React Router.

## Overview

This application demonstrates:

- User listing with client-side search and pagination
- User detail pages using route parameters
- Loading skeletons and error handling
- Clean component structure with reusable UI pieces
- Integration with an API service module using Axios

## Features

- Home page with navigation to the users list
- Users page with debounced search and pagination
- User detail page with profile information
- Responsive layout and Tailwind styling

## Tech Stack

- React 19
- TypeScript
- Vite
- React Router DOM
- Tailwind CSS
- Axios
- ESLint

## Project Structure

- `src/App.tsx` — application routes
- `src/pages/Home.tsx` — home screen
- `src/pages/Users.tsx` — user list with search/pagination
- `src/pages/UserDetails.tsx` — selected user details
- `src/components/` — UI components
- `src/services/usersApi.ts` — fetch users service
- `src/types/` — Type definitions

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run linting:

```bash
npm run lint
```

## Notes

- The users page fetches data from the service layer and supports localized UI text.
- The detail page uses the selected user ID from the URL.

## License

This repository is provided for interview and evaluation purposes.
