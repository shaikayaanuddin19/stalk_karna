const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  yourName: String,
  yourPhone: String,
  yourWhatsapp: String,
  yourIssue: String,
  targetName: String,
  targetPhone: String,
  targetInsta: String,
  targetFacebook: String,
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('User', userSchema);
