import { type NextRequest, NextResponse } from 'next/server';

/**
 * ベーシック認証
 * BASIC_AUTH_USER / BASIC_AUTH_PASSWORD が未設定なら認証をスキップする（ローカル開発用）
 */
function checkBasicAuth(request: NextRequest): NextResponse | null {
  const user = process.env.BASIC_AUTH_USER;
  const password = process.env.BASIC_AUTH_PASSWORD;
  if (!user || !password) return null;

  const header = request.headers.get('authorization');
  if (header?.startsWith('Basic ')) {
    const decoded = atob(header.slice(6));
    const sep = decoded.indexOf(':'); // パスワードに ":" が含まれても壊れないよう最初の ":" で分割
    if (decoded.slice(0, sep) === user && decoded.slice(sep + 1) === password) return null;
  }

  return new NextResponse('Authentication required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Secure Area"' },
  });
}

export function proxy(request: NextRequest) {
  const authResponse = checkBasicAuth(request);
  if (authResponse) return authResponse;

  // TODO: Supabase のセッション更新（src/lib/supabase/session.ts）をここで呼ぶ
  return NextResponse.next();
}

export const config = {
  matcher: [
    // 静的ファイル・画像最適化・favicon は対象外
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
