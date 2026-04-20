import { PrismaClient, Role } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const office = await prisma.office.upsert({
    where: { id: 'seed-office' },
    update: {},
    create: {
      id: 'seed-office',
      name: 'JurisFlow Demo Office',
    },
  });

  await prisma.user.upsert({
    where: { email: 'owner@jurisflow.local' },
    update: {},
    create: {
      officeId: office.id,
      name: 'Owner Demo',
      email: 'owner@jurisflow.local',
      role: Role.OWNER,
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
