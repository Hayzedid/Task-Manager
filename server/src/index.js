import dotenv from 'dotenv';
import { connectDatabase } from './config/db.js';
import { createApp } from './app.js';

dotenv.config();

const startServer = async () => {
  try {
    await connectDatabase();

    const app = createApp();
    const port = process.env.PORT || 5000;

    app.listen(port, () => {
      console.log(`Server listening on port ${port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();