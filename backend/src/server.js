import app from './app.js';
import env from './config/env.js';
import { connectDatabase } from './config/db.js';
import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const startServer = async () => {
  try {
    if (env.mongoUri) {
      await connectDatabase();
    } else {
      console.warn('MONGODB_URI is not set. Starting server without database connection.');
    }

    app.listen(env.port, () => {
      console.log(`Server running in ${env.nodeEnv} mode on http://localhost:${env.port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();
