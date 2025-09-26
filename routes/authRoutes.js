const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const User = require('../models/User.js');

const router = express.Router();

router.post('/signup', async (req, res) => {
	const {name, email, password} = req.body;
	let user = await User.findOne({ email });
	if(user) return res.status(401).json({ error: "User already exists."});
	if (!password || password.trim() === "") {
	  return res.status(400).json({ error: "Password cannot be empty" });
	}

	var hashedPassword = await bcrypt.hash(password, 10);
	user = new User({name, email, password: hashedPassword});
	await user.save();
	return res.status(201).json({ message: "User registered successfully."});
});

router.post('/login', async (req, res) => {
	const {email, password} = req.body;
	let user = await User.findOne({ email });
	if(!user) return res.status().json({ error: "Invalid credentials."});

	const isMatch = await bcrypt.compare(password, user.password);
	if(!isMatch) return res.status(401).json({ error: "Invalid credentials."});

	const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, { expiresIn: "1h" });
	res.json({ message: "Login successfully", token});
});

module.exports = router;