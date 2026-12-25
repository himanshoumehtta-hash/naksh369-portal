import { createClient } from '@supabase/supabase-js';

// No keys in code. Netlify environment variables only (Site configuration > Environment variables).
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
// Server key: the new secret key (SUPABASE_SECRET_KEY_NEXT, set for Functions in Production only) comes first.
// The older SUPABASE_SERVICE_ROLE_KEY stays as a fallback until it is retired.
const supabaseServiceKey = process.env.SUPABASE_SECRET_KEY_NEXT || process.env.SUPABASE_SERVICE_ROLE_KEY || '';
export const serverKeySource: 'next' | 'old' | 'none' = process.env.SUPABASE_SECRET_KEY_NEXT
  ? 'next'
  : process.env.SUPABASE_SERVICE_ROLE_KEY
    ? 'old'
    : 'none';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase environment variables not set');
}

export const supabase = createClient(supabaseUrl || 'https://invalid.supabase.co', supabaseAnonKey || 'missing');

// Server-only client. Never fall back to the anon key: fail closed instead.
export const supabaseAdmin = createClient(supabaseUrl || 'https://invalid.supabase.co', supabaseServiceKey || 'missing', {
  auth: { autoRefreshToken: false, persistSession: false },
});
