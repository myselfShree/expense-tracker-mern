# Expense Tracker (MERN Stack)

A lightweight full-stack application to record, filter, search, and manage daily expenses with MongoDB persistence.

## Features
- Add expenses with title, amount, category (`Food`, `Travel`, `Bills`, `Shopping`, `Other`), and date.
- Real-time total spending calculation for displayed expenses.
- Search by title and filter by category.
- Delete expenses with instant UI refresh.
- Input validation and centralized API error handling.

## Technologies Used
- **Frontend:** React.js (Vite), Axios, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **AI Tool:** Code0 VS Code Extension

## Application Architecture
- `server/models/Expense.js` – Mongoose schema with field & enum validation
- `server/routes/expenseRoutes.js` – REST API endpoints (`GET`, `POST`, `DELETE`)
- `server/server.js` – Express app, MongoDB connection & error middleware
- `client/src/App.jsx` – React frontend UI & API integration

## Setup & Installation
1. Clone the repository:
   ```bash
   git clone [https://github.com/myselfShree/expense-tracker-mern.git](https://github.com/myselfShree/expense-tracker-mern.git)
   cd expense-tracker
