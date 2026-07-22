# Employee Management System

A role-based employee management dashboard built with React and Vite. It includes separate views for admin and employees, task assignment, task status updates, and a built-in employee signup flow for reviewers.

## Features

- Admin dashboard for task assignment and tracking
- Employee dashboard for task actions and progress updates
- Tabbed login UI for admin and employee access
- New employee account creation without backend support
- Local persistence with `localStorage`
- Cleaner responsive UI for desktop and mobile

## Login Flow

- Admin login: `admin@example.com` / `123`
- Existing employee login: any seeded employee email with password `123`
- New user flow: create a new employee account from the login screen, then sign in with the new details

## Local Setup

```bash
npm install
npm run dev
```

## Notes for Reviewers

- Use the employee signup option if you want to test the app with a fresh user.
- Admin can assign tasks to employees and task counters update immediately.
- The app stores user data locally, so changes persist while testing in the browser.
