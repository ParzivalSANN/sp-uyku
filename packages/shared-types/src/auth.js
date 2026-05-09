"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OtpVerifySchema = exports.OtpRequestSchema = exports.LoginSchema = exports.RegisterSchema = exports.RoleEnum = void 0;
const zod_1 = require("zod");
exports.RoleEnum = zod_1.z.enum(['parent', 'expert', 'admin']);
exports.RegisterSchema = zod_1.z.object({
    email: zod_1.z.string().email('Geçerli bir e-posta adresi giriniz.'),
    password: zod_1.z
        .string()
        .min(8, 'Şifre en az 8 karakter olmalıdır.')
        .regex(/[A-Z]/, 'Şifrede en az bir büyük harf olmalıdır.')
        .regex(/[a-z]/, 'Şifrede en az bir küçük harf olmalıdır.')
        .regex(/[0-9]/, 'Şifrede en az bir rakam olmalıdır.'),
    role: exports.RoleEnum.default('parent'),
    consentKvkk: zod_1.z.literal(true, {
        errorMap: () => ({ message: 'KVKK açık rızası zorunludur.' }),
    }),
});
exports.LoginSchema = zod_1.z.object({
    email: zod_1.z.string().email('Geçerli bir e-posta adresi giriniz.'),
    password: zod_1.z.string().min(1, 'Şifre gereklidir.'),
});
exports.OtpRequestSchema = zod_1.z.object({
    email: zod_1.z.string().email('Geçerli bir e-posta adresi giriniz.'),
});
exports.OtpVerifySchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    token: zod_1.z.string().length(6, 'Token 6 haneli olmalıdır.'),
});
//# sourceMappingURL=auth.js.map