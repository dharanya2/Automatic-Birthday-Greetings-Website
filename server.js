const express = require('express');
const session = require('express-session');
const cors = require('cors');
const path = require('path');
const { initializeDB } = require('./src/config/db');
const authRoutes = require('./src/routes/auth');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Session
app.use(session({
    secret: 'your_secret_key', // In production, use environment variable
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false } // Set to true if using HTTPS
}));

// Initialize Database
initializeDB().then(() => {
    // Routes
    app.use('/api/auth', authRoutes);
    // app.use('/api/birthdays', require('./src/routes/birthdays')); // Deprecated/Optional
    app.use('/api/occasions', require('./src/routes/occasions'));
    app.use('/api/templates', require('./src/routes/templates'));
    app.use('/api/cards', require('./src/routes/cards'));

    // Start Scheduler
    const { startScheduler } = require('./src/cron/scheduler');
    startScheduler();

    // Start Server
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
}).catch(err => {
    console.error('Failed to initialize database:', err);
});
