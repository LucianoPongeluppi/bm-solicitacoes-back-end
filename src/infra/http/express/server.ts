import express, { Express } from 'express';
import { json } from 'body-parser';

import { env } from '@/config/env';

import authRoutes from '@/infra/http/express/routes/authRoutes';
import userRoutes from '@/infra/http/express/routes/userRoutes';
import citizenRoutes from '@/infra/http/express/routes/citizenRoutes';
import { errorHandler } from './middlewares/errorHandler';



const app: Express = express();

app.use(json());

app.use("/auth", authRoutes);
app.use('/users', userRoutes);
app.use("/citizens", citizenRoutes);

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.use(errorHandler);

export const startServer = async () => {
  return new Promise<void>((resolve) => {
    app.listen(env.PORT, () => {
      console.log(`🚀 Server running on port ${env.PORT}`);
      console.log(`http://localhost:${env.PORT}`)
      resolve();
    });
  });
}

export default app;
