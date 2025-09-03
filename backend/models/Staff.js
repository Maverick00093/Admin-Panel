const mongoose = require('mongoose');

const StaffSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  role: {
    type: String,
    required: true,
    enum: ['Teacher', 'Admin Staff', 'Support Staff', 'Management']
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
  employeeId: {
    type: String,
    unique: true
  },
  department: String,
  salary: Number,
  joiningDate: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

StaffSchema.pre('save', function(next) {
  if (!this.employeeId) {
    this.employeeId = `EMP${Date.now()}`;
  }
  next();
});

module.exports = mongoose.model('Staff', StaffSchema);
