# DonadeX Academy

DonadeX Academy is an online learning platform built with Next.js. The current
app is a responsive landing page and course discovery experience, designed to
help learners explore practical, expert-led courses.

## Features

- Responsive academy landing page with course, approach, and mentor sections
- Search courses by title, category, or instructor
- Filter the course catalog by category
- Course cards with level, lesson count, rating, instructor, and price
- Custom DonadeX Academy branding and metadata

Course information is currently sample data stored in `src/app/page.tsx`. The
app does not yet include accounts, enrollment, payments, or a backend.

## Tech stack

- Next.js App Router
- React and TypeScript
- Tailwind CSS 4

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create an optimized production build |
| `npm start` | Serve the production build |