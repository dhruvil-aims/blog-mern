const express = require('express');
const auth = require('../middleware/auth');
const Post = require('../models/Post.js');

const router = express.Router();

router.post('/', auth, async (req, res) => {
	const post = new Post({ ...req.body, author: req.user.id });
	await post.save();
	res.status(201).json(post);
});

router.get('/', auth, async (req, res) => {
	const posts = await Post.find().populate('author', 'name');
	res.json(posts);
});

router.put('/:id', auth, async (req, res) => {
	const post = await Post.findOneAndUpdate(
		{_id: req.params.id, author: req.user.id },
		req.body,
		{new: true} 
	);
	post ? res.json(post) : res.status(400).json({ error: "Not found or not authorized."});
});

router.delete('/:id', auth, async (req, res) => {
	const post = await Post.findOneAndDelete({_id: req.params.id, author: req.user.id});
	post ? res.json({ message: "Deleted successfully."}) : res.status(401).json({ error: "Not found or not authorized."});
});

module.exports = router;