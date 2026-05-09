import { z } from 'zod';

export const RoleEnum = z.enum(['parent', 'expert', 'admin']);
export type Role = z.infer<typeof RoleEnum>;

export const RegisterSchema = z.object({
  email: z.string().email('Geçerli bir e-posta adresi giriniz.'),
  password: z
    .string()
    .min(8, 'Şifre en az 8 karakter olmalıdır.')
    .regex(/[A-Z]/, 'Şifrede en az bir büyük harf olmalıdır.')
    .regex(/[a-z]/, 'Şifrede en az bir küçük harf olmalıdır.')
    .regex(/[0-9]/, 'Şifrede en az bir rakam olmalıdır.'),
  role: RoleEnum.default('parent'),
  consentKvkk: z.literal(true, {
    errorMap: () => ({ message: 'KVKK açık rızası zorunludur.' }),
  }),
});

export const LoginSchema = z.object({
  email: z.string().email('Geçerli bir e-posta adresi giriniz.'),
  password: z.string().min(1, 'Şifre gereklidir.'),
});

export const OtpRequestSchema = z.object({
  email: z.string().email('Geçerli bir e-posta adresi giriniz.'),
});

export const OtpVerifySchema = z.object({
  email: z.string().email(),
  token: z.string().length(6, 'Token 6 haneli olmalıdır.'),
});

export type RegisterInput = z.infer<typeof RegisterSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;
export type OtpRequestInput = z.infer<typeof OtpRequestSchema>;
export type OtpVerifyInput = z.infer<typeof OtpVerifySchema>;
