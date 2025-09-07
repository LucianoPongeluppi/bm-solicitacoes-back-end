
import { prisma } from '@/config/prisma';

import { startServer } from '@/infra/http/express/server';

async function bootstrap() {
  try {
    await prisma.$connect();
    console.log('✅ Database connected');

    await startServer();
  } catch (error) {
    console.error('❌ Error starting the app', error);
    process.exit(1);
  }
}

bootstrap();
