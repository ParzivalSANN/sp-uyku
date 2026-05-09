import { Test, TestingModule } from '@nestjs/testing';
import { FormEngineService } from '../../src/form-engine/form-engine.service';
import { PrismaService } from '../../src/shared/prisma.service';

const mockPrisma = {
  masterQuestionBank: {
    findMany: jest.fn(),
    create: jest.fn(),
  },
  formTemplate: {
    findMany: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
  },
  formVersion: {
    create: jest.fn(),
  },
  formSession: {
    findUnique: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
  },
} as any;

describe('FormEngineService', () => {
  let service: FormEngineService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FormEngineService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<FormEngineService>(FormEngineService);
    jest.clearAllMocks();
  });

  it('should derive age variant correctly', async () => {
    const d = new Date();
    const twoMonths = new Date(d.getFullYear(), d.getMonth() - 2, d.getDate());
    expect(await service.deriveAgeVariant(twoMonths)).toBe('0-3m');

    const fiveMonths = new Date(d.getFullYear(), d.getMonth() - 5, d.getDate());
    expect(await service.deriveAgeVariant(fiveMonths)).toBe('4-6m');

    const tenMonths = new Date(d.getFullYear(), d.getMonth() - 10, d.getDate());
    expect(await service.deriveAgeVariant(tenMonths)).toBe('7-12m');

    const twoYears = new Date(d.getFullYear() - 2, d.getMonth(), d.getDate());
    expect(await service.deriveAgeVariant(twoYears)).toBe('1-3y');

    const fourYears = new Date(d.getFullYear() - 4, d.getMonth(), d.getDate());
    expect(await service.deriveAgeVariant(fourYears)).toBe('3-6y');

    const sevenYears = new Date(d.getFullYear() - 7, d.getMonth(), d.getDate());
    expect(await service.deriveAgeVariant(sevenYears)).toBe('6+y');
  });
});
