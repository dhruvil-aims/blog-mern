const mongoose = require('mongoose');


const commentSchema = new mongoose.Schema({
  text: {
  	type: String,
  	required: true,
  	validate: {
	    validator: function(v) { return v && v.trim().length > 0; },
	    message: 'Text cannot be empty'
	 }
  },
  post: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Post', 
    required: true 
  },
  author: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  }
}, { timestamps: true });

module.exports = mongoose.model('Comment', commentSchema);