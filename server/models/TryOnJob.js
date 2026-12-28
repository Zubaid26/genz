const mongoose = require('mongoose');

const TryOnJobSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'done', 'error'],
    default: 'pending'
  },
  result_image: {
    type: String // base64-encoded JPEG
  },
  message: {
    type: String
  },
  created_at: {
    type: Date,
    default: Date.now,
    expires: 3600 // auto-delete finished/abandoned jobs after 1 hour
  }
});

module.exports = mongoose.model('TryOnJob', TryOnJobSchema);
