import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Main Health endpoint
app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'success',
    message: 'Developer Productivity Suite API format server is running.',
    timestamp: new Date().toISOString()
  });
});

// Example route for Prisma connectivity check
app.get('/api/db-test', async (req: Request, res: Response) => {
  try {
    // A simple query to test DB connection without any tables required
    await prisma.$queryRaw`SELECT 1 as result`;
    res.json({ status: 'connected', message: 'Successfully connected to PostgreSQL.' });
  } catch (error: any) {
    res.status(500).json({ status: 'error', message: 'Failed to connect to the database.', error: error.message });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
