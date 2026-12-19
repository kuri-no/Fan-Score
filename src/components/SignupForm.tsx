'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { signup } from '@/actions/auth';
import { type SignupInput, signupSchema } from '@/lib/validations/auth';

export default function SignupForm() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignupInput>({
    // サーバの Server Action と同じスキーマで検証する
    resolver: zodResolver(signupSchema),
  });

  // handleSubmit は、スキーマの検証が通ったときだけ onSubmit を呼ぶ
  const onSubmit = async (data: SignupInput) => {
    const result = await signup(data);

    // 成功したら Server Action が /teams へ redirect するので、ここに来るのは失敗したときだけ
    if (result?.error) {
      // root のエラーは、次に送信したときに自動で消える
      setError('root', { message: result.error });
    }
  };

  return (
    // noValidate: ブラウザの検証（type="email" など）を止めて、zod のエラー文言を出す
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
      {errors.root?.message && (
        <p role="alert" className="rounded bg-red-50 p-3 text-sm text-red-700">
          {errors.root.message}
        </p>
      )}

      <div className="flex flex-col gap-1">
        <label htmlFor="email" className="text-sm font-medium">
          メールアドレス
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={errors.email ? true : undefined}
          className="rounded border px-3 py-2"
          {...register('email')}
        />
        {errors.email?.message && (
          <p role="alert" className="text-sm text-red-600">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="password" className="text-sm font-medium">
          パスワード
        </label>
        <input
          id="password"
          type="password"
          autoComplete="new-password"
          aria-invalid={errors.password ? true : undefined}
          className="rounded border px-3 py-2"
          {...register('password')}
        />
        {errors.password?.message && (
          <p role="alert" className="text-sm text-red-600">
            {errors.password.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
      >
        {isSubmitting ? '登録中…' : '新規登録'}
      </button>

      <p className="text-center text-sm">
        アカウントをお持ちの方は
        <Link href="/login" className="underline">
          ログイン
        </Link>
      </p>
    </form>
  );
}
