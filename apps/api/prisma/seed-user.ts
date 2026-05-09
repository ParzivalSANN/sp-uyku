import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('deneme123', 10);
  const user = await prisma.userAccount.upsert({
    where: { email: 'deneme@spuyku.com' },
    update: {},
    create: {
      email: 'deneme@spuyku.com',
      passwordHash,
      roles: ['parent'],
    },
  });
  console.log('Kullanici olusturuldu:', user.email);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
