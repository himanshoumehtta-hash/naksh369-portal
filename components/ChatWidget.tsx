'use client';
import { useEffect } from 'react';

/**
 * NAKSH369 website chat (self-hosted Chatwoot, Community Edition).
 * Loads only when both public settings are present, so the site is unchanged until the inbox exists.
 * The website token is public by design (it sits in every page's HTML); it only lets visitors open a chat.
 * Nothing secret belongs here. Messages go to the NAKSH369 inbox, not to any AI auto-reply.
 */
const BASE_URL = process.env.NEXT_PUBLIC_CHATWOOT_BASE_URL || '';
const WEBSITE_TOKEN = process.env.NEXT_PUBLIC_CHATWOOT_WEBSITE_TOKEN || '';

declare global {
  interface Window { chatwootSettings?: Record<string, unknown>; chatwootSDK?: { run: (o: { websiteToken: string; baseUrl: string }) => void } }
}

export default function ChatWidget() {
  useEffect(() => {
    if (!BASE_URL.startsWith('https://') || !WEBSITE_TOKEN) return;
    if (document.getElementById('naksh-chat-sdk')) return;
    if (/^\/(admin|api)(\/|$)/.test(window.location.pathname)) return;
    const lang = (document.documentElement.lang || 'en').slice(0, 2);
    window.chatwootSettings = {
      position: lang === 'ar' ? 'left' : 'right',
      type: 'standard',
      launcherTitle: lang === 'ar' ? 'تحدث معنا' : 'Chat with NAKSH369',
      locale: lang,
      darkMode: 'light',
    };
    const s = document.createElement('script');
    s.id = 'naksh-chat-sdk';
    s.src = `${BASE_URL}/packs/js/sdk.js`;
    s.async = true;
    s.onload = () => window.chatwootSDK?.run({ websiteToken: WEBSITE_TOKEN, baseUrl: BASE_URL });
    document.body.appendChild(s);
  }, []);
  return null;
}
