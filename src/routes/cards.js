const express = require('express');
const router = express.Router();
const { getDB } = require('../config/db');

// Generate a new card (Save details)
router.post('/generate', async (req, res) => {
    const { user_id, template_id, sender_name, receiver_name, message, date } = req.body;

    // Simple validation
    if (!user_id || !template_id || !sender_name || !receiver_name) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    try {
        const db = getDB();
        const result = await db.run(
            `INSERT INTO generated_cards (user_id, template_id, sender_name, receiver_name, message, date) 
             VALUES (?, ?, ?, ?, ?, ?)`,
            [user_id, template_id, sender_name, receiver_name, message, date]
        );
        res.status(201).json({ id: result.lastID, message: 'Card generated successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get user's generated cards (History)
router.get('/history/:userId', async (req, res) => {
    try {
        const db = getDB();
        const cards = await db.all(
            `SELECT gc.*, t.name as template_name, o.name as occasion_name 
             FROM generated_cards gc
             JOIN templates t ON gc.template_id = t.id
             JOIN occasions o ON t.occasion_id = o.id
             WHERE gc.user_id = ? ORDER BY gc.created_at DESC`,
            req.params.userId
        );
        res.json(cards);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
