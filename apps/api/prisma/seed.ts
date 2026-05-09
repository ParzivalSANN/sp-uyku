import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const admin = await prisma.userAccount.upsert({
    where: { email: 'admin@spuyku.dev' },
    update: {},
    create: {
      email: 'admin@spuyku.dev',
      passwordHash: '$2b$12$devhash.notsecure.onlyforseed',
      roles: ['admin'],
      consentRecords: { kvkk: true, date: new Date().toISOString() },
    },
  });

  const template = await prisma.formTemplate.create({
    data: { type: 'main_form' },
  });

  const questions = await prisma.masterQuestionBank.createMany({
    data: [
      {
        questionText: 'Çocuğunuz günde kaç saat uyuyor?',
        type: 'number',
        ageRelevance: ['0-3m', '4-6m', '7-12m', '1-3y', '3-6y', '6+y'],
        category: 'sleep_duration',
      },
      {
        questionText: 'Uyku ortamı nasıl?',
        type: 'single_choice',
        options: [
          { code: 'dark_quiet', label: 'Karanlık ve sessiz' },
          { code: 'light_noise', label: 'Aydınlık / gürültülü' },
          { code: 'mixed', label: 'Karışık' },
        ],
        ageRelevance: ['0-3m', '4-6m', '7-12m', '1-3y', '3-6y', '6+y'],
        category: 'sleep_environment',
      },
      {
        questionText: 'Gece uyanma sıklığı?',
        type: 'scale',
        validationRules: { min: 0, max: 10 },
        ageRelevance: ['0-3m', '4-6m', '7-12m', '1-3y', '3-6y', '6+y'],
        category: 'night_waking',
      },
    ],
  });

  console.log({ admin, template, questions });
}

main()
  .then(async () => await prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
