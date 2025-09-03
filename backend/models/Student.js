const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  class: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  contact: {
    type: String,
    required: true
  },
  rollNumber: {
    type: String,
    unique: true
  },
  address: String,
  dateOfBirth: Date,
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other']
  }
}, {
  timestamps: true
});

StudentSchema.pre('save', function(next) {
  if (!this.rollNumber) {
    this.rollNumber = `STD${Date.now()}`;
  }
  next();
});

module.exports = mongoose.model('Student', StudentSchema);
