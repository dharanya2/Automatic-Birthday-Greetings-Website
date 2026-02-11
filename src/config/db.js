const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');
const path = require('path');

let db;

async function initializeDB() {
    db = await open({
        filename: path.join(__dirname, '../../database/database.sqlite'),
        driver: sqlite3.Database
    });

    await db.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE,
            email TEXT UNIQUE,
            password_hash TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS occasions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT UNIQUE,
            slug TEXT UNIQUE,
            image_url TEXT
        );

        CREATE TABLE IF NOT EXISTS templates (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            occasion_id INTEGER,
            name TEXT,
            image_url TEXT,
            css_styles TEXT,
            html_structure TEXT,
            FOREIGN KEY (occasion_id) REFERENCES occasions(id)
        );

        CREATE TABLE IF NOT EXISTS generated_cards (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            template_id INTEGER,
            sender_name TEXT,
            receiver_name TEXT,
            message TEXT,
            date DATE,
            preview_url TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id),
            FOREIGN KEY (template_id) REFERENCES templates(id)
        );
    `);

    // Seed Occasions
    const occasions = [
        { name: 'Birthday', slug: 'birthday', image: '/images/occasions/birthday.jpg' },
        { name: 'Valentine\'s Day', slug: 'valentine', image: '/images/occasions/valentine.jpg' },
        { name: 'Wedding Day', slug: 'wedding', image: '/images/occasions/wedding.jpg' },
        { name: 'School Farewell', slug: 'school-farewell', image: '/images/occasions/farewell.jpg' },
        { name: 'College Farewell', slug: 'college-farewell', image: '/images/occasions/farewell.jpg' },
        { name: 'Mother\'s Day', slug: 'mothers-day', image: '/images/occasions/mothers-day.jpg' },
        { name: 'Father\'s Day', slug: 'fathers-day', image: '/images/occasions/fathers-day.jpg' }
    ];

    for (const occasion of occasions) {
        await db.run('INSERT OR IGNORE INTO occasions (name, slug, image_url) VALUES (?, ?, ?)', [occasion.name, occasion.slug, occasion.image]);
    }

    // Seed Templates (Sample)
    const birthdayOccasion = await db.get('SELECT id FROM occasions WHERE slug = ?', 'birthday');
    if (birthdayOccasion) {
        // Check if templates exist for birthday to avoid duplicates on restart
        const existing = await db.get('SELECT count(*) as count FROM templates WHERE occasion_id = ?', birthdayOccasion.id);
        if (existing.count === 0) {
            await db.run(`INSERT INTO templates (occasion_id, name, image_url, css_styles, html_structure) VALUES 
                (?, 'Colorful Balloons', '/images/templates/bday1.jpg', 'background: linear-gradient(to right, #ff9966, #ff5e62); color: white;', '<div class="card-content"><h1>Happy Birthday!</h1><p>Dear {{receiver_name}},</p><p>{{message}}</p><p>From, {{sender_name}}</p></div>'),
                (?, 'Elegant Cake', '/images/templates/bday2.jpg', 'background: #fdfbf7; color: #333; border: 5px solid gold;', '<div class="card-content" style="text-align: center;"><h1>Make a Wish!</h1><p>Happy Birthday {{receiver_name}}!</p><p>{{message}}</p><p>Best, {{sender_name}}</p></div>')
            `, [birthdayOccasion.id, birthdayOccasion.id]);
        }
    }

    console.log('Database initialized successfully');
    return db;
}

function getDB() {
    if (!db) {
        throw new Error('Database not initialized. Call initializeDB first.');
    }
    return db;
}

module.exports = { initializeDB, getDB };
