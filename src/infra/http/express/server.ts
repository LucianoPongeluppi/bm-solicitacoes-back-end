import express, { Express } from 'express';
import { json } from 'body-parser';

import { env } from '@/config/env';

import userRoutes from '@/infra/http/express/routes/userRoutes';
import authRoutes from '@/infra/http/express/routes/authRoutes';



const app: Express = express();

app.use(json());

app.use("/auth", authRoutes);
app.use('/users', userRoutes);

app.get('/health', (req, res) => res.json({ status: 'ok' }));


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
