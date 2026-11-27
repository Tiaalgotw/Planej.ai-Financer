# Planej.ai — Financial Goal Simulator

<p>
  <strong>A responsive financial planning app that turns income, expenses, debts, and deadlines into clear, actionable savings insights.</strong>
</p>

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwindcss&logoColor=white)

## Overview

**Planej.ai** is a front-end portfolio project built to help users plan realistic financial goals. It guides users through a short, step-based questionnaire and calculates how much they can save each month, whether the target deadline is achievable, and how long reaching the goal may take.

The project also demonstrates practical product engineering: responsive design, internationalization, theme support, browser persistence, reusable components, route-based navigation, and domain-specific calculations.

## What the app does

1. Collects the user's monthly income, fixed expenses, debts, goal name, target amount, and deadline.
2. Calculates monthly disposable income and the required monthly savings.
3. Estimates the time needed to reach the goal.
4. Explains whether the goal is achievable, ahead of schedule, or needs an adjustment.
5. Saves completed simulations locally and makes them available through a history view.

## Key features

- **Guided simulation flow** — A six-step form with progress feedback and back/next navigation.
- **Personalized results** — Clear estimates for monthly availability, savings targets, and goal feasibility.
- **Simulation history** — Local persistence with save, reopen, remove, and clear actions.
- **Three languages** — English, Brazilian Portuguese, and Japanese.
- **Light and dark themes** — Theme and language preferences persist between sessions.
- **Responsive interface** — Layout and navigation adapted for mobile and desktop screens.
- **Reusable UI components** — Shared buttons, inputs, progress indicators, form steps, header, and layout components.

## Technologies used and learned

| Area | Tools 
|---|---|---|
| UI | React 19 
| Language | TypeScript 
| Build | Vite 
| Styling | Tailwind CSS 4 
| Routing | React Router 7 
| Icons | Lucide React 


## Core calculation

The simulation engine calculates the user's monthly available balance and compares it with the amount required to meet the requested deadline.

```text
Monthly available = Income - Expenses - Debts
Required monthly savings = Goal amount / Deadline
Estimated goal months = Goal amount / Monthly available

Achievable when:
  Monthly available > 0
  AND Monthly available >= Required monthly savings
```

The goal deadline is measured in months, and estimates are rounded up to represent complete months. Invalid or non-numeric input is normalized safely by the calculation utility.

## Application structure

```text
src/
├── component/      # Shared UI components and layouts
├── context/        # Theme and legacy language contexts
├── data/           # Simulation form definitions and types
├── hooks/          # Reusable React hooks
├── i18n/           # English, Portuguese, and Japanese translations
├── languages/      # Active language context and provider
├── pages/          # Form, result, history, and page-level views
├── services/       # Application service types
├── utils/          # Financial calculations and Local Storage history
├── router.tsx      # Route configuration
└── App.tsx         # Application providers and root router
```


Open the local address displayed by Vite, typically `http://localhost:5173`.

## Future changes

- Button themes
- More functions on history
- More options on simulation

## Available scripts

```bash
npm run dev      # Start the development server
npm run build    # Run TypeScript checks and create a production build
npm run lint     # Run ESLint
npm run preview  # Preview the production build locally
```


