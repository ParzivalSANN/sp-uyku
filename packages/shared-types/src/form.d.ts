import { z } from 'zod';
export declare const QuestionTypeEnum: z.ZodEnum<["single_choice", "multi_choice", "scale", "text", "number"]>;
export declare const MasterQuestionBankSchema: z.ZodObject<{
    id: z.ZodString;
    questionText: z.ZodString;
    type: z.ZodEnum<["single_choice", "multi_choice", "scale", "text", "number"]>;
    options: z.ZodOptional<z.ZodArray<z.ZodObject<{
        code: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        code: string;
        label: string;
    }, {
        code: string;
        label: string;
    }>, "many">>;
    validationRules: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    ageRelevance: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    category: z.ZodOptional<z.ZodString>;
    createdAt: z.ZodDate;
    updatedAt: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    type: "number" | "single_choice" | "multi_choice" | "scale" | "text";
    id: string;
    questionText: string;
    createdAt: Date;
    updatedAt: Date;
    options?: {
        code: string;
        label: string;
    }[] | undefined;
    validationRules?: Record<string, any> | undefined;
    ageRelevance?: string[] | undefined;
    category?: string | undefined;
}, {
    type: "number" | "single_choice" | "multi_choice" | "scale" | "text";
    id: string;
    questionText: string;
    createdAt: Date;
    updatedAt: Date;
    options?: {
        code: string;
        label: string;
    }[] | undefined;
    validationRules?: Record<string, any> | undefined;
    ageRelevance?: string[] | undefined;
    category?: string | undefined;
}>;
export declare const FormTemplateTypeEnum: z.ZodEnum<["main_form", "mini_survey", "supplementary"]>;
export declare const FormVersionSchema: z.ZodObject<{
    id: z.ZodString;
    templateId: z.ZodString;
    semver: z.ZodString;
    ageVariants: z.ZodArray<z.ZodString, "many">;
    questionsRef: z.ZodArray<z.ZodString, "many">;
    publishedAt: z.ZodOptional<z.ZodDate>;
    isLocked: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    id: string;
    templateId: string;
    semver: string;
    ageVariants: string[];
    questionsRef: string[];
    isLocked: boolean;
    publishedAt?: Date | undefined;
}, {
    id: string;
    templateId: string;
    semver: string;
    ageVariants: string[];
    questionsRef: string[];
    publishedAt?: Date | undefined;
    isLocked?: boolean | undefined;
}>;
export declare const FormTemplateSchema: z.ZodObject<{
    id: z.ZodString;
    type: z.ZodEnum<["main_form", "mini_survey", "supplementary"]>;
    currentPublishedVersion: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    type: "main_form" | "mini_survey" | "supplementary";
    id: string;
    currentPublishedVersion?: string | null | undefined;
}, {
    type: "main_form" | "mini_survey" | "supplementary";
    id: string;
    currentPublishedVersion?: string | null | undefined;
}>;
export declare const AgeVariantEnum: z.ZodEnum<["0-3m", "4-6m", "7-12m", "1-3y", "3-6y", "6+y"]>;
export declare const FormSessionStateEnum: z.ZodEnum<["draft", "preview", "submitted", "snapshot_locked"]>;
export declare const FormSessionSchema: z.ZodObject<{
    id: z.ZodString;
    serviceRecordId: z.ZodString;
    templateVersionId: z.ZodString;
    ageVariant: z.ZodEnum<["0-3m", "4-6m", "7-12m", "1-3y", "3-6y", "6+y"]>;
    state: z.ZodEnum<["draft", "preview", "submitted", "snapshot_locked"]>;
    draftPayload: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodAny>>;
    createdAt: z.ZodDate;
    updatedAt: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    serviceRecordId: string;
    templateVersionId: string;
    ageVariant: "0-3m" | "4-6m" | "7-12m" | "1-3y" | "3-6y" | "6+y";
    state: "draft" | "preview" | "submitted" | "snapshot_locked";
    draftPayload: Record<string, any> | null;
}, {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    serviceRecordId: string;
    templateVersionId: string;
    ageVariant: "0-3m" | "4-6m" | "7-12m" | "1-3y" | "3-6y" | "6+y";
    state: "draft" | "preview" | "submitted" | "snapshot_locked";
    draftPayload: Record<string, any> | null;
}>;
export declare const FormSubmissionSnapshotSchema: z.ZodObject<{
    id: z.ZodString;
    formSessionId: z.ZodString;
    templateVersionId: z.ZodString;
    answers: z.ZodRecord<z.ZodString, z.ZodAny>;
    normalizedPayload: z.ZodRecord<z.ZodString, z.ZodAny>;
    submittedAt: z.ZodDate;
    hash: z.ZodString;
}, "strip", z.ZodTypeAny, {
    id: string;
    templateVersionId: string;
    formSessionId: string;
    answers: Record<string, any>;
    normalizedPayload: Record<string, any>;
    submittedAt: Date;
    hash: string;
}, {
    id: string;
    templateVersionId: string;
    formSessionId: string;
    answers: Record<string, any>;
    normalizedPayload: Record<string, any>;
    submittedAt: Date;
    hash: string;
}>;
export declare const ChildProfileSchema: z.ZodObject<{
    id: z.ZodString;
    parentId: z.ZodString;
    birthDate: z.ZodDate;
    notes: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    createdAt: z.ZodDate;
    updatedAt: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    parentId: string;
    birthDate: Date;
    notes?: string | null | undefined;
}, {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    parentId: string;
    birthDate: Date;
    notes?: string | null | undefined;
}>;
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
