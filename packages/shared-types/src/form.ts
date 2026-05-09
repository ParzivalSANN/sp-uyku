import { z } from 'zod';

export const QuestionTypeEnum = z.enum([
  'single_choice',
  'multi_choice',
  'scale',
  'text',
  'number',
]);

export const MasterQuestionBankSchema = z.object({
  id: z.string().cuid(),
  questionText: z.string().min(1, 'Soru metni zorunludur.'),
  type: QuestionTypeEnum,
  options: z
    .array(
      z.object({
        code: z.string(),
        label: z.string(),
      })
    )
    .optional(),
  validationRules: z.record(z.any()).optional(),
  ageRelevance: z.array(z.string()).optional(),
  category: z.string().optional(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});

export const FormTemplateTypeEnum = z.enum([
  'main_form',
  'mini_survey',
  'supplementary',
]);

export const FormVersionSchema = z.object({
  id: z.string().cuid(),
  templateId: z.string().cuid(),
  semver: z.string().regex(/^\d+\.\d+\.\d+$/, 'Semver formatı olmalıdır.'),
  ageVariants: z.array(z.string()),
  questionsRef: z.array(z.string().cuid()),
  publishedAt: z.coerce.date().optional(),
  isLocked: z.boolean().default(false),
});

export const FormTemplateSchema = z.object({
  id: z.string().cuid(),
  type: FormTemplateTypeEnum,
  currentPublishedVersion: z.string().cuid().optional().nullable(),
});

export const AgeVariantEnum = z.enum([
  '0-3m',
  '4-6m',
  '7-12m',
  '1-3y',
  '3-6y',
  '6+y',
]);

export const FormSessionStateEnum = z.enum([
  'draft',
  'preview',
  'submitted',
  'snapshot_locked',
]);

export const FormSessionSchema = z.object({
  id: z.string().cuid(),
  serviceRecordId: z.string().cuid(),
  templateVersionId: z.string().cuid(),
  ageVariant: AgeVariantEnum,
  state: FormSessionStateEnum,
  draftPayload: z.record(z.any()).nullable(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});

export const FormSubmissionSnapshotSchema = z.object({
  id: z.string().cuid(),
  formSessionId: z.string().cuid(),
  templateVersionId: z.string().cuid(),
  answers: z.record(z.any()),
  normalizedPayload: z.record(z.any()),
  submittedAt: z.coerce.date(),
  hash: z.string(),
});

export const ChildProfileSchema = z.object({
  id: z.string().cuid(),
  parentId: z.string().cuid(),
  birthDate: z.coerce.date(),
  notes: z.string().optional().nullable(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});

export type QuestionType = z.infer<typeof QuestionTypeEnum>;
export type MasterQuestionBank = z.infer<typeof MasterQuestionBankSchema>;
export type FormTemplateType = z.infer<typeof FormTemplateTypeEnum>;
export type FormVersion = z.infer<typeof FormVersionSchema>;
export type FormTemplate = z.infer<typeof FormTemplateSchema>;
export type AgeVariant = z.infer<typeof AgeVariantEnum>;
export type FormSessionState = z.infer<typeof FormSessionStateEnum>;
export type FormSession = z.infer<typeof FormSessionSchema>;
export type FormSubmissionSnapshot = z.infer<typeof FormSubmissionSnapshotSchema>;
export type ChildProfile = z.infer<typeof ChildProfileSchema>;
