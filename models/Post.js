const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
	title: {
		type: String,
		required: true,
		validate: {
		    validator: function(v) { return v && v.trim().length > 0; },
		    message: 'Title cannot be empty'
		 }
	},
	content: {
		type: String,
		required: true,
		validate: {
		    validator: function(v) { return v && v.trim().length > 0; },
		    message: 'Content cannot be empty'
		 }
	},
	author: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true}
}, {timestamps: true});

module.exports = mongoose.model('Post', postSchema);