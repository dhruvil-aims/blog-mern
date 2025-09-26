const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
	name: {
		type: String,
		required: true,
		validate: {
		    validator: function(v) { return v && v.trim().length > 0; },
		    message: 'Name cannot be empty'
		 }
	},
	email: {
		type:String,
		required: true,
		unique: true,
		validate: {
		    validator: function(v) { return v && v.trim().length > 0; },
		    message: 'Email cannot be empty'
		 }
	},
	password: {
		type:String,
		required: true,
		minlength: [6, "Password must be 6 characters."],
		validate: {
		    validator: function(v) { return v && v.trim().length > 0; },
		    message: 'Password cannot be empty'
		 }
	}
}, {timestamps: true});

module.exports = mongoose.model("User", userSchema);