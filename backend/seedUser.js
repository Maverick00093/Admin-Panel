const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const createInitialUser = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/school_admin');
    console.log('Connected to MongoDB');
    
    // Check if admin user already exists
    const existingUser = await User.findOne({ email: 'admin@school.com' });
    
    if (existingUser) {
      console.log('Admin user already exists!');
      console.log('Email: admin@school.com');
      console.log('Password: password123');
      process.exit(0);
    }
    
    // Create new admin user
    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@school.com',
      password: 'password123', // This will be hashed by the pre-save middleware
      role: 'Super Admin'
    });
    
    await adminUser.save();
    console.log('✅ Admin user created successfully!');
    console.log('📧 Email: admin@school.com');
    console.log('🔑 Password: password123');
    console.log('👤 Role: Super Admin');
    
  } catch (error) {
    console.error('❌ Error creating admin user:', error);
  } finally {
    mongoose.connection.close();
    process.exit(0);
  }
};

createInitialUser();
