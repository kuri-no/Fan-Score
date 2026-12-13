'use client';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto max-w-md p-8 text-center">
      <h1 className="text-xl font-bold">エラーが発生しました</h1>
      <p className="mt-2 text-sm text-gray-600">時間をおいてもう一度お試しください。</p>
      <button type="button" onClick={reset} className="mt-6 rounded border px-4 py-2">
        再読み込み
      </button>
    </main>
  );
}
