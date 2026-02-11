# Automatic Birthday Greetings Website

A full-stack web application that allows users to manage birthday entries and automatically generates greetings when the date arrives. Built with Node.js, Express, and SQLite.

## Features

-   **User Authentication**: Secure registration and login system.
-   **Dashboard**: Manage birthday entries (Add, Edit, Delete).
-   **Automatic Greetings**: Scheduler checks for birthdays daily and generates messages.
-   **Responsive Design**: Modern Glassmorphism UI/UX.

## Tech Stack

-   **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
-   **Backend**: Node.js, Express.js
-   **Database**: SQLite
-   **Authentication**: bcrypt, express-session
-   **Scheduler**: node-cron

## Project Structure

```
birthday_wisher/
├── database/          # SQLite database storage
├── public/            # Static assets (HTML, CSS, JS)
├── src/
│   ├── config/        # Database configuration
│   ├── routes/        # API routes (Auth, Birthdays)
│   └── cron/          # Scheduler for greetings
├── server.js          # Application entry point
└── package.json       # Dependencies
```

## Setup Instructions

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Start the Server**:
    ```bash
    npm start
    ```
    The server will start on `http://localhost:3000`.

3.  **Access the Application**:
    Open your browser and navigate to `http://localhost:3000`.

## Usage

1.  **Register** a new account.
2.  **Login** with your credentials.
3.  **Add Birthdays** via the dashboard.
4.  **View Greetings**: check the server console at midnight (or change the cron schedule in `src/cron/scheduler.js` to test).

## Future Enhancements

-   Email integration (Nodemailer) to send actual emails.
-   WhatsApp/SMS integration (Twilio).
-   UI improvements with a frontend framework (React/Vue).
