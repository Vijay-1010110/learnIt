import { PrismaClient } from '@prisma/client';
import fs from 'fs';

const prisma = new PrismaClient();

async function main() {
  const users = await prisma.user.findMany({
    select: { id: true, name: true, email: true }
  });
  
  const instructors = await prisma.instructor.findMany({
    select: { id: true, name: true, email: true }
  });
  
  const superAdmins = await prisma.superAdmin.findMany({
    select: { id: true, name: true, email: true }
  });

  const allUsers = {
    users: users.map(u => ({ ...u, role: 'USER' })),
    admins: instructors.map(u => ({ ...u, role: 'ADMIN' })),
    superAdmins: superAdmins.map(u => ({ ...u, role: 'SUPER_ADMIN' }))
  };

  fs.writeFileSync('users_backup.json', JSON.stringify(allUsers, null, 2));
  console.log('Successfully backed up users to users_backup.json');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
