# Team Task Tracker

A responsive task management application built using React. It helps users manage projects, assign tasks, track progress, and monitor deadlines through a simple dashboard.

## Features

- User Login and Logout
- Protected Routes
- Dashboard with Task Statistics
- Project Management
- Create, Edit and Delete Projects
- Manage Project Members
- Task Management
- Create, Edit and Delete Tasks
- Search and Filter Tasks
- Filter by Status, Priority and Assignee
- Sort Tasks by Due Date
- Upcoming and Overdue Task Tracking
- Loading and Error States
- Responsive Design
- Automated Testing
- Error Boundary

## Technologies Used

- React
- JavaScript
- React Router DOM
- Bootstrap 5
- Bootstrap Icons
- CSS
- Vite
- Vitest
- React Testing Library
- LocalStorage

## Installation

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Open the project folder:

   ```bash
   cd team-task-tracker
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL shown in your terminal.

## Demo Login Credentials

**Email:** admin@demo.com

**Password:** password123

## Run Tests

Run automated tests using:

```bash
npm run test
```

## Build for Production

```bash
npm run build
```

## Project Structure

```text
team-task-tracker/
├── public/
├── src/
│   ├── components/
│   ├── data/
│   ├── pages/
│   ├── services/
│   ├── test/
│   ├── tests/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Data Storage

This learning project uses browser LocalStorage through a dedicated data service to store project and task information.

The authentication flow uses demo credentials and a simulated login process.

## Purpose

This project was developed as a frontend engineering learning and internship assignment to practice React fundamentals, reusable components, routing, state management, responsive UI, data handling, and automated testing.