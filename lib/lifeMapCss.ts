// Shared styles of the NAKSH369 Golden Life Map (free web report and paid report).
export const LIFEMAP_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@400;500;600;700&display=swap');
#glm{--navy:#132A30;--gold:#A97E2F;--goldl:#D9B46A;--cream:#FAF6EE;--sand:#F2E8D6;--line:#E8DCC3;--ink:#1C2B30;--mute:#5D6A6E;font-family:Inter,system-ui,sans-serif;color:var(--ink);margin:0 0 20px}
#glm *{box-sizing:border-box}
#glm .pg{background:var(--cream);border:1px solid var(--line);margin:0 0 18px;position:relative;overflow:hidden}
#glm .pg.in{border-top:8px solid var(--gold);padding:clamp(22px,5vw,56px) clamp(18px,5vw,56px) 64px}
#glm .top{display:flex;justify-content:space-between;font-weight:700;font-size:13px;color:var(--ink);border-bottom:1px solid var(--line);padding-bottom:12px;margin-bottom:28px}
#glm .top span:last-child{color:var(--gold);font-size:11px;letter-spacing:.06em}
#glm .k{font-size:11px;font-weight:700;letter-spacing:.06em;color:#7A5A1E;text-transform:uppercase;margin:0 0 6px}
#glm h2,#glm h3,#glm h4{font-family:'Playfair Display',Georgia,serif;margin:0;color:var(--ink)}
#glm h2{font-weight:400;font-size:clamp(30px,5vw,44px);line-height:1.1}
#glm h3{font-weight:700;font-size:clamp(21px,3vw,26px);line-height:1.2;margin:2px 0 10px}
#glm h4{font-weight:700;font-size:19px;margin:2px 0 8px}
#glm .sub{color:var(--mute);font-size:15px;margin:6px 0 24px}
#glm p{font-size:15.5px;line-height:1.6;margin:0 0 10px}
#glm .card{background:#fff;border:1px solid var(--line);border-radius:12px;padding:22px 24px;margin:0 0 16px}
#glm .box{background:var(--sand);border-radius:12px;padding:20px 24px;margin:0 0 16px}
#glm .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:16px;margin:0 0 16px}
#glm .grid .card{margin:0}
#glm .opp{color:var(--mute);border-bottom:1px solid var(--line);padding-bottom:12px;margin-bottom:12px}
#glm .foot{position:absolute;left:clamp(18px,5vw,56px);right:clamp(18px,5vw,56px);bottom:18px;display:flex;justify-content:space-between;gap:10px;border-top:1px solid var(--line);padding-top:10px;font-size:11px;font-weight:700;color:var(--mute);letter-spacing:.03em}
#glm .foot b{color:var(--gold)}
#glm .cover{background:var(--navy);color:#fff;padding:clamp(28px,6vw,64px) clamp(18px,5vw,56px) 40px;position:relative}
#glm .cover .k{color:var(--goldl)}
#glm .cover h1{font-family:'Playfair Display',Georgia,serif;font-weight:400;font-size:clamp(44px,9vw,72px);line-height:1.05;margin:18px 0 20px;color:#fff;position:relative}
#glm .cover .tag{font-family:'Playfair Display',Georgia,serif;color:var(--goldl);font-size:22px;margin:14px 0 0}
#glm .cover .lede{color:#E9D9B8;font-size:17px;line-height:1.55;max-width:470px;margin:0 0 28px;position:relative}
#glm .cover hr{border:0;border-top:3px solid var(--gold);margin:0}
#glm .wheel{position:absolute;right:-90px;top:-40px;width:340px;opacity:.9}
#glm .who{padding:clamp(24px,5vw,48px) clamp(18px,5vw,56px) 70px}
#glm .who h2{margin:6px 0 10px}
#glm .facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;border-top:1px solid var(--line);padding-top:18px;margin:20px 0 24px}
#glm .facts b{display:block;font-size:16px;margin-top:4px}
#glm .msg{background:#fff;border:1px solid var(--line);border-radius:12px;padding:22px 26px}
#glm .msg p{font-size:18px;line-height:1.55}
#glm .note{color:var(--mute);font-size:13px;margin:18px 0 0}
#glm .gold{background:var(--navy);color:#fff;border-radius:12px;padding:22px 26px;margin:0 0 16px}
#glm .gold .k{color:var(--goldl)}
#glm .gold p{color:#F4EBDD;font-size:17px}
#glm .badge{display:inline-block;background:var(--gold);color:#fff;font-size:10px;font-weight:700;letter-spacing:.06em;border-radius:20px;padding:3px 10px;margin-left:8px;vertical-align:middle}
#glm .quote{background:var(--navy);border-radius:12px;padding:30px;text-align:center;margin:0 0 16px}
#glm .quote p{font-family:'Playfair Display',Georgia,serif;color:#fff;font-size:clamp(22px,3.4vw,30px);line-height:1.3;margin:0 0 12px}
#glm .quote span{color:var(--goldl);font-size:11px;font-weight:700;letter-spacing:.06em}
#glm .tools{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:0 0 16px}
#glm .tools button,#glm .tools a,#glm .btn{background:var(--navy);color:#fff;border:0;border-radius:8px;padding:12px 20px;font:600 13px Inter,sans-serif;cursor:pointer;text-decoration:none;display:inline-block}
#glm .tools a{background:var(--gold)}
#glm .warn{background:#fff;border-left:3px solid var(--gold);padding:10px 14px;margin:0 0 16px;font-size:13px;color:var(--mute)}
@media print{
  @page{size:A4;margin:0}
  body *{visibility:hidden!important}
  #glm,#glm *{visibility:visible!important}
  #glm{position:absolute;left:0;top:0;width:210mm;margin:0}
  #glm .tools,#glm .np{display:none!important}
  #glm .pg{width:210mm;min-height:297mm;border:0;margin:0;break-after:page}
  #glm .pg:last-child{break-after:auto}
  #glm *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
}`;
