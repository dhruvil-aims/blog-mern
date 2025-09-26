const express = require('express');
const Comment = require('../models/Comment.js');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/:postId', auth, async (req, res) => {
	const comment = new Comment({ text: req.body.text, post: req.params.postId, author: req.user.id });
	await comment.save();
	res.json(comment);
});

router.get('/:postId', auth, async (req, res) => {
	const comments = await Comment.find({ post: req.params.postId }).populate('author', 'name');
	res.json(comments);
});

module.exports = router;