// server/server.js
import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';

import jobRoutes from './routes/jobRoutes.js';
import connectDB from './config/db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/jobs', jobRoutes);

// Connect to DB and Start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(` Server running on localhost:${PORT}`);
  });
});
