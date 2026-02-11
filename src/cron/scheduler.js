const cron = require('node-cron');
const { getDB } = require('../config/db');

function startScheduler() {
    // Schedule task to run at midnight every day
    cron.schedule('0 0 * * *', async () => {
        console.log('Running birthday check...');
        const today = new Date();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        const dateString = `${month}-${day}`;

        try {
            const db = getDB();
            // SQLite strftime('%m-%d', date_of_birth) extracts month and day
            const birthdays = await db.all("SELECT * FROM birthdays WHERE strftime('%m-%d', date_of_birth) = ?", [dateString]);

            if (birthdays.length > 0) {
                console.log(`Found ${birthdays.length} birthday(s) today!`);
                birthdays.forEach(birthday => {
                    console.log(`---------------------------------------------------`);
                    console.log(`🎉 Happy Birthday, ${birthday.name}! 🎉`);
                    console.log(`Relationship: ${birthday.relationship}`);
                    console.log(`Message: ${birthday.message_template}`);
                    console.log(`---------------------------------------------------`);
                });
            } else {
                console.log('No birthdays found for today.');
            }
        } catch (error) {
            console.error('Error running birthday check:', error);
        }
    });

    console.log('Birthday scheduler started.');
}

module.exports = { startScheduler };
