const mongoose = require('mongoose');
const {model} = require('mongoose');

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true
  },
  lastName: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['Admin', 'Staff', 'Manager'],
    default: 'user'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const User = model('User', userSchema);
module.exports = User;
