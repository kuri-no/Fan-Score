import SignupForm from '@/components/SignupForm';

// TODO: ログイン済みなら /teams へリダイレクトする。カードの枠（ロゴ、Google のボタン、区切り線）を置く
export default function SignupPage() {
  return (
    <main className="mx-auto max-w-sm p-6">
      <h1 className="mb-6 text-center text-2xl font-bold">新規登録</h1>
      <SignupForm />
    </main>
  );
}
