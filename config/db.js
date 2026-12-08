const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const path = require('path');

let dbInstance = null;

const connectDB = async () => {
    try {
        dbInstance = await open({
            filename: process.env.DB_PATH || path.join(__dirname, '..', 'database.sqlite'),
            driver: sqlite3.Database
        });

        await dbInstance.exec(`
            CREATE TABLE IF NOT EXISTS items (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                description TEXT NOT NULL,
                category TEXT DEFAULT 'Task',
                createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);

        console.log('SQLite Database Connected & Table Ready');
        return dbInstance;
    } catch (error) {
        console.error(`Database Connection Error: ${error.message}`);
        process.exit(1);
    }
};

module.exports = { connectDB, getDB: () => dbInstance };
