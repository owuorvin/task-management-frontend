## Task Management Frontend

A React-based task management board with drag-and-drop functionality. Built this for managing team tasks without the complexity of Jira or Trello.

## Setup

# Install dependencies

npm install

# Setup environment variables
# Create .env file with:

REACT_APP_API_BASE_URL=https://localhost:7243/api

# Run it

npm start
App runs on http://localhost:3000

## Requirements

Node.js 18+
Backend API running (see backend repo)

## Features

Login/Register with JWT auth
Create, edit, delete tasks
Drag tasks between columns (Todo → In Progress → Done)
Assign tasks to users
Filter by status or assignee
Priority levels (Low, Medium, High, Urgent)

## Tech Stack

React 18 with hooks
Tailwind CSS for styling
Axios for API calls
React Router v6
React Hook Form
React Hot Toast for notifications

## Project Structure

src/
├── components/     # Reusable components (TaskCard, TaskModal,TaskColumn etc)
├── pages/         # Page components (Login, Dashboard,Register)
├── contexts/      # Auth context
├── services/      # API service layer
└── App.js         # Main app with routing
Test Accounts
Use these for testing:

Admin: admin@gmail.com / admin123
User: gare@gmail.com / user123

## Common Issues

Can't connect to backend?

Make sure backend is running on port 7243
Make sure front end is running on http:localhost:3000 if not add the new URL on backend Program file section  AddPolicy
Check your .env file
Accept the HTTPS certificate by visiting the API URL directly

Styles look broken?

Restart the dev server
Check if Tailwind is configured properly

## Module not found errors?

bashrm -rf node_modules package-lock.json
npm install

## Scripts

npm start - Run development server
npm build - Build for production

## Deployment

Build and deploy to any static hosting:
bashnpm run build

# Deploy the 'build' folder to Netlify, Vercel, etc.