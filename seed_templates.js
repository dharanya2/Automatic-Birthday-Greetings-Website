const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const path = require('path');

async function seedTemplates() {
    const db = await open({
        filename: path.join(__dirname, 'database/database.sqlite'),
        driver: sqlite3.Database
    });

    console.log('Seeding templates...');

    const templates = [
        // Birthday (Occasion ID 1 - assuming)
        {
            occasion_id: 1,
            name: 'Neon Party',
            image_url: '/images/templates/bday3.jpg',
            css_styles: 'background: #000; color: #fff; border: 4px solid #0f0; box-shadow: 0 0 20px #0f0;',
            html_structure: '<div class="card-content" style="text-align: center; font-family: sans-serif;"><h1>🎉 LET\'S PARTY! 🎉</h1><h2 style="color: #0f0; text-transform: uppercase;">Happy Birthday {{receiver_name}}</h2><p>{{message}}</p><p style="margin-top: 20px; color: #aaa;">- {{sender_name}}</p></div>'
        },
        // Valentine's (Occasion ID 2)
        {
            occasion_id: 2,
            name: 'Classic Romance',
            image_url: '/images/templates/val1.jpg',
            css_styles: 'background: #5e0e0e; color: #ffcccc; border: 2px solid #ff4d4d;',
            html_structure: '<div class="card-content" style="text-align: center; font-family: serif;"><h1>Happy Valentine\'s Day</h1><p style="font-size: 1.5rem;">To my love, {{receiver_name}}</p><p style="font-style: italic;">"{{message}}"</p><p>Forever yours, {{sender_name}}</p></div>'
        },
        // Wedding (Occasion ID 3)
        {
            occasion_id: 3,
            name: 'Elegant Floral',
            image_url: '/images/templates/wed1.jpg',
            css_styles: 'background: #fff0f5; color: #555; border: 10px double #d8bfd8;',
            html_structure: '<div class="card-content" style="text-align: center;"><h1>Congratulations!</h1><p>Dear {{receiver_name}},</p><p>{{message}}</p><p>Best Wishes, {{sender_name}}</p></div>'
        },
        // Mother's Day (Occasion ID 6)
        {
            occasion_id: 6,
            name: 'Best Mom',
            image_url: '/images/templates/mom1.jpg',
            css_styles: 'background: #e6e6fa; color: #4b0082;',
            html_structure: '<div class="card-content" style="text-align: center;"><h1>Happy Mother\'s Day</h1><p>To the best mom in the world, {{receiver_name}}</p><p>{{message}}</p><p>Love, {{sender_name}}</p></div>'
        }
    ];

    for (const t of templates) {
        try {
            await db.run(
                `INSERT INTO templates (occasion_id, name, image_url, css_styles, html_structure) 
                 VALUES (?, ?, ?, ?, ?)`,
                [t.occasion_id, t.name, t.image_url, t.css_styles, t.html_structure]
            );
            console.log(`Added template: ${t.name}`);
        } catch (err) {
            console.error(`Error adding ${t.name}:`, err.message);
        }
    }

    console.log('Seeding complete.');
}

seedTemplates().catch(console.error);
