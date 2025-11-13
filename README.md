# Docnova Frontend Task

Simple React application with login, invoice list and invoice detail pages.

## Tech Stack

- React (Vite + Rolldown)
- Redux Toolkit
- React Router
- Ant Design
- i18next (TR / EN)
- Axios

## Features

- Login page with form validation
- Successful login stores user object (including JWT and company info) in Redux
- User data is persisted in `localStorage` (page refresh does not log out)
- Auto logout when JWT expiration date is reached
- Invoice list page
  - Fetches invoices for the logged in company
  - Displays them using Ant Design `Table`
  - Shows invoice detail button for each row
- Invoice detail page
  - Reads selected invoice from Redux
  - Displays details using Ant Design `Descriptions`
- Language switch (TR / EN) with i18next
- API error handling with user friendly messages
- Vite dev server proxy for backend API

## Getting Started

```bash
npm install
npm run dev