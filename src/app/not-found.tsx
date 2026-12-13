import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto max-w-md p-8 text-center">
      <h1 className="text-xl font-bold">ページが見つかりません</h1>
      <p className="mt-2 text-sm text-gray-600">URLが正しいかご確認ください。</p>
      <Link href="/" className="mt-6 inline-block underline">
        トップへ戻る
      </Link>
    </main>
  );
}
