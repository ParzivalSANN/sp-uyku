import { z } from 'zod';
export declare const RoleEnum: z.ZodEnum<["parent", "expert", "admin"]>;
export type Role = z.infer<typeof RoleEnum>;
export declare const RegisterSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
    role: z.ZodDefault<z.ZodEnum<["parent", "expert", "admin"]>>;
    consentKvkk: z.ZodLiteral<true>;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
    role: "parent" | "expert" | "admin";
    consentKvkk: true;
}, {
    email: string;
    password: string;
    consentKvkk: true;
    role?: "parent" | "expert" | "admin" | undefined;
}>;
export declare const LoginSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
}, {
    email: string;
    password: string;
}>;
export declare const OtpRequestSchema: z.ZodObject<{
    email: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
}, {
    email: string;
}>;
export declare const OtpVerifySchema: z.ZodObject<{
    email: z.ZodString;
    token: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    token: string;
}, {
    email: string;
    token: string;
}>;
export type RegisterInput = z.infer<typeof RegisterSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;
export type OtpRequestInput = z.infer<typeof OtpRequestSchema>;
export type OtpVerifyInput = z.infer<typeof OtpVerifySchema>;
