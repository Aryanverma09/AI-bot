import express from 'express';
import dotenv from 'dotenv';
import aiRoutes from './routes/ai.routes.js';
import cors from 'cors';

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// All AI routes
app.use('/api', aiRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});
