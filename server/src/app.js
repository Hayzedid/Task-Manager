import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import taskRoutes from './routes/tasks.js';
import requestResponseLogger from './middleware/logger.js';
import errorLogger from './middleware/errorLogger.js';

export const createApp = () => {
  const app = express();

  app.use(
    cors({
      origin: process.env.CLIENT_URL || '*',
      credentials: false
    })
  );
  app.use(express.json());

  // Detailed request/response logger (masks Authorization header)
  app.use(requestResponseLogger);

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.use('/api/auth', authRoutes);
  app.use('/api/tasks', taskRoutes);

  app.use((_req, res) => {
    res.status(404).json({ message: 'Route not found' });
  });

  // error handler (logs error and sends sanitized response)
  app.use(errorLogger);

  return app;
};