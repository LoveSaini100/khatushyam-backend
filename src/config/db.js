import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import Admin from '../models/Admin.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;

export const ensureAdminInDB = async () => {
  const envUser = process.env.ADMIN_USER;
  const envPass = process.env.ADMIN_PASS;

  if (!envUser || !envPass) {
    console.warn('⚠️ ADMIN_USER or ADMIN_PASS not set in environment variables.');
    return null;
  }

  try {
    if (envUser !== 'admin') {
      await Admin.deleteOne({ username: 'admin' });
    }

    let admin = await Admin.findOne({ username: envUser });
    if (!admin) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(envPass, salt);
      admin = await Admin.create({ username: envUser, password: hashedPassword });
      console.log(`Admin user created in MongoDB with bcrypt password hash.`);
    } else {
      const isMatch = await admin.matchPassword(envPass);
      if (!isMatch) {
        const salt = await bcrypt.genSalt(10);
        admin.password = await bcrypt.hash(envPass, salt);
        await admin.save();
        console.log(`Admin user password updated and hashed in MongoDB.`);
      }
    }
    return admin;
  } catch (err) {
    console.error('Error syncing Admin in MongoDB:', err.message);
    return null;
  }
};

const connectDB = async () => {
  if (!MONGODB_URI) {
    console.error('❌ MONGODB_URI is missing in .env file!');
    return;
  }
  try {
    const conn = await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    await ensureAdminInDB();
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
  }
};

export default connectDB;
