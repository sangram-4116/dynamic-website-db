const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

router.get('/', async (req, res) => {
    try {
        res.status(200).json(await Item.findAll());
    } catch (error) {
        res.status(500).json({ error: 'Failed to retrieve items' });
    }
});

router.post('/', async (req, res) => {
    try {
        const { title, description, category } = req.body;
        if (!title || title.trim().length < 3 || !description) {
            return res.status(400).json({ error: 'Title (min 3 chars) and description required' });
        }
        res.status(201).json(await Item.create({ title, description, category }));
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const deleted = await Item.deleteById(req.params.id);
        if (!deleted) return res.status(404).json({ error: 'Item not found' });
        res.status(200).json({ message: 'Item deleted' });
    } catch (error) {
        res.status(400).json({ error: 'Invalid ID' });
    }
});

module.exports = router;
