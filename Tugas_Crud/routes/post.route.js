const express = require('express');
const route = express.Router();
const { Post, User } = require('../models');

route.get('/', async (req, res) => {
    try {
        const Posts = await Post.findAll({
            include: [{ model: User, as: 'user' }]
        });
        res.json(Posts);
    } catch (error) {
        res.status(500).json({ error: 'Gagal mendapatkan data' });
    }
});

route.get('/:id', async (req, res) => {
    try {
        const post = await Post.findByPk(req.params.id, {
            include: [{ model: User, as: 'user' }]
        });

        if (post) {
            res.json(post);
        } else {
            res.status(404).json({ message: 'Data not found' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Gagal mendapatkan data' });
    }
});


route.post('/', async (req, res) => {
    try {
        const newPost= await Post.create(req.body);
        res.status(201).json(newPost);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

route.put('/:id', async (req, res) => {
    try {
        const [updated] = await Post.update(req.body, {
            where: { id: req.params.id }
        });
        if (updated) {
            const post = await Post.findByPk(req.params.id);
            res.json(post);
        } else {
            res.status(404).json({ message: 'Data not found' });
        }
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

route.delete('/:id', async (req, res) => {
    try {
        const deleted = await Post.destroy({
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
