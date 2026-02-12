const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  firstName: { type: String, required: true, trim: true, min: [3, "Please enter valid name ( > 3)"],
        max: [50, "Please enter valid name ( < 50)"] },
  lastName: { type: String, required: true, trim: true, min: [3, "Please enter valid name ( > 3)"],
        max: [50, "Please enter valid name ( < 50)"] },
  category: { type: String, trim: true },
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
