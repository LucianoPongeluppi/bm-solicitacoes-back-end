import { prisma } from '@/config/prisma';
import bcrypt from 'bcrypt';

async function main() {
  console.log('🌱 Seeding database...');

  const masterRole = await prisma.role.upsert({
    where: { name: 'MASTER' },
    update: {},
    create: {
      name: 'MASTER',
      permissions: ['*'],
    },
  });

  const email = 'master@admin.com';
  const password = 'admin123';
  const hashedPassword = await bcrypt.hash(password, 10);

  await prisma.user.upsert({
    where: { email },
    update: {
      userType: 'MASTER',
    },
    create: {
      email,
      password: hashedPassword,
      userType: 'MASTER',
      roles: {
        create: {
          roleId: masterRole.id,
        },
      },
    },
    include: { roles: { include: { role: true } } },
  });
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
