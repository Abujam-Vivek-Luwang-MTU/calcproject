const mongoose = require('mongoose');

const foundItemSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  category: {
    type: String,
    enum: [
      'Student ID',
      'Library Book',
      'Calculator',
      'Lab Equipment',
      'Electronics',
      'Documents',
      'Others'
    ],
    required: true
  },

  description: String,

  keywords: [String],

  dateFound: Date,

  location: String,

  image: String,

  matchedWith: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'LostItem',
    default: null
  },

  matchScore: {
    type: Number,
    default: 0
  },

  matchConfidence: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Low'
  },

  priority: {
    type: String,
    enum: ['low', 'normal', 'high', 'urgent'],
    default: 'normal'
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('FoundItem', foundItemSchema);