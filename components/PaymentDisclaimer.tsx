'use client';
// Disclaimer a visitor must accept before any payment on naksh369.com.
// Wording to be checked by a UAE lawyer; translations to be checked by native speakers.

export type DLang = 'en' | 'hi' | 'ar' | 'es' | 'fr' | 'de';

export const DISCLAIMER: Record<DLang, { title: string; points: string[]; accept: string; needed: string }> = {
  en: {
    title: 'Please read before you pay',
    points: [
      'NAKSH369 readings (astrology, numerology, tarot and palmistry) are for guidance and personal reflection only.',
      'We do not predict death or lifespan, gambling or betting results, anything about drugs, or shares and the stock market.',
      'A reading is not advice on legal, financial, medical or criminal matters, and NAKSH369 makes no claims on them. For those, please speak to a qualified professional.',
      'Your decisions are your own. To the fullest extent the law allows, you agree not to bring any claim against Mehtta Nova FZCO, its group companies, partners or vendors arising from a reading or from anything you decide after it.',
      'This does not affect our 7-day refund assurance.',
    ],
    accept: 'I have read and accept this disclaimer.',
    needed: 'Please read and accept the disclaimer before you pay.',
  },
  hi: {
    title: 'भुगतान से पहले कृपया पढ़ें',
    points: [
      'NAKSH369 की रीडिंग (ज्योतिष, अंक ज्योतिष, टैरो और हस्तरेखा) केवल मार्गदर्शन और आत्मचिंतन के लिए हैं।',
      'हम मृत्यु या आयु, जुआ या सट्टे के नतीजे, नशीले पदार्थों से जुड़ी कोई बात, या शेयर और शेयर बाज़ार के बारे में भविष्यवाणी नहीं करते।',
      'रीडिंग कानूनी, वित्तीय, चिकित्सा या आपराधिक मामलों पर सलाह नहीं है, और NAKSH369 इन पर कोई दावा नहीं करता। इनके लिए किसी योग्य विशेषज्ञ से बात करें।',
      'आपके निर्णय आपके अपने हैं। कानून जितनी अनुमति देता है, उस सीमा तक आप सहमत हैं कि किसी रीडिंग या उसके बाद लिए गए किसी निर्णय को लेकर Mehtta Nova FZCO, उसकी समूह कंपनियों, साझेदारों या विक्रेताओं के विरुद्ध कोई दावा नहीं करेंगे।',
      'इससे हमारी 7 दिन की रिफ़ंड गारंटी पर कोई असर नहीं पड़ता।',
    ],
    accept: 'मैंने यह अस्वीकरण पढ़ लिया है और मैं इसे स्वीकार करता/करती हूँ।',
    needed: 'भुगतान से पहले कृपया अस्वीकरण पढ़कर स्वीकार करें।',
  },
  ar: {
    title: 'يرجى القراءة قبل الدفع',
    points: [
      'قراءات NAKSH369 (التنجيم وعلم الأعداد والتاروت وقراءة الكف) للإرشاد والتأمل الشخصي فقط.',
      'لا نتنبأ بالوفاة أو بطول العمر، ولا بنتائج القمار أو المراهنات، ولا بأي أمر يتعلق بالمخدرات، ولا بالأسهم وسوق الأسهم.',
      'القراءة ليست نصيحة في الشؤون القانونية أو المالية أو الطبية أو الجنائية، ولا تقدّم NAKSH369 أي ادعاء بشأنها. لهذه الشؤون، يرجى استشارة مختص مؤهل.',
      'قراراتك تعود إليك. وبالقدر الذي يسمح به القانون، توافق على عدم رفع أي مطالبة ضد Mehtta Nova FZCO أو شركات مجموعتها أو شركائها أو مورديها تنشأ عن قراءة أو عن أي قرار تتخذه بعدها.',
      'لا يؤثر ذلك على ضمان استرداد المبلغ خلال 7 أيام.',
    ],
    accept: 'قرأت إخلاء المسؤولية هذا وأوافق عليه.',
    needed: 'يرجى قراءة إخلاء المسؤولية والموافقة عليه قبل الدفع.',
  },
  es: {
    title: 'Lee esto antes de pagar',
    points: [
      'Las lecturas de NAKSH369 (astrología, numerología, tarot y quiromancia) son solo orientación y reflexión personal.',
      'No predecimos la muerte ni la duración de la vida, resultados de juegos de azar o apuestas, nada relacionado con drogas, ni acciones ni la bolsa.',
      'Una lectura no es asesoramiento sobre asuntos legales, financieros, médicos o penales, y NAKSH369 no hace afirmaciones sobre ellos. Para eso, consulta a un profesional cualificado.',
      'Tus decisiones son tuyas. En la medida máxima que permita la ley, aceptas no presentar ninguna reclamación contra Mehtta Nova FZCO, sus empresas del grupo, socios o proveedores derivada de una lectura o de lo que decidas después.',
      'Esto no afecta a nuestra garantía de reembolso de 7 días.',
    ],
    accept: 'He leído y acepto este aviso.',
    needed: 'Lee y acepta el aviso antes de pagar.',
  },
  fr: {
    title: 'À lire avant de payer',
    points: [
      'Les lectures NAKSH369 (astrologie, numérologie, tarot et chiromancie) sont uniquement un guide et un outil de réflexion personnelle.',
      'Nous ne prédisons ni la mort ni la durée de vie, ni les résultats de jeux d’argent ou de paris, ni rien qui concerne les drogues, ni les actions et la bourse.',
      'Une lecture n’est pas un conseil sur des questions juridiques, financières, médicales ou pénales, et NAKSH369 ne fait aucune affirmation à ce sujet. Pour cela, consultez un professionnel qualifié.',
      'Vos décisions vous appartiennent. Dans toute la mesure permise par la loi, vous acceptez de n’engager aucune réclamation contre Mehtta Nova FZCO, les sociétés de son groupe, ses partenaires ou ses fournisseurs du fait d’une lecture ou de ce que vous décidez ensuite.',
      'Cela ne change rien à notre garantie de remboursement de 7 jours.',
    ],
    accept: 'J’ai lu et j’accepte cet avertissement.',
    needed: 'Veuillez lire et accepter l’avertissement avant de payer.',
  },
  de: {
    title: 'Bitte vor dem Bezahlen lesen',
    points: [
      'NAKSH369-Deutungen (Astrologie, Numerologie, Tarot und Handlesen) dienen nur der Orientierung und persönlichen Reflexion.',
      'Wir sagen weder Tod noch Lebensdauer voraus, keine Glücksspiel- oder Wettergebnisse, nichts zu Drogen und nichts zu Aktien oder zur Börse.',
      'Eine Deutung ist keine Beratung in rechtlichen, finanziellen, medizinischen oder strafrechtlichen Fragen, und NAKSH369 macht dazu keine Aussagen. Wenden Sie sich dafür an qualifizierte Fachleute.',
      'Ihre Entscheidungen treffen Sie selbst. Soweit gesetzlich zulässig, verzichten Sie auf Ansprüche gegen die Mehtta Nova FZCO, ihre Gruppengesellschaften, Partner oder Lieferanten, die aus einer Deutung oder aus späteren Entscheidungen entstehen.',
      'Unsere 7-Tage-Rückerstattungsgarantie bleibt davon unberührt.',
    ],
    accept: 'Ich habe diesen Hinweis gelesen und akzeptiere ihn.',
    needed: 'Bitte lesen und akzeptieren Sie den Hinweis vor dem Bezahlen.',
  },
};

