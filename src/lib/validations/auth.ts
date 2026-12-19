import { z } from 'zod';

const PASSWORD_MIN_LENGTH = 8;
const emailSchema = z.email('有効なメールアドレスを入力してください');

// signup
export const signupSchema = z.object({
  email: emailSchema,
  password: z
    .string()
    .min(PASSWORD_MIN_LENGTH, `パスワードは${PASSWORD_MIN_LENGTH}文字以上で入力してください`),
});

export type SignupInput = z.infer<typeof signupSchema>;

// login
export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'パスワードを入力してください'),
});

export type LoginInput = z.infer<typeof loginSchema>;
