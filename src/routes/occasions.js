const express = require('express');
const router = express.Router();
const { getDB } = require('../config/db');

// Get all occasions
router.get('/', async (req, res) => {
    try {
        const db = getDB();
        const occasions = await db.all('SELECT * FROM occasions');
        res.json(occasions);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get templates for a specific occasion
router.get('/:id/templates', async (req, res) => {
    try {
        const db = getDB();
        const templates = await db.all('SELECT * FROM templates WHERE occasion_id = ?', req.params.id);
        res.json(templates);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
