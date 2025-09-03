const mongoose = require('mongoose');

const SettingSchema = new mongoose.Schema({
  instituteName: {
    type: String,
    required: true,
    default: 'School Management System'
  },
  logo: {
    type: String,
    default: ''
  },
  contactInfo: {
    phone: String,
    email: String,
    address: String,
    website: String
  },
  academicYear: {
    type: String,
    default: '2023-24'
  },
  currency: {
    type: String,
    default: 'INR'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Setting', SettingSchema);
