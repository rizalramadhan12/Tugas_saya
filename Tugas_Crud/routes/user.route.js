const express = require('express');
const route = express.Router();
const { User, Post } = require('../models');

route.get('/', async (req, res) => {
    try {
        const users = await User.findAll({
            include: [{ model: Post, as: 'posts'}]
        });
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: 'Gagal mendapatkan data' });
    }
});

route.get('/:id', async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id, {
            include: [{ model: Post, as: 'posts' }]
        });
        if (user) {
            res.json(user);
        } else {
            res.status(404).json({ message: 'Data not found' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Gagal mendapatkan data' });
    }
});

route.post('/', async (req, res) => {
    try {
        const newUser = await User.create(req.body);
        res.status(201).json(newUser);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

route.put('/:id', async (req, res) => {
    try {
        const [updated] = await User.update(req.body, {
            where: { id: req.params.id }
        });
        if (updated) {
            const user = await User.findByPk(req.params.id);
            res.json(user);
        } else {
            res.status(404).json({ message: 'Data not found' });
        }
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

route.delete('/:id', async (req, res) => {
    try {
        const deleted = await User.destroy({
            where: { id: req.params.id }
        });
        if (deleted) {
            res.status(204).send();
        } else {
            res.status(404).json({ message: 'Data not found' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Gagal menghapus data' });
    }
});

module.exports = route;
