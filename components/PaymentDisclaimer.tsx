'use client';
// Disclaimer a visitor must accept before any payment on naksh369.com.
// Wording to be checked by a UAE lawyer; translations to be checked by native speakers.
// The English version governs (stated in the notice).

export type DLang = 'en' | 'hi' | 'ar' | 'es' | 'fr' | 'de';

export const DISCLAIMER: Record<DLang, { title: string; points: string[]; accept: string; needed: string }> = {
  en: {
    title: 'Please read before you pay',
    points: [
      'Your reading is sold by Mehtta Nova FZCO, IFZA Free Zone, Dubai, UAE (Trade Licence No. 92937).',
      'NAKSH369 readings (astrology, numerology, tarot and palmistry) are guidance for personal reflection. They are not predictions, and no result or outcome is guaranteed.',
      'We do not predict death or lifespan, gambling or betting results, anything to do with drugs, or shares and the stock market.',
      'A reading is not advice on legal, financial, medical or criminal matters. For those, please speak to a qualified professional. Your decisions remain your own.',
      'As far as the law allows, the total liability of Mehtta Nova FZCO, its group companies, partners and vendors for a reading is limited to the fee you paid for it. Nothing here limits rights the law gives you that cannot be excluded.',
      'Neither Mehtta Nova FZCO nor its owners, directors or staff personally guarantee any reading or prediction.',
      'As far as the law allows, any claim can be made only against Mehtta Nova FZCO, not against its owners, directors or staff personally.',
      'You agree to cover Mehtta Nova FZCO for any claim or loss caused by false details you give us, or by your use of someone else’s details without their consent.',
      'Refunds: if you are not satisfied, message us on WhatsApp within 7 days of receiving your reading for a full refund, no questions asked. We return it to your original payment method within 48 hours.',
      'Privacy: we use your birth details and mobile number only to prepare your reading and contact you about it. We never sell or share them, and we delete them when you ask us on WhatsApp.',
      'This notice is governed by the laws of the United Arab Emirates as applied in Dubai, and the courts of Dubai have jurisdiction, except where the law of your country lets you bring a claim there.',
      'This notice is offered in several languages. If they differ, the English version applies.',
    ],
    accept: 'I have read, agree to and accept this notice, the Terms and Conditions, the Legal Disclaimer and the Privacy Policy, and I agree to the use of my details as described.',
    needed: 'Please read and accept the notice before you pay.',
  },
  hi: {
    title: 'भुगतान से पहले कृपया पढ़ें',
    points: [
      'आपकी रीडिंग Mehtta Nova FZCO, IFZA फ़्री ज़ोन, दुबई, संयुक्त अरब अमीरात (ट्रेड लाइसेंस नंबर 92937) द्वारा बेची जाती है।',
      'NAKSH369 की रीडिंग (ज्योतिष, अंक ज्योतिष, टैरो और हस्तरेखा) आत्मचिंतन के लिए मार्गदर्शन हैं। ये भविष्यवाणी नहीं हैं, और किसी परिणाम की गारंटी नहीं है।',
      'हम मृत्यु या आयु, जुआ या सट्टे के नतीजे, नशीले पदार्थों से जुड़ी कोई बात, या शेयर और शेयर बाज़ार के बारे में भविष्यवाणी नहीं करते।',
      'रीडिंग कानूनी, वित्तीय, चिकित्सा या आपराधिक मामलों पर सलाह नहीं है। इनके लिए किसी योग्य विशेषज्ञ से बात करें। आपके निर्णय आपके अपने हैं।',
      'कानून जितनी अनुमति देता है, उस सीमा तक किसी रीडिंग के लिए Mehtta Nova FZCO, उसकी समूह कंपनियों, साझेदारों और विक्रेताओं की कुल ज़िम्मेदारी उस रीडिंग के लिए आपके द्वारा दिए गए शुल्क तक सीमित है। कानून द्वारा दिए गए जो अधिकार हटाए नहीं जा सकते, वे इससे सीमित नहीं होते।',
      'न Mehtta Nova FZCO और न ही उसके मालिक, निदेशक या कर्मचारी किसी रीडिंग या भविष्यवाणी की व्यक्तिगत गारंटी देते हैं।',
      'कानून जितनी अनुमति देता है, उस सीमा तक कोई भी दावा केवल Mehtta Nova FZCO के विरुद्ध किया जा सकता है, उसके मालिकों, निदेशकों या कर्मचारियों के विरुद्ध व्यक्तिगत रूप से नहीं।',
      'आप सहमत हैं कि आपके द्वारा दी गई गलत जानकारी से, या किसी और की जानकारी उसकी सहमति के बिना उपयोग करने से होने वाले किसी भी दावे या नुकसान की भरपाई आप Mehtta Nova FZCO को करेंगे।',
      'रिफ़ंड: अगर आप संतुष्ट नहीं हैं, तो रीडिंग मिलने के 7 दिनों के भीतर WhatsApp पर संदेश भेजें, बिना किसी सवाल के पूरा पैसा वापस मिलेगा। हम 48 घंटों के भीतर उसी भुगतान माध्यम में राशि लौटाते हैं।',
      'गोपनीयता: हम आपकी जन्म जानकारी और मोबाइल नंबर का उपयोग केवल आपकी रीडिंग तैयार करने और उसके बारे में आपसे संपर्क करने के लिए करते हैं। हम इन्हें कभी बेचते या साझा नहीं करते, और WhatsApp पर कहने पर हटा देते हैं।',
      'यह सूचना संयुक्त अरब अमीरात के कानूनों के अनुसार, जैसे वे दुबई में लागू होते हैं, शासित है, और दुबई की अदालतों को अधिकार क्षेत्र है, सिवाय वहाँ जहाँ आपके देश का कानून आपको वहाँ दावा करने की अनुमति देता है।',
      'यह सूचना कई भाषाओं में दी गई है। किसी अंतर की स्थिति में अंग्रेज़ी संस्करण मान्य होगा।',
    ],
    accept: 'मैंने यह सूचना, नियम और शर्तें (Terms and Conditions), कानूनी अस्वीकरण (Legal Disclaimer) और गोपनीयता नीति (Privacy Policy) पढ़ ली हैं, मैं इनसे सहमत हूँ और इन्हें स्वीकार करता/करती हूँ, और ऊपर बताए अनुसार अपनी जानकारी के उपयोग से सहमत हूँ।',
    needed: 'भुगतान से पहले कृपया सूचना पढ़कर स्वीकार करें।',
  },
  ar: {
    title: 'يرجى القراءة قبل الدفع',
    points: [
      'تُباع قراءتك من قِبل شركة Mehtta Nova FZCO، المنطقة الحرة IFZA، دبي، الإمارات العربية المتحدة (رخصة تجارية رقم 92937).',
      'قراءات NAKSH369 (التنجيم وعلم الأعداد والتاروت وقراءة الكف) إرشاد للتأمل الشخصي. ليست تنبؤات، ولا نضمن أي نتيجة.',
      'لا نتنبأ بالوفاة أو بطول العمر، ولا بنتائج القمار أو المراهنات، ولا بأي أمر يتعلق بالمخدرات، ولا بالأسهم وسوق الأسهم.',
      'القراءة ليست نصيحة في الشؤون القانونية أو المالية أو الطبية أو الجنائية. لهذه الشؤون، يرجى استشارة مختص مؤهل. قراراتك تعود إليك.',
      'بالقدر الذي يسمح به القانون، تقتصر المسؤولية الإجمالية لشركة Mehtta Nova FZCO وشركات مجموعتها وشركائها ومورديها عن أي قراءة على الرسوم التي دفعتها مقابلها. ولا يحدّ أي شيء هنا من الحقوق التي يمنحك إياها القانون ولا يجوز استبعادها.',
      'لا تضمن شركة Mehtta Nova FZCO ولا ملاكها أو مديروها أو موظفوها شخصياً أي قراءة أو تنبؤ.',
      'بالقدر الذي يسمح به القانون، لا تُرفع أي مطالبة إلا ضد شركة Mehtta Nova FZCO، وليس ضد ملاكها أو مديريها أو موظفيها بصفتهم الشخصية.',
      'توافق على تعويض شركة Mehtta Nova FZCO عن أي مطالبة أو خسارة تنشأ عن بيانات غير صحيحة تقدمها لنا، أو عن استخدامك بيانات شخص آخر دون موافقته.',
      'الاسترداد: إذا لم تكن راضياً، راسلنا عبر واتساب خلال 7 أيام من استلام قراءتك لاسترداد المبلغ كاملاً دون أي أسئلة. نعيد المبلغ إلى وسيلة الدفع الأصلية خلال 48 ساعة.',
      'الخصوصية: نستخدم بيانات ميلادك ورقم هاتفك فقط لإعداد قراءتك والتواصل معك بشأنها. لا نبيعها ولا نشاركها أبداً، ونحذفها عندما تطلب ذلك عبر واتساب.',
      'يخضع هذا الإشعار لقوانين دولة الإمارات العربية المتحدة كما تُطبَّق في دبي، وتختص محاكم دبي بالنظر في أي نزاع، إلا حيث يسمح لك قانون بلدك برفع دعوى هناك.',
      'هذا الإشعار متاح بعدة لغات. وفي حال وجود اختلاف، تُعتمد النسخة الإنجليزية.',
    ],
    accept: 'قرأت هذا الإشعار والشروط والأحكام وإخلاء المسؤولية القانوني وسياسة الخصوصية، وأوافق عليها وأقبلها، وأوافق على استخدام بياناتي كما هو موضح.',
    needed: 'يرجى قراءة الإشعار والموافقة عليه قبل الدفع.',
  },
  es: {
    title: 'Lee esto antes de pagar',
    points: [
      'Tu lectura la vende Mehtta Nova FZCO, IFZA Free Zone, Dubái, EAU (licencia comercial n.º 92937).',
      'Las lecturas de NAKSH369 (astrología, numerología, tarot y quiromancia) son una orientación para la reflexión personal. No son predicciones y no se garantiza ningún resultado.',
      'No predecimos la muerte ni la duración de la vida, resultados de juegos de azar o apuestas, nada relacionado con drogas, ni acciones ni la bolsa.',
      'Una lectura no es asesoramiento sobre asuntos legales, financieros, médicos o penales. Para eso, consulta a un profesional cualificado. Tus decisiones son tuyas.',
      'En la medida en que lo permita la ley, la responsabilidad total de Mehtta Nova FZCO, sus empresas del grupo, socios y proveedores por una lectura se limita al importe que pagaste por ella. Nada de esto limita los derechos que la ley te reconoce y que no pueden excluirse.',
      'Ni Mehtta Nova FZCO ni sus propietarios, directivos o empleados garantizan personalmente ninguna lectura ni predicción.',
      'En la medida en que lo permita la ley, cualquier reclamación solo puede dirigirse contra Mehtta Nova FZCO, no contra sus propietarios, directivos o empleados a título personal.',
      'Aceptas compensar a Mehtta Nova FZCO por cualquier reclamación o pérdida causada por datos falsos que nos des, o por usar los datos de otra persona sin su consentimiento.',
      'Reembolsos: si no quedas satisfecho, escríbenos por WhatsApp dentro de los 7 días siguientes a recibir tu lectura y te devolvemos todo, sin preguntas. Lo reembolsamos a tu medio de pago original en 48 horas.',
      'Privacidad: usamos tus datos de nacimiento y tu número de móvil solo para preparar tu lectura y contactarte sobre ella. Nunca los vendemos ni los compartimos, y los borramos cuando nos lo pidas por WhatsApp.',
      'Este aviso se rige por las leyes de los Emiratos Árabes Unidos aplicadas en Dubái, y los tribunales de Dubái son competentes, salvo cuando la ley de tu país te permita presentar una reclamación allí.',
      'Este aviso se ofrece en varios idiomas. Si hay diferencias, prevalece la versión en inglés.',
    ],
    accept: 'He leído, acepto y estoy de acuerdo con este aviso, los Términos y condiciones, el Aviso legal y la Política de privacidad, y acepto el uso de mis datos como se describe.',
    needed: 'Lee y acepta el aviso antes de pagar.',
  },
  fr: {
    title: 'À lire avant de payer',
    points: [
      'Votre lecture est vendue par Mehtta Nova FZCO, IFZA Free Zone, Dubaï, EAU (licence commerciale n° 92937).',
      'Les lectures NAKSH369 (astrologie, numérologie, tarot et chiromancie) sont un guide de réflexion personnelle. Ce ne sont pas des prédictions, et aucun résultat n’est garanti.',
      'Nous ne prédisons ni la mort ni la durée de vie, ni les résultats de jeux d’argent ou de paris, ni rien qui concerne les drogues, ni les actions et la bourse.',
      'Une lecture n’est pas un conseil sur des questions juridiques, financières, médicales ou pénales. Pour cela, consultez un professionnel qualifié. Vos décisions vous appartiennent.',
      'Dans la mesure permise par la loi, la responsabilité totale de Mehtta Nova FZCO, des sociétés de son groupe, de ses partenaires et de ses fournisseurs pour une lecture est limitée au prix que vous avez payé. Rien ici ne limite les droits que la loi vous accorde et qui ne peuvent être exclus.',
      'Ni Mehtta Nova FZCO ni ses propriétaires, dirigeants ou employés ne garantissent personnellement une lecture ou une prédiction.',
      'Dans la mesure permise par la loi, toute réclamation ne peut être dirigée que contre Mehtta Nova FZCO, et non contre ses propriétaires, dirigeants ou employés à titre personnel.',
      'Vous acceptez d’indemniser Mehtta Nova FZCO pour toute réclamation ou perte causée par des informations fausses que vous nous donnez, ou par l’utilisation des données d’une autre personne sans son consentement.',
      'Remboursement : si vous n’êtes pas satisfait, écrivez-nous sur WhatsApp dans les 7 jours suivant la réception de votre lecture pour un remboursement complet, sans question. Nous remboursons sur votre moyen de paiement d’origine sous 48 heures.',
      'Confidentialité : nous utilisons vos données de naissance et votre numéro de mobile uniquement pour préparer votre lecture et vous contacter à son sujet. Nous ne les vendons ni ne les partageons jamais, et nous les supprimons à votre demande sur WhatsApp.',
      'Cet avis est régi par les lois des Émirats arabes unis telles qu’appliquées à Dubaï, et les tribunaux de Dubaï sont compétents, sauf lorsque la loi de votre pays vous permet d’y introduire une réclamation.',
      'Cet avis est proposé en plusieurs langues. En cas de différence, la version anglaise prévaut.',
    ],
    accept: 'J’ai lu, j’accepte et j’approuve cet avis, les Conditions générales, l’Avertissement juridique et la Politique de confidentialité, et j’accepte l’utilisation de mes données comme indiqué.',
    needed: 'Veuillez lire et accepter l’avis avant de payer.',
  },
  de: {
    title: 'Bitte vor dem Bezahlen lesen',
    points: [
      'Ihre Deutung wird von der Mehtta Nova FZCO, IFZA Free Zone, Dubai, VAE (Handelslizenz Nr. 92937) verkauft.',
      'NAKSH369-Deutungen (Astrologie, Numerologie, Tarot und Handlesen) sind eine Orientierung zur persönlichen Reflexion. Sie sind keine Vorhersagen, und kein Ergebnis ist garantiert.',
      'Wir sagen weder Tod noch Lebensdauer voraus, keine Glücksspiel- oder Wettergebnisse, nichts zu Drogen und nichts zu Aktien oder zur Börse.',
      'Eine Deutung ist keine Beratung in rechtlichen, finanziellen, medizinischen oder strafrechtlichen Fragen. Wenden Sie sich dafür an qualifizierte Fachleute. Ihre Entscheidungen treffen Sie selbst.',
      'Soweit gesetzlich zulässig, ist die Gesamthaftung der Mehtta Nova FZCO, ihrer Gruppengesellschaften, Partner und Lieferanten für eine Deutung auf den dafür gezahlten Betrag begrenzt. Gesetzliche Rechte, die nicht ausgeschlossen werden können, bleiben unberührt.',
      'Weder die Mehtta Nova FZCO noch ihre Eigentümer, Geschäftsführer oder Mitarbeitenden garantieren persönlich für eine Deutung oder Vorhersage.',
      'Soweit gesetzlich zulässig, können Ansprüche nur gegen die Mehtta Nova FZCO geltend gemacht werden, nicht persönlich gegen ihre Eigentümer, Geschäftsführer oder Mitarbeitenden.',
      'Sie stellen die Mehtta Nova FZCO von Ansprüchen und Schäden frei, die durch falsche Angaben von Ihnen oder durch die Nutzung der Daten einer anderen Person ohne deren Zustimmung entstehen.',
      'Rückerstattung: Wenn Sie nicht zufrieden sind, schreiben Sie uns innerhalb von 7 Tagen nach Erhalt Ihrer Deutung auf WhatsApp und erhalten den vollen Betrag zurück, ohne Rückfragen. Wir erstatten innerhalb von 48 Stunden auf Ihr ursprüngliches Zahlungsmittel.',
      'Datenschutz: Wir verwenden Ihre Geburtsdaten und Ihre Handynummer nur, um Ihre Deutung zu erstellen und Sie dazu zu kontaktieren. Wir verkaufen oder teilen sie nie und löschen sie, wenn Sie uns auf WhatsApp darum bitten.',
      'Dieser Hinweis unterliegt dem Recht der Vereinigten Arabischen Emirate, wie es in Dubai angewendet wird, und zuständig sind die Gerichte in Dubai, außer soweit das Recht Ihres Landes Ihnen erlaubt, dort zu klagen.',
      'Dieser Hinweis wird in mehreren Sprachen angeboten. Bei Abweichungen gilt die englische Fassung.',
    ],
    accept: 'Ich habe diesen Hinweis, die Allgemeinen Geschäftsbedingungen, den rechtlichen Haftungsausschluss und die Datenschutzerklärung gelesen, stimme ihnen zu und akzeptiere sie, und ich stimme der beschriebenen Verwendung meiner Daten zu.',
    needed: 'Bitte lesen und akzeptieren Sie den Hinweis vor dem Bezahlen.',
  },
};

