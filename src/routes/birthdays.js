const express = require('express');
const { getDB } = require('../config/db');

const router = express.Router();

// Middleware to check if user is authenticated
const isAuthenticated = (req, res, next) => {
    if (req.session.userId) {
        return next();
    }
    res.status(401).json({ error: 'Unauthorized' });
};

router.use(isAuthenticated);

// Get all birthdays
router.get('/', async (req, res) => {
    try {
        const db = getDB();
        const birthdays = await db.all('SELECT * FROM birthdays WHERE user_id = ? ORDER BY date_of_birth', [req.session.userId]);
        res.json(birthdays);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Add a birthday
router.post('/', async (req, res) => {
    const { name, date_of_birth, relationship, message_template } = req.body;

    if (!name || !date_of_birth) {
        return res.status(400).json({ error: 'Name and Date of Birth are required' });
    }

    try {
        const db = getDB();
        const result = await db.run(
            'INSERT INTO birthdays (user_id, name, date_of_birth, relationship, message_template) VALUES (?, ?, ?, ?, ?)',
            [req.session.userId, name, date_of_birth, relationship, message_template]
        );
        res.status(201).json({ id: result.lastID, message: 'Birthday added successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Update a birthday
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { name, date_of_birth, relationship, message_template } = req.body;

    try {
        const db = getDB();
        const result = await db.run(
            'UPDATE birthdays SET name = ?, date_of_birth = ?, relationship = ?, message_template = ? WHERE id = ? AND user_id = ?',
            [name, date_of_birth, relationship, message_template, id, req.session.userId]
        );

        if (result.changes === 0) {
            return res.status(404).json({ error: 'Birthday not found or unauthorized' });
        }

        res.json({ message: 'Birthday updated successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Delete a birthday
router.delete('/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const db = getDB();
        const result = await db.run('DELETE FROM birthdays WHERE id = ? AND user_id = ?', [id, req.session.userId]);

        if (result.changes === 0) {
            return res.status(404).json({ error: 'Birthday not found or unauthorized' });
        }

        res.json({ message: 'Birthday deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
