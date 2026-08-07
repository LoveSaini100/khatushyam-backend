import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import connectDB from './config/db.js';
import darshanRoutes from './routes/darshan.js';
import eventRoutes from './routes/events.js';
import donationRoutes from './routes/donations.js';
import blogRoutes from './routes/blogs.js';
import adminRoutes from './routes/admin.js';
import uploadRoutes from './routes/upload.js';
import committeeRoutes from './routes/committee.js';
import galleryRoutes from './routes/gallery.js';
import sitemapRoutes from './routes/sitemap.js';

import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = [
  'https://khatushyamdhamchhutmalpur.com',
  'https://www.khatushyamdhamchhutmalpur.com',
  'http://khatushyamdhamchhutmalpur.com',
  'http://www.khatushyamdhamchhutmalpur.com',
  'http://localhost:5173',
  'http://localhost:3000',
  'http://127.0.0.1:5173',
  process.env.CLIENT_URL
].filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) !== -1 || process.env.NODE_ENV !== 'production') {
      return callback(null, true);
    }
    return callback(null, true);
  },
  credentials: true,
}));

// Security Hardening
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 1000,
  message: 'Too many requests from this IP, please try again after 15 minutes',
});
app.use('/api', limiter);

app.use(express.json({ limit: '10kb' }));

// Connect to Database
connectDB();

app.use('/api/admin', adminRoutes);
app.use('/api/darshan', darshanRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/donations', donationRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/committee', committeeRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/', sitemapRoutes);

// Serve static files from the uploads directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Khatu Shyam Temple API Server is running', health: '/api/health' });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', domain: 'khatushyamdhamchhutmalpur.com', message: 'Khatu Shyam Temple API is running' });
});

// Serve frontend production build static files & handle SPA client-side routing
const frontendDistPath = path.join(__dirname, '../../frontend/dist');
if (fs.existsSync(frontendDistPath)) {
  app.use(express.static(frontendDistPath));
  app.get('{*splat}', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) {
      return next();
    }
    res.sendFile(path.join(frontendDistPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
