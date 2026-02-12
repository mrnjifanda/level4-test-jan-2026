const mongoose = require('mongoose');

const ContactSchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true,min: [3, "Please enter valid name ( > 3)"],
        max: [50, "Please enter valid name ( < 50)"], },
  phone: { type: String, required: true, trim: true, min: [9, "Please enter valid name ( > 3)"],
        },
  email: { type: String, trim: true },
  addedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
}, { timestamps: true });

module.exports = mongoose.model('Contact', ContactSchema);