/** Version of the policy pages a visitor accepts. Change it whenever the terms, privacy policy or disclaimer change. */
export const CONSENT_VERSION = '21 Dec 2026';

/** One line for WhatsApp messages and records: what was accepted, which version, and when. */
export function consentLine(at: string) {
  return `Terms and Conditions, Legal Disclaimer and Privacy Policy (version ${CONSENT_VERSION}): read, agreed to and accepted on naksh369.com at ${at}`;
}

export function nowUtc() { return new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC'; }

const READ_FULL: Record<DLang, string> = { en: 'Read in full:', hi: 'पूरा पढ़ें:', ar: 'اقرأ النص الكامل:', es: 'Texto completo:', fr: 'Texte complet :', de: 'Vollständiger Text:' };

/** Links to the full policy pages (English, which governs). */
export function PolicyLinks({ lang = 'en' }: { lang?: DLang }) {
  const a = { color: 'var(--saff-deep)', textDecoration: 'underline', marginInlineEnd: '12px' } as const;
  return (
    <div style={{ fontFamily: 'var(--f-sans)', fontSize: '12px', color: 'var(--warm-mid)', marginTop: '8px' }}>
      {READ_FULL[lang]}{' '}
      <span dir="ltr"><a href="/terms" target="_blank" rel="noopener" style={a}>Terms and Conditions</a><a href="/disclaimer" target="_blank" rel="noopener" style={a}>Legal Disclaimer</a><a href="/privacy" target="_blank" rel="noopener" style={a}>Privacy Policy</a></span>
    </div>
  );
}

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
      <PolicyLinks lang={lang} />
    </div>
  );
}
