"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChildProfileSchema = exports.FormSubmissionSnapshotSchema = exports.FormSessionSchema = exports.FormSessionStateEnum = exports.AgeVariantEnum = exports.FormTemplateSchema = exports.FormVersionSchema = exports.FormTemplateTypeEnum = exports.MasterQuestionBankSchema = exports.QuestionTypeEnum = void 0;
const zod_1 = require("zod");
exports.QuestionTypeEnum = zod_1.z.enum([
    'single_choice',
    'multi_choice',
    'scale',
    'text',
    'number',
]);
exports.MasterQuestionBankSchema = zod_1.z.object({
    id: zod_1.z.string().cuid(),
    questionText: zod_1.z.string().min(1, 'Soru metni zorunludur.'),
    type: exports.QuestionTypeEnum,
    options: zod_1.z
        .array(zod_1.z.object({
        code: zod_1.z.string(),
        label: zod_1.z.string(),
    }))
        .optional(),
    validationRules: zod_1.z.record(zod_1.z.any()).optional(),
    ageRelevance: zod_1.z.array(zod_1.z.string()).optional(),
    category: zod_1.z.string().optional(),
    createdAt: zod_1.z.coerce.date(),
    updatedAt: zod_1.z.coerce.date(),
});
exports.FormTemplateTypeEnum = zod_1.z.enum([
    'main_form',
    'mini_survey',
    'supplementary',
]);
exports.FormVersionSchema = zod_1.z.object({
    id: zod_1.z.string().cuid(),
    templateId: zod_1.z.string().cuid(),
    semver: zod_1.z.string().regex(/^\d+\.\d+\.\d+$/, 'Semver formatı olmalıdır.'),
    ageVariants: zod_1.z.array(zod_1.z.string()),
    questionsRef: zod_1.z.array(zod_1.z.string().cuid()),
    publishedAt: zod_1.z.coerce.date().optional(),
    isLocked: zod_1.z.boolean().default(false),
});
exports.FormTemplateSchema = zod_1.z.object({
    id: zod_1.z.string().cuid(),
    type: exports.FormTemplateTypeEnum,
    currentPublishedVersion: zod_1.z.string().cuid().optional().nullable(),
});
exports.AgeVariantEnum = zod_1.z.enum([
    '0-3m',
    '4-6m',
    '7-12m',
    '1-3y',
    '3-6y',
    '6+y',
]);
exports.FormSessionStateEnum = zod_1.z.enum([
    'draft',
    'preview',
    'submitted',
    'snapshot_locked',
]);
exports.FormSessionSchema = zod_1.z.object({
    id: zod_1.z.string().cuid(),
    serviceRecordId: zod_1.z.string().cuid(),
    templateVersionId: zod_1.z.string().cuid(),
    ageVariant: exports.AgeVariantEnum,
    state: exports.FormSessionStateEnum,
    draftPayload: zod_1.z.record(zod_1.z.any()).nullable(),
    createdAt: zod_1.z.coerce.date(),
    updatedAt: zod_1.z.coerce.date(),
});
exports.FormSubmissionSnapshotSchema = zod_1.z.object({
    id: zod_1.z.string().cuid(),
    formSessionId: zod_1.z.string().cuid(),
    templateVersionId: zod_1.z.string().cuid(),
    answers: zod_1.z.record(zod_1.z.any()),
    normalizedPayload: zod_1.z.record(zod_1.z.any()),
    submittedAt: zod_1.z.coerce.date(),
    hash: zod_1.z.string(),
});
exports.ChildProfileSchema = zod_1.z.object({
    id: zod_1.z.string().cuid(),
    parentId: zod_1.z.string().cuid(),
    birthDate: zod_1.z.coerce.date(),
    notes: zod_1.z.string().optional().nullable(),
    createdAt: zod_1.z.coerce.date(),
    updatedAt: zod_1.z.coerce.date(),
});
//# sourceMappingURL=form.js.map