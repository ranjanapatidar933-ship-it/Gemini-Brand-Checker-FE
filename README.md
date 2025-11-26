# Gemini Brand Checker - Frontend

Vite + React single-page app that talks to the backend and displays brand mention results.

## Setup

```bash
cd frontend
cp .env.example .env  
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Deploy the `dist` folder to Vercel or any static hosting.

## Features

- One-page form (prompt + brand + Run button)
- Results table with:
  - Prompt
  - Brand
  - Mentioned (yes/no)
  - Position of mention
  - Fallback indicator
- CSV download of all results.
