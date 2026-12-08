const { getDB } = require('../config/db');

class Item {
    static async findAll() {
        return await getDB().all('SELECT * FROM items ORDER BY createdAt DESC');
    }

    static async create({ title, description, category }) {
        const db = getDB();
        const safeCategory = ['Task', 'Note', 'Project'].includes(category) ? category : 'Task';
        const result = await db.run(
            'INSERT INTO items (title, description, category) VALUES (?, ?, ?)',
            [title.trim(), description.trim(), safeCategory]
        );
        return await db.get('SELECT * FROM items WHERE id = ?', [result.lastID]);
    }

    static async deleteById(id) {
        const result = await getDB().run('DELETE FROM items WHERE id = ?', [id]);
        return result.changes > 0;
    }
}

module.exports = Item;
