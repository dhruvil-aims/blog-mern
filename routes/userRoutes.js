const express = require('express');
const auth = require('../middleware/auth');
const User = require('../models/User.js');

const router = express.Router();

router.get('/', auth, async (req, res) => {
	const users = await User.find();
	res.json(users);
});

router.put('/:id', auth, async (req, res) => {
	const user = await User.findOneAndUpdate(
		{ _id: req.params.id },
		{ $set: req.body},
		{ new: true, runValidators: true }
	);
	user ? res.json(user) : res.status(401).json({ error: "User not found."});
});

router.delete('/:id', auth, async (req, res) => {
	const user = await User.findOneAndDelete({ _id: req.params.id });
	user ? res.json({ message: "User deleted successfully."}) : res.status(401).json({ error: "User not found."});
});

module.exports = router;