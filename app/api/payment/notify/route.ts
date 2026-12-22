export const runtime = 'edge';
import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { getAuthUser } from '@/lib/auth';
import { escapeHtml } from '@/lib/escape';

// Fixes: a user can only mark THEIR OWN pending reading as payment claimed; customer text is escaped in the email.
export async function POST(request: Request) {
  try {
    const { user, error: authError } = await getAuthUser(request);
    if (authError) return authError;

    const body = await request.json().catch(() => ({}));
    const readingId = typeof body.readingId === 'string' ? body.readingId : '';
    const name = typeof body.name === 'string' ? body.name.slice(0, 80) : '';
    if (!/^[0-9a-f-]{36}$/i.test(readingId)) {
      return NextResponse.json({ success: false, message: 'readingId required' }, { status: 400 });
    }

    const { data: reading } = await supabaseAdmin
      .from('readings').select('id, user_id, status').eq('id', readingId).single();
    if (!reading || reading.user_id !== user!.id) {
      return NextResponse.json({ success: false, message: 'Not found' }, { status: 404 });
    }
    if (reading.status !== 'pending') {
      return NextResponse.json({ success: true });
    }
    await supabaseAdmin.from('readings').update({ status: 'payment_claimed' })
      .eq('id', readingId).eq('user_id', user!.id);

    const { data: userData } = await supabaseAdmin
      .from('users').select('email, first_name').eq('id', user!.id).single();

    const adminEmail = process.env.ADMIN_EMAIL;
    const fromEmail = process.env.SENDGRID_FROM_EMAIL;
    const apiKey = process.env.SENDGRID_API_KEY;
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://naksh369.com';
    const who = escapeHtml(name || userData?.first_name || 'Customer');

    if (apiKey && fromEmail && adminEmail) {
      await fetch('https://api.sendgrid.com/v3/mail/send', {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          personalizations: [{ to: [{ email: adminEmail }] }],
          from: { email: fromEmail, name: 'NAKSH369 Payments' },
          subject: `Payment claimed - ${who.slice(0, 40)} (check your bank before delivering)`,
          content: [{ type: 'text/html', value: `<div style="font-family:Georgia,serif;padding:32px;">
            <h1 style="color:#D4A820;">NAKSH369 - Payment Claimed</h1>
            <p><strong>Customer:</strong> ${who}</p>
            <p><strong>Email:</strong> ${escapeHtml(userData?.email)}</p>
            <p><strong>Reading:</strong> ${escapeHtml(readingId)}</p>
            <p>This is the customer's claim only. Confirm the money arrived before you deliver.</p>
            <p><a href="${appUrl}/admin">Open Admin Panel</a></p></div>` }],
        }),
      });
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