const box: React.CSSProperties = { border: '1px solid var(--saffron)', background: 'var(--saff-soft)', padding: '16px 18px', margin: '0 0 16px' };

/** The disclaimer text, with a tick box when onChange is given. */
export default function PaymentDisclaimer({ lang = 'en', checked, onChange, id = 'pay_disclaimer' }: { lang?: DLang; checked?: boolean; onChange?: (v: boolean) => void; id?: string }) {
  const d = DISCLAIMER[lang];
  return (
    <div style={box} lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div style={{ fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '2px', color: 'var(--saff-deep)', marginBottom: '8px' }}>{d.title}</div>
      <ul style={{ margin: '0 0 12px', paddingInlineStart: '18px', fontFamily: 'var(--f-sans)', fontSize: '13px', lineHeight: 1.6, color: 'var(--warm-dark)' }}>
        {d.points.map(p => <li key={p} style={{ marginBottom: '4px' }}>{p}</li>)}
      </ul>
      {onChange && (
        <label htmlFor={id} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontFamily: 'var(--f-sans)', fontSize: '14px', fontWeight: 600, color: 'var(--teal-deep)', cursor: 'pointer' }}>
          <input id={id} type="checkbox" checked={!!checked} onChange={e => onChange(e.target.checked)} style={{ marginTop: '3px', width: '18px', height: '18px' }} />
          <span>{d.accept}</span>
        </label>
      )}
    </div>
  );
}
