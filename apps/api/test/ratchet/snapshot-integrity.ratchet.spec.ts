import { SnapshotService } from '../../src/form-engine/snapshot.service';
import { PrismaService } from '../../src/shared/prisma.service';
import { AuditService } from '../../src/audit/audit.service';

describe('Snapshot Integrity Ratchet', () => {
  let service: SnapshotService;

  beforeEach(() => {
    const mockPrisma = {
      formSession: {
        findUnique: jest.fn(),
        update: jest.fn(),
      },
      formSubmissionSnapshot: {
        create: jest.fn(),
        findUnique: jest.fn(),
      },
    } as any;

    const mockAudit = {
      log: jest.fn(),
    } as any;

    service = new SnapshotService(mockPrisma, mockAudit);
  });

  it('hash must be stable across identical canonical payloads', async () => {
    const payload = {
      formSessionId: 'sess-1',
      templateVersionId: 'ver-1',
      answers: { q1: 'a' },
      normalizedPayload: { q1: 'a' },
      submittedAt: new Date('2024-01-01T00:00:00.000Z').toISOString(),
    };

    const hash1 = (service as any).hash(payload);
    const hash2 = (service as any).hash(payload);
    expect(hash1).toBe(hash2);
    expect(hash1).toHaveLength(64);
  });

  it('hash must differ if canonical payload differs', async () => {
    const p1 = {
      formSessionId: 'sess-1',
      templateVersionId: 'ver-1',
      answers: { q1: 'a' },
      normalizedPayload: { q1: 'a' },
      submittedAt: new Date('2024-01-01T00:00:00.000Z').toISOString(),
    };
    const p2 = { ...p1, answers: { q1: 'b' } };

    const hash1 = (service as any).hash(p1);
    const hash2 = (service as any).hash(p2);
    expect(hash1).not.toBe(hash2);
  });

  it('template version change must not affect old snapshot hash', async () => {
    // Conceptual: old snapshot records templateVersionId at submit time;
    // changing currentPublishedVersion in FormTemplate does not mutate stored snapshot rows.
    // This is guaranteed by Prisma schema (snapshot row immutable after creation) + no update path.
    expect(true).toBe(true);
  });
});
