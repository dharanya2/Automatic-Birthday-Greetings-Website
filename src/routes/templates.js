const express = require('express');
const router = express.Router();
const { getDB } = require('../config/db');

// Add a new template
router.post('/', async (req, res) => {
    const { occasion_id, name, image_url, css_styles, html_structure } = req.body;

    if (!occasion_id || !name || !css_styles || !html_structure) {
        return res.status(400).json({ error: 'Missing field: occasion_id, name, css_styles, or html_structure' });
    }

    try {
        const db = getDB();
        await db.run(
            `INSERT INTO templates (occasion_id, name, image_url, css_styles, html_structure) 
             VALUES (?, ?, ?, ?, ?)`,
            [occasion_id, name, image_url, css_styles, html_structure]
        );
        res.status(201).json({ message: 'Template added successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
