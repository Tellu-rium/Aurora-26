
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import User from '../models/user.js'; // Adjust path if necessary

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env vars
dotenv.config({ path: path.join(__dirname, '../.env') });

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    const adminEmail = 'administe@aurora.com';
    const adminPassword = 'aurora123admin#.'; // Change this!
    const adminRegNo = '999999999';

    let admin = await User.findOne({ email: adminEmail });

    if (admin) {
      console.log('Admin user already exists');
      admin.isAdmin = true; // Ensure they are admin
      admin.password = adminPassword; // Reset password to known value
      await admin.save();
      console.log('Admin permissions and password updated');
    } else {
      admin = await User.create({
        email: adminEmail,
        password: adminPassword,
        fullname: 'System Admin',
        regNo: adminRegNo,
        year: 4,
        branch: 'CSE',
        phone: 1234567890,
        isAdmin: true
      });
      console.log('Admin user created successfully');
    }

    console.log(`
      Admin Credentials:
      Email: ${adminEmail}
      Password: ${adminPassword}
    `);

    process.exit(0);
  } catch (error) {
    console.error('Error creating admin:', error);
    process.exit(1);
  }
};

createAdmin();
