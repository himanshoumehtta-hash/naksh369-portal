import { NextResponse } from 'next/server';
import { supabaseAdmin, serverKeySource } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

// Checks that the server's database key works, without showing any key or any customer data:
// it only counts rows in one table (head request, no rows returned) and says which variable is in use.
// The answer is kept for 10 minutes so this check cannot be used to load the database.
let last: { at: number; body: any; status: number } | null = null;

export async function GET() {
  if (last && Date.now() - last.at < 600000) return NextResponse.json(last.body, { status: last.status });
  let body: any, status = 200;
  try {
    const { error } = await supabaseAdmin.from('users').select('id', { count: 'exact', head: true });
    body = error ? { ok: false, key: serverKeySource } : { ok: true, key: serverKeySource };
    if (error) status = 503;
  } catch {
    body = { ok: false, key: serverKeySource }; status = 503;
  }
  last = { at: Date.now(), body, status };
  return NextResponse.json(body, { status });
}
