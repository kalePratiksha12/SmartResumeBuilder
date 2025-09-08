const mongoose = require('mongoose');
const ResumeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: String,
  email: String,
  phone: String,
  education: String,
  experience: String,
  skills: String,
  template: { type: String, default: 'template1' },
  aiSuggestions: Object,
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Resume', ResumeSchema);
