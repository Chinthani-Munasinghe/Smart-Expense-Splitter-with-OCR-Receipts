import express from 'express';
import cors from 'cors';
import apiRouter from './routes/apiRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Mount API modules
  app.use('/api', apiRouter);

  // Global error handler
  app.use(errorHandler);

  return app;
}

export default createApp();
