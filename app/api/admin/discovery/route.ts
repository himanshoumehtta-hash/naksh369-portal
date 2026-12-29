export const runtime = 'edge';
import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { requireAdmin } from '@/lib/auth';

// Owner view of MOMENT Discovery leads and anonymous step counts. Admins only.
export async function GET(request: Request) {
  try {
    const { error: authError } = await requireAdmin(request);
    if (authError) return authError;
    const url = new URL(request.url);
    const days = Math.min(Math.max(parseInt(url.searchParams.get('days') || '30', 10) || 30, 1), 365);
    const includeTest = url.searchParams.get('test') === '1';
    const [d, c, t] = await Promise.all([
      supabaseAdmin.rpc('funnel_discovery_admin', { p_days: days, p_include_test: includeTest }),
      supabaseAdmin.rpc('funnel_chart_leads_admin', { p_days: days, p_include_test: includeTest }),
      supabaseAdmin.rpc('funnel_tool_leads_admin', { p_days: days, p_include_test: includeTest }),
    ]);
    if (d.error) return NextResponse.json({ success: false, message: 'Could not load Discovery leads' }, { status: 500 });
    return NextResponse.json({ success: true, data: { ...d.data, chart_leads: c.error ? [] : c.data, tool_leads: t.error ? [] : t.data } }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
  }
}
