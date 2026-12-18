import 'server-only';

import { redirect } from 'next/navigation';
import { cache } from 'react';
import { createClient } from '@/lib/supabase/server';

export const getCurrentUserId = cache(async (): Promise<string | null> => {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) return null;

  return data.claims.sub;
});

export async function requireUser(): Promise<string> {
  const userId = await getCurrentUserId();

  if (!userId) redirect('/login');

  return userId;
}
