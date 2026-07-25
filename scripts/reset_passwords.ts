import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const defaultPassword = await bcrypt.hash('password123', 10);

  const targetEmails = ['admin@learnit.com', 'Vijay@gmail.com', 'ai-builder@learnit.com'];

  for (const email of targetEmails) {
    // Try updating user
    await prisma.user.updateMany({
      where: { email },
      data: { passwordHash: defaultPassword }
    });

    // Try updating instructor
    await prisma.instructor.updateMany({
      where: { email },
      data: { passwordHash: defaultPassword }
    });
    
    // Try updating superadmin
    await prisma.superAdmin.updateMany({
      where: { email },
      data: { passwordHash: defaultPassword }
    });
  }

  console.log('Successfully reset passwords for:', targetEmails);
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
