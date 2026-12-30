/* NAKSH369 homepage behaviour (from the Gemini design, 21 Dec 2026). */
(function () {

    // =========================================================================
    // GROUNDED DATA & STATE
    // =========================================================================
    const CURRENCIES = {
      USD: { symbol: 'US$', rate: 1, label: 'USD ($)', decisionReviewExact: 410 },
      AED: { symbol: 'AED ', rate: 3.66, label: 'AED (د.إ)', decisionReviewExact: 1500 },
      INR: { symbol: 'US$', rate: 1, label: 'INR (₹)', decisionReviewExact: 410, inr: true },
      GBP: { symbol: '£', rate: 0.78, label: 'GBP (£)', decisionReviewExact: 320 },
      EUR: { symbol: '€', rate: 0.92, label: 'EUR (€)', decisionReviewExact: 380 },
      SGD: { symbol: 'S$', rate: 1.29, label: 'SGD (S$)', decisionReviewExact: 530 },
      AUD: { symbol: 'A$', rate: 1.54, label: 'AUD (A$)', decisionReviewExact: 630 }
    };

    const LANGUAGES = {
      en: {
        cta: 'Book Free Fit Call',
        headline: 'Make your biggest decisions <span class="gold-gradient-text italic">at the right time</span> — with a strategy and a guide beside you.',
        notice: ''
      },
      hi: {
        cta: 'फ्री 20-मिनट फिट कॉल बुक करें',
        headline: 'अपने सबसे बड़े निर्णय <span class="gold-gradient-text italic">सही समय पर</span> लें — और AI से कार्य को सरल बनाएं।',
        notice: 'हिन्दी में सीधे सत्र उपलब्ध हैं (Native Hindi sessions available with Himanshou Mehtta).'
      },
      ar: {
        cta: 'احجز مكالمة مجانية (20 دقيقة)',
        headline: 'اتخذ أهم قراراتك <span class="gold-gradient-text italic">في الوقت المناسب</span> — باستراتيجية ومرشد إلى جانبك.',
        notice: 'Arabic sessions are conducted with live translation support alongside English/Hindi.'
      },
      es: {
        cta: 'Reserva llamada gratuita (20 min)',
        headline: 'Toma tus decisiones más importantes <span class="gold-gradient-text italic">en el momento adecuado</span> — con una estrategia y un guía a tu lado.',
        notice: 'Spanish sessions are supported with live translation alongside English/Hindi.'
      },
      fr: {
        cta: 'Réserver un appel gratuit (20 min)',
        headline: 'Prenez vos grandes décisions <span class="gold-gradient-text italic">au bon moment</span> — avec une stratégie et un guide à vos côtés.',
        notice: 'French sessions are supported with live translation alongside English/Hindi.'
      },
      de: {
        cta: 'Kostenloses 20-Min-Gespräch buchen',
        headline: 'Treffen Sie Ihre wichtigsten Entscheidungen <span class="gold-gradient-text italic">zur richtigen Zeit</span> — mit einer Strategie und einem Begleiter an Ihrer Seite.',
        notice: 'German sessions are supported with live translation alongside English/Hindi.'
      }
    };

    const READING_ASK = { USD: 'US$2.49', AED: 'AED 9', INR: '₹199', GBP: '£1.99', EUR: '€2.29', SGD: 'S$3.29', AUD: 'A$3.99' };
    const READING_BP = { USD: 'US$18.99', AED: 'AED 69', INR: '₹1,499', GBP: '£14.99', EUR: '€17.99', SGD: 'S$24.99', AUD: 'A$28.99' };
    const OFFER_EXACT = { 'decision-review': { AED: 750, USD: 205, GBP: 160, EUR: 190, SGD: 265, AUD: 315 }, 'founder-monthly': { AED: 4500, USD: 1250, GBP: 950, EUR: 1150, SGD: 1600, AUD: 1900 }, 'leadership-90': { AED: 7500, USD: 2050, GBP: 1575, EUR: 1900, SGD: 2650, AUD: 3150 }, 'founder-annual': { AED: 48000, USD: 13100, GBP: 10100, EUR: 12200, SGD: 17000, AUD: 20200 }, 'couples-family': { AED: 12500, USD: 3400, GBP: 2650, EUR: 3150, SGD: 4400, AUD: 5250 } };
    const ADVISORY_OFFERS = [
      {
        id: 'decision-review',
        badge: 'Start Here',
        title: 'Free 20-Min Fit Call',
        usdBase: 205,
        free: true,
        unit: '20 minutes',
        featured: false,
        bullets: [
          'A 20-minute video call on your decision or goal',
          'A clear answer on whether the Growth Blueprint fits, and your next step',
          'No cost and no obligation'
        ]
      },
      {
        id: 'leadership-90',
        badge: 'The programme',
        title: 'Growth Blueprint',
        usdBase: 2050,
        unit: '90 days',
        featured: true,
        bullets: [
          'For founders whose every big deal still depends on them',
          'Week 1: your Growth Map, with the decision in front of you, the best launch window, one fix to your sales funnel and one task to automate',
          '12 weekly one-to-one video sessions on the five-step MOMENT method',
          'A written action note after every session, and WhatsApp check-ins between sessions',
          'Reviews at day 30 and day 90, so the plan is checked against results',
          'Vedic timing as an optional lens, never a prediction'
        ]
      },
      {
        id: 'founder-annual',
        badge: 'By invitation',
        title: 'Founder Annual Advisory',
        usdBase: 13100,
        monthlyUsd: 1250,
        unit: '/ year',
        featured: false,
        bullets: [
          'For founders who have completed the Growth Blueprint',
          'Monthly 60-minute executive advisory call',
          'Launch dates, contract signing windows & venture name checks',
          'Priority WhatsApp access + optional AI ops guidance'
        ]
      },
    ];

    const CLIENT_USE_CASES = [
      {
        id: 'jewellery-concierge',
        vertical: 'jewellery',
        verticalLabel: 'Diamond & Jewellery',
        tier: 'Quick win',
        title: 'AI WhatsApp Catalogue & GIA/IGI Cert Concierge',
        problem: 'High-intent buyers message on WhatsApp after hours asking for carat, clarity, gold-rate quotes, and certificate copies—slow replies lose sales.',
        workflow: ['Client messages WhatsApp', 'AI reads live inventory sheet & GIA/IGI PDFs', 'Sends tailored options + books showroom viewing'],
        value: 'Instant 24/7 response in English, Hindi & Arabic; recovers after-hours high-ticket enquiries.'
      },
      {
        id: 'jewellery-vip',
        vertical: 'jewellery',
        verticalLabel: 'Diamond & Jewellery',
        tier: 'Core system',
        title: 'VIP Occasion & Gold-Rate Alert Engine',
        problem: 'Repeat revenue from past jewellery buyers is left on the table because staff forget anniversaries, festivals, and favourable price dips.',
        workflow: ['CRM tracks purchase dates & preferences', 'AI sends a personalised WhatsApp note before each occasion', 'Salesperson receives warm reply alert'],
        value: 'Drives repeat showroom visits without generic spam blasts.'
      },
      {
        id: 'realestate-lead',
        vertical: 'realestate',
        verticalLabel: 'Real Estate',
        tier: 'Quick win',
        title: '24/7 Multilingual Lead Qualification & Viewing Bot',
        problem: 'Dubai & global property portals generate floods of raw leads; brokers waste hours chasing unqualified enquiries while serious buyers go cold.',
        workflow: ['Portal / ad lead arrives', 'AI qualifies budget, timeline & preferred area in EN/AR/HI', 'Auto-books a viewing slot and logs a clean brief in the CRM'],
        value: 'Every lead gets a fast first reply; agents spend their time on buyers who are ready.'
      },
      {
        id: 'realestate-milestone',
        vertical: 'realestate',
        verticalLabel: 'Real Estate',
        tier: 'Core system',
        title: 'Payment-Milestone & Document Chase Agent',
        problem: 'Post-sale teams manually chase KYC docs, booking forms, and instalment milestones across dozens of WhatsApp threads and emails.',
        workflow: ['Milestone date approaches in tracker', 'AI sends a polite, branded WhatsApp and email reminder', 'Flags overdue items to finance director'],
        value: 'Less manual chasing for your team, and a clear list of what is overdue.'
      },
      {
        id: 'wellness-booking',
        vertical: 'wellness',
        verticalLabel: 'Salons & Fitness',
        tier: 'Quick win',
        title: 'WhatsApp Booking, Rescheduling & No-Show Guard',
        problem: 'Reception desks miss bookings during peak hours, and last-minute no-shows leave empty chairs and slots.',
        workflow: ['Client texts desired service/class', 'AI checks calendar & confirms slot', 'Sends 24h & 2h WhatsApp reminders + waitlist backfill'],
        value: 'Fills empty chairs/slots automatically and frees front-desk staff.'
      },
      {
        id: 'wellness-winback',
        vertical: 'wellness',
        verticalLabel: 'Salons & Fitness',
        tier: 'Core system',
        title: 'Dormant Member Win-Back & Google Review Flywheel',
        problem: 'Clients visit once and drift away; happy regulars rarely leave Google reviews unless nudged at the exact right moment.',
        workflow: ['Post-visit trigger (2h after session)', 'AI asks for quick feedback → routes 5-star to Google Review', 'Re-engages clients inactive for 45+ days'],
        value: 'Compounds local search visibility and boosts recurring retention.'
      },
      {
        id: 'sme-kpi',
        vertical: 'sme',
        verticalLabel: 'Founders & SMEs',
        tier: 'Core system',
        title: 'Executive Morning KPI & Cashflow Digest',
        problem: 'Founders spend hours every Monday pulling numbers from accounting software, CRMs, and WhatsApp updates to see where the business stands.',
        workflow: ['Scheduled 7:30am data sync (Sheets/CRM/Finance)', 'AI synthesises cashflow, pipeline & bottlenecks', 'Delivers 1-page WhatsApp/email executive brief'],
        value: 'Gives founders board-ready visibility in 2 minutes every morning.'
      },
      {
        id: 'sme-ops',
        vertical: 'sme',
        verticalLabel: 'Founders & SMEs',
        tier: 'Scale',
        title: 'Automated Invoice Triage & Support Ticket Routing',
        problem: 'Growing service teams drown in repetitive vendor PDFs, status queries, and manual data entry—creating bottlenecks before scaling headcount.',
        workflow: ['Email/WhatsApp invoice or ticket arrives', 'AI extracts line items, validates PO & classifies urgency', 'Updates tracker & drafts response for 1-click approval'],
        value: 'Draws on Himanshou’s experience scaling a 500-person outsourcing business: more throughput without hiring at the same pace.'
      }
    ];

        CLIENT_USE_CASES.push({
        id: 'restaurant-reservations', vertical: 'restaurant', verticalLabel: 'Restaurants & Cafés', tier: 'Quick win',
        title: 'WhatsApp Reservations, Reminders & Review Requests',
        problem: 'Busy floors miss reservation messages, no-shows leave tables empty, and happy guests rarely leave a review unless asked at the right moment.',
        workflow: ['Guest messages WhatsApp for a table', 'AI checks availability, confirms and sends a reminder before the booking', 'After the visit, asks for feedback and points happy guests to Google reviews'],
        value: 'Fewer missed bookings and empty tables, and a steady flow of reviews, without adding front-of-house work.'
      }, {
        id: 'restaurant-opening', vertical: 'restaurant', verticalLabel: 'Restaurants & Cafés', tier: 'Core system',
        title: 'Opening or Relaunch Countdown & Regulars Club',
        problem: 'Openings, relaunches and new branches need weeks of supplier, staff and guest follow-up, usually tracked by hand.',
        workflow: ['Opening date and checklist set in a shared tracker', 'AI sends the team daily reminders of what is due', 'Regular guests get a launch invitation and a return offer on WhatsApp'],
        value: 'An opening that runs to plan, and regulars who hear about it first.'
      });

    const INTERNAL_USE_CASES = [
      {
        id: 'naksh-free-chart',
        verticalLabel: 'Lead Funnel · /free-chart',
        tier: 'Priority #1',
        title: 'Free Birth Chart → Automated Qualification & Routing',
        problem: 'Visitors who request a free birth chart have vastly different needs—some want a ₹1,499 reading, while others are Dubai founders who need the Growth Blueprint.',
        workflow: ['User submits birth details on /free-chart', 'AI scores intent (executive decision vs. personal reading)', 'Routes to either /readings checkout or 20-min Fit Call'],
        value: 'Monetises entry-level traffic automatically while protecting Himanshou’s calendar for high-ticket advisory.'
      },
      {
        id: 'naksh-concierge',
        verticalLabel: 'Booking & Support · 6 Languages',
        tier: 'Priority #2',
        title: 'Multilingual 24/7 WhatsApp & Time Zone Concierge',
        problem: 'Manual WhatsApp back-and-forth across Dubai, Singapore, Australia, London and US time zones slows down booking conversion.',
        workflow: ['Prospect taps Book Fit Call', 'AI replies in EN/HI/AR/ES/FR/DE, quotes fee in local currency', 'Proposes slots in the client’s time zone + sends calendar invite'],
        value: 'Eliminates manual scheduling friction across all 5 global markets.'
      },
      {
        id: 'naksh-decision-note',
        verticalLabel: 'Delivery Co-Pilot · 1-Page Note',
        tier: 'Priority #3',
        title: 'KP Chart + Transcript → Same-Day 1-Page Decision Note',
        problem: 'Writing a polished, same-day written note after every session takes substantial founder hours.',
        workflow: ['Session transcript + KP timing dates uploaded', 'AI drafts structured NAKSH369 1-page decision note', 'Himanshou reviews, refines & sends in 10 minutes'],
        value: 'Himanshou still writes the judgement; the drafting takes far less of his time.'
      },
      {
        id: 'naksh-accountability',
        verticalLabel: 'Retention · 90-Day & Annual',
        tier: 'Priority #4',
        title: 'Post-Session Timing Alerts & Activation Stack™ Nudges',
        problem: 'The Growth Blueprint includes WhatsApp check-ins between sessions, plus Activation Stack™ reminders, and tracking them by hand does not scale.',
        workflow: ['Key launch/signing dates & Stack levers saved', 'Automated WhatsApp check-in fires 7 days before key window', 'Client replies feed directly to Himanshou’s prep brief'],
        value: 'Turns one-off sessions into sticky multi-quarter advisory relationships.'
      },
      {
        id: 'naksh-content',
        verticalLabel: 'Authority · LinkedIn & YouTube',
        tier: 'Priority #5',
        title: 'Thought-Leadership Content Engine (Timing + AI)',
        problem: 'Consistent publishing across LinkedIn, YouTube (@HimanshouMehtta-y5r), and Instagram (@naksh3692026) competes with client delivery.',
        workflow: ['Weekly 5-min voice note from Himanshou', 'AI drafts LinkedIn carousel, YouTube outline & IG hooks', 'Scheduled after 1-click founder approval'],
        value: 'Builds inbound authority across both Executive Advisory and AI Consultancy.'
      }
    ];

    const ACTIVATION_STACKS = {
      stabilisation: {
        title: 'Stabilisation Stack',
        subtitle: 'For calm and focus through a big transition, a time of uncertainty or building a foundation.',
        desc: 'Designed when your chart signals heightened volatility or heavy decision load. Focuses on grounding routines, risk containment, and calm reflection before committing capital or making irreversible moves.',
        levers: ['Mantra: Daily grounding cadence', 'Yoga: A calm, focused daily reset', 'Colour: Stabilising workspace palette', 'AI Support: Weekly reflection check-in']
      },
      acceleration: {
        title: 'Acceleration Stack',
        subtitle: 'For favourable expansion windows, launches, and leadership step-ups.',
        desc: 'Built for periods when timing supports decisive forward momentum—aligning launch dates, venture naming, stakeholder outreach, and focused execution habits.',
        levers: ['Timing: Peak signing & launch dates', 'Seva: Purpose-aligned giving', 'Gemstone: Focused elemental support', 'AI Support: Milestone & launch countdown alerts']
      },
      karmic: {
        title: 'Karmic Release Stack',
        subtitle: 'For closing repeated patterns, legacy friction, or stagnant chapters.',
        desc: 'Supports clean closure of recurring professional or personal loops so you enter your next cycle without carrying unresolved commitments or misalignment.',
        levers: ['Seva: Structured release practice', 'Mantra: Clarity & detachment focus', 'Colour & Space: Environmental reset', 'AI Support: 30-day habit accountability nudges']
      }
    };

        const FAQS = [
      { q: "Who is NAKSH369 for?", a: "Founders, sales leaders, CXOs and senior professionals who face a defining decision and don’t want to make it alone. We start with one group: founders whose business can’t grow because every major deal still depends on them. Himanshou also helps with career moves, reinvention after 40 and big personal decisions." },
      { q: "What problem do you solve?", a: "Professionals and founders face their biggest decisions alone, with plenty of advice but no one who understands both their business and their timing. NAKSH369 gives you a clear method, the right timing and someone beside you until the decision is made." },
      { q: "Who is Himanshou Mehtta, and why trust him with a big decision?", a: "Himanshou is a Life & Growth Strategist. He spent a decade building services businesses for global technology companies and leading major transformation deals for large banks, earned President’s Club twice and led a 30-person team as a Director. As a founder, he grew his own company from zero to 500 people in 18 months. He builds AI automation himself, and he is a student of Vedic astrology in his second year of formal study." },
      { q: "How is this different from an astrologer, a coach or a consultant?", a: "A coach brings mindset and accountability, but few have closed a big deal or built a team. An astrologer reads timing, but rarely understands the business behind the question. A consultant brings strategy, but ignores timing and your well-being. Himanshou brings all three, adds hands-on AI know-how, and works through his own MOMENT Method, so you leave with a decision and a plan, not just a reading." },
      { q: "What is the MOMENT Method?", a: "Himanshou’s five-step way to turn a decision into action:<br>1. Define the real decision and what is at stake.<br>2. Separate the evidence, the assumptions and the emotions.<br>3. Compare your options and their trade-offs.<br>4. Choose one practical next action, with a deadline.<br>5. Revisit the decision after 30 and 90 days, and learn from the result." },
      { q: "What is the Growth Blueprint, and what does it cost?", a: "The Growth Blueprint is a 90-day programme for founders, focused on complex deals, sales leadership, AI and execution. It includes 12 weekly one-to-one sessions and costs AED 7,500. The scope and fee are confirmed in writing after the free fit call, before anything is booked." },
      { q: "Do you help businesses with AI automation?", a: "Yes. AI automation is planned inside the Growth Blueprint, for businesses with recurring work and real staff costs: property management and real estate, IT services and consulting, recruitment and staffing, and salons, gyms and restaurants with three or more locations. The aim is less admin, faster replies to customers, better sales conversion and more time for the founder. <a class=\"underline text-goldLight\" href=\"/ai-automation\">See use cases by industry</a>." },
      { q: "What return can AI automation give, and is it guaranteed?", a: "For the example firms on our AI automation page, the estimate is roughly 65 to 107 hours a month, worth about AED 2,600 to 4,280 a month in Dubai at conservative wage rates. These are illustrations, not promises. We measure one week of your real workload, pilot for two weeks and compare, so you see your own numbers. <a class=\"underline text-goldLight\" href=\"/ai-automation#roi\">Estimate your time back</a>." },
      { q: "Will Himanshou do the work for me?", a: "No, and that is by design. He strategises and hand-holds. You lead the change. He sets out the plan, the timing and the next steps with you, then stays beside you while you and your team carry them out. AI automation is the exception: he builds those workflows himself, or works alongside your developers." },
      { q: "What will I leave with?", a: "A decision, a plan with dates and someone holding you to it. Each engagement starts with a short written note for your situation. For a founder, that’s a Growth Map: the best launch window, one fix to your sales funnel and one task to automate." },
      { q: "What role does Vedic astrology play? Do I need to believe in it?", a: "Vedic astrology is an optional lens on timing: it adds when to act to the question of what to do. It is guidance for reflection, never a prediction, and no outcome is guaranteed. You don’t need to believe in it, because the plan is written in plain business language and is useful either way." },
      { q: "What is the Life Map Reading?", a: "A personal reading for clarity on where you are and what this period of life favours: a 9-page personal report with your Activation Stack, on WhatsApp within 24 hours, for ₹1,499 (about US$18.99). To talk it through, a 30-minute session with a NAKSH369 astrologer is AED 199. It suits people who want clarity first, before any bigger programme." },
      { q: "How do I start?", a: "Book a free 20-minute fit call, at no cost. You talk through the decision in front of you, Himanshou checks honestly whether NAKSH369 is the right fit, and you leave with a clear next step, with no obligation. He keeps these calls for people ready to act within 90 days. If it isn’t the right time, the free MOMENT Discovery gives you three actions for this week." },
      { q: "Is my information private?", a: "Yes. Your decisions and your details stay confidential. We use them only to prepare your sessions and contact you about them, we never sell or share them, and we delete them when you ask." },
      { q: "I live outside India. How do sessions, time zones and languages work?", a: "Every session is an online video call at a time that suits your time zone, wherever you are. Sessions are in English or Hindi, with translation support for Arabic, Spanish, French and German. NAKSH369 is run from Dubai." },
      { q: "How do I pay?", a: "Prices show in your currency. Today you can pay by the UAE QR code to Mehtta Nova FZCO in Dubai, or by UPI in India. Card payment for other countries is not open yet, so if neither works for you, message us on WhatsApp before you book." },
      { q: "What will you never do?", a: "We never predict death or lifespan, shares or the stock market, gambling, elections or anything to do with drugs. A session is not legal, financial, medical or investment advice, and Himanshou is not a doctor, therapist or financial adviser." }
    ];

    const LEGAL_SECTIONS = {
      advisory: {
        title: 'Advisory Scope, Non-Prediction & Regulated-Profession Disclaimers',
        blocks: [
          {
            heading: 'What a Reading Is, and Is Not',
            body: 'NAKSH369® is operated by Mehtta Nova FZCO (IFZA, Dubai, Trade Licence No. 92937). Readings use Vedic astrology (the KP system), numerology, tarot and palmistry for personal reflection and decision-framing. They are never fortune-telling or supernatural prediction, and no outcome is guaranteed. Himanshou is an astrologer, not a doctor. The binding text is in our <a class="underline" href="/terms">Terms</a>, <a class="underline" href="/disclaimer">Disclaimer</a>, <a class="underline" href="/privacy">Privacy Policy</a>, <a class="underline" href="/refund-policy">Refund Policy</a> and <a class="underline" href="/cancellation-policy">Cancellation Policy</a>.'
          },
          {
            heading: 'Not Regulated Legal, Medical, Psychological, Tax, or Financial Advice',
            body: 'Nothing discussed in sessions, written decision notes, or Personal Readings constitutes regulated financial, investment, tax, legal, medical, or mental-health advice. Mehtta Nova FZCO is not licensed by or registered with the UAE DFSA/SCA, India SEBI, UK FCA, US SEC/FINRA, Singapore MAS, or Australia ASIC. Always consult a licensed professional before executing legal, medical, or financial decisions.'
          },
          {
            heading: 'Voluntary Lifestyle Levers & Anti-Superstition Boundary',
            body: 'The Five Activation Levers (Mantra, Yoga, Gemstone, Seva, Colour) and the Activation Stack™ are optional cultural, philosophical, and mindfulness practices. They are never prescribed as medical cures, health treatments, coerced remedies, or supernatural interventions. Services are strictly restricted to adults aged 18 and older.'
          }
        ]
      },
      ai: {
        title: 'AI Automation Consultancy, Human-in-the-Loop & ROI Estimator Terms',
        blocks: [
          {
            heading: 'Illustrative ROI & No Earnings / Savings Guarantee',
            body: 'The interactive ROI calculator on this website generates illustrative mathematical projections solely from user-entered assumptions. Actual hours saved, conversion lifts, or cost reductions depend on your team’s adoption, data quality, and market conditions. No specific financial return, revenue increase, or operational outcome is guaranteed (aligned with UAE Consumer Protection Law and international advertising standards including US FTC guidelines).'
          },
          {
            heading: 'Human-in-the-Loop Governance & Client Responsibility',
            body: 'AI workflows, WhatsApp concierges, and drafting co-pilots recommended by Mehtta Nova FZCO are decision-support tools. Clients retain full responsibility for reviewing AI-generated outputs, ensuring lawful customer opt-ins under the telemarketing and privacy rules that apply to them, and preventing automated systems from making unverified legal, medical, or financial commitments.'
          },
          {
            heading: 'Third-Party Platforms & Cyber Risk Scope',
            body: 'Integrations relying on third-party platforms (such as WhatsApp/Meta, Google Workspace, CRMs, or LLM API providers) remain subject to those vendors’ uptime, pricing, and acceptable-use policies. Formal AI implementation engagements are governed by a separate written Statement of Work (SOW) and Data Processing Addendum (DPA).'
          }
        ]
      },
      privacy: {
        title: 'Data Protection & Cross-Border Privacy Notice',
        blocks: [
          {
            heading: 'UAE PDPL (Federal Decree-Law No. 45 of 2021) & India DPDP Act, 2023',
            body: 'Mehtta Nova FZCO collects personal information (such as your name, contact details, time zone, birth data, or business workflow notes) strictly on the basis of your explicit, affirmative opt-in consent and solely for delivering the requested consultation or service. Your personal data is never sold or used for unsolicited third-party marketing.'
          },
          {
            heading: 'Your Statutory Data Rights (UAE, India, UK GDPR, Singapore PDPA, Australia Privacy Act)',
            body: 'Subject to applicable law, you have the right to: (a) access a summary of personal data held about you; (b) request correction or updating of inaccurate data; (c) withdraw consent and request erasure of your records (except where retention is legally mandated for tax/accounting); and (d) restrict or object to automated processing.'
          },
          {
            heading: 'Cross-Border Processing, Security & Deletion Requests',
            body: 'Because NAKSH369® serves clients globally from Dubai, UAE, data may be processed across secure cloud infrastructure with encryption and access controls. To exercise access, correction, withdrawal, or erasure rights, message WhatsApp +91 83559 04017 (or your designated privacy contact once configured) with “Data Privacy Request” in the opening line.'
          }
        ]
      },
      consumer: {
        title: 'Consumer Rights, Transparent Pricing, Refunds & Governing Law',
        blocks: [
          {
            heading: 'Clear Pricing',
            body: 'Fees, what each engagement includes and the company you pay (Mehtta Nova FZCO) are shown before you pay.'
          },
          {
            heading: 'Refund, Cancellation & Rescheduling Policy',
            body: 'The initial 20-minute fit call is free with zero obligation. Personal readings carry a 7-day refund policy, as stated on the Readings page. For bespoke Private Advisory and AI Consultancy engagements, cancellation, rescheduling, and milestone refund terms are confirmed in writing prior to commencement.'
          },
          {
            heading: 'Limitation of Liability & Non-Waivable Statutory Rights',
            body: 'To the maximum extent permitted by applicable law, Mehtta Nova FZCO’s aggregate liability arising out of any paid engagement shall not exceed the fees actually paid by the client for that specific engagement, and Mehtta Nova FZCO shall not be liable for indirect or consequential losses. Nothing in these disclaimers excludes or limits any non-waivable statutory consumer rights under UAE Consumer Protection Law, the UK Consumer Rights Act 2015, the Indian Consumer Protection Act 2019, or the Australian Consumer Law.'
          },
          {
            heading: 'Governing Law & Jurisdiction',
            body: 'These terms and any dispute arising from use of www.naksh369.com are governed by the federal laws of the United Arab Emirates as applicable in the Emirate of Dubai (IFZA), without prejudice to mandatory consumer protection laws in the client’s jurisdiction of residence.'
          }
        ]
      }
    };

    let state = {
      view: 'advisory',
      currency: 'USD',
      language: 'en',
      aiMode: 'client',
      vertical: 'all',
      activeStack: 'stabilisation',
      legalTab: 'advisory',
      expandedUseCases: {}
    };

    // =========================================================================
    // HELPERS
    // =========================================================================
    function formatMoney(usdAmount, isDecisionReview = false) {
      const c = CURRENCIES[state.currency];
      let val;
      if (isDecisionReview && c.decisionReviewExact) {
        val = c.decisionReviewExact;
      } else {
        val = Math.round((usdAmount * c.rate) / 10) * 10;
      }
      return `${c.symbol}${val.toLocaleString('en-US')}`;
    }

    function showToast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.classList.remove('hidden');
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(() => t.classList.add('hidden'), 2800);
    }

    // =========================================================================
    // RENDERERS
    // =========================================================================
    function renderView() {
      document.querySelectorAll('.view-panel').forEach(el => el.classList.remove('active'));
      const target = document.getElementById(`view-${state.view}`);
      if (target) target.classList.add('active');

      document.querySelectorAll('.nav-view-btn').forEach(btn => {
        const isActive = btn.dataset.view === state.view;
        btn.classList.toggle('tab-pill-active', isActive);
        btn.classList.toggle('tab-pill-inactive', !isActive);
      });

      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderLanguage() {
      const lang = LANGUAGES[state.language] || LANGUAGES.en;
      document.getElementById('navCtaLabel').textContent = lang.cta;
      document.getElementById('heroPrimaryCta').textContent = lang.cta;
      document.getElementById('heroHeadline').innerHTML = lang.headline;
      const notice = document.getElementById('languageNotice');
      if (lang.notice) {
        notice.textContent = lang.notice;
        notice.classList.remove('hidden');
      } else {
        notice.classList.add('hidden');
      }
    }

    function renderAdvisoryOffers() {
      const c = CURRENCIES[state.currency];
      const curLabel = document.getElementById('activeCurrencyLabel');
      if (curLabel) curLabel.textContent = state.currency === 'INR' ? 'US$ (advisory fees are in US$ for India)' : c.label;
      const grid = document.getElementById('advisoryOffersGrid');
      // The homepage now shows two paths (24 Dec 2026), so the offer grid may not be on the page.
      if (grid) grid.innerHTML = ADVISORY_OFFERS.map(offer => {
        const cur = state.currency === 'INR' ? 'USD' : state.currency; const ex = OFFER_EXACT[offer.id]; const priceStr = (offer.prefix || '') + (ex ? CURRENCIES[cur].symbol + ex[cur].toLocaleString('en-US') : formatMoney(offer.usdBase, offer.id === 'decision-review'));
        const priceHtml = offer.free ? 'Free' : priceStr;
        const bookLabel = offer.free ? `${offer.title} (free)` : `${offer.title} (${priceStr})`;
        const subPrice = offer.monthlyUsd ? `a year, or ${CURRENCIES[cur].symbol + OFFER_EXACT['founder-monthly'][cur].toLocaleString('en-US')} a month` : offer.unit;
        const borderClass = offer.featured ? 'border-gold shadow-xl shadow-gold/10 bg-charcoal' : 'border-white/10 bg-charcoal/75';
        return `
          <div class="rounded-2xl p-6 border ${borderClass} flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="text-[11px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full ${offer.featured ? 'bg-gold text-ivory' : 'bg-white/10 text-goldLight'}">${offer.badge}</span>
              </div>
              <h3 class="font-editorial text-2xl font-semibold text-ivory">${offer.title}</h3>
              <div class="mt-3 flex items-baseline gap-2">
                <span class="font-editorial text-3xl sm:text-4xl font-semibold text-goldLight">${priceHtml}</span>
                <span class="text-xs text-ivorySoft/80">${subPrice}</span>
              </div>
              <ul class="mt-5 space-y-2.5 text-xs text-ivorySoft">
                ${offer.bullets.map(b => `<li class="flex items-start gap-2"><span class="text-gold mt-0.5">•</span><span>${b}</span></li>`).join('')}
              </ul>
            </div>
            <button type="button" data-open-booking="${bookLabel}" class="mt-6 w-full py-2.5 rounded-full text-xs font-semibold transition ${offer.featured ? 'bg-gold hover:bg-goldDark text-ivory' : 'bg-obsidian hover:bg-gold hover:text-ivory text-ivory border border-gold/40'}">
              ${offer.free ? 'Apply for the free call' : (offer.id === 'founder-annual' ? 'Ask on your fit call' : 'Start with the free fit call')}
            </button>
          </div>
        `;
      }).join('');

      // Update readings prices too
      const featuredInr = 2499;
      const featuredUsd = 18.99;
      document.getElementById('featuredReadingPrice').textContent = state.currency === 'INR' ? '₹1,499' : (READING_BP[state.currency] || formatMoney(featuredUsd));
      document.getElementById('entryReadingPrice').textContent = READING_ASK[state.currency] || 'US$2.49';
    }

    function renderUseCases() {
      const grid = document.getElementById('useCasesGrid');
      const filterBar = document.getElementById('verticalFilterBar');
      const clientBtn = document.getElementById('modeClientBtn');
      const internalBtn = document.getElementById('modeInternalBtn');

      if (state.aiMode === 'client') {
        filterBar.classList.remove('hidden');
        clientBtn.className = 'px-5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-obsidian text-ivory transition';
        internalBtn.className = 'px-5 py-2 rounded-full text-xs sm:text-sm font-medium text-muted hover:text-ink transition';
      } else {
        filterBar.classList.add('hidden');
        internalBtn.className = 'px-5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-obsidian text-ivory transition';
        clientBtn.className = 'px-5 py-2 rounded-full text-xs sm:text-sm font-medium text-muted hover:text-ink transition';
      }

      document.querySelectorAll('.vertical-chip').forEach(chip => {
        const active = chip.dataset.vertical === state.vertical;
        chip.className = active
          ? 'vertical-chip px-4 py-1.5 rounded-full text-xs font-semibold bg-gold text-ivory transition'
          : 'vertical-chip px-4 py-1.5 rounded-full text-xs font-medium bg-white border border-sand text-ink hover:border-goldDark transition';
      });

      const items = state.aiMode === 'client'
        ? CLIENT_USE_CASES.filter(u => state.vertical === 'all' || u.vertical === state.vertical)
        : INTERNAL_USE_CASES;

      grid.innerHTML = items.map(item => {
        const isOpen = !!state.expandedUseCases[item.id];
        return `
          <div class="card-ivory rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-ivorySoft text-goldDark border border-sand">${item.verticalLabel}</span>
                <span class="text-[11px] font-medium text-muted">${item.tier}</span>
              </div>
              <h3 class="font-editorial text-2xl font-semibold text-ink">${item.title}</h3>
              <p class="text-xs sm:text-sm text-muted mt-2 leading-relaxed"><strong class="text-ink">Bottleneck:</strong> ${item.problem}</p>
              <p class="text-xs sm:text-sm text-ink mt-2.5 bg-ivorySoft/80 border border-sand rounded-xl p-3"><strong class="text-goldDark">Value Created:</strong> ${item.value}</p>

              ${isOpen ? `
                <div class="mt-4 pt-4 border-t border-sand">
                  <div class="text-[11px] uppercase tracking-wider font-semibold text-goldDark mb-2">Automation Architecture</div>
                  <div class="space-y-2">
                    ${item.workflow.map((step, idx) => `
                      <div class="flex items-center gap-2.5 text-xs text-ink">
                        <span class="w-5 h-5 rounded-full bg-obsidian text-goldLight flex items-center justify-center font-semibold text-[10px] shrink-0">${idx + 1}</span>
                        <span>${step}</span>
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : ''}
            </div>

            <div class="mt-5 pt-4 border-t border-sand flex items-center justify-between gap-2">
              <button type="button" data-toggle-blueprint="${item.id}" class="text-xs font-semibold text-goldDark hover:text-ink transition inline-flex items-center gap-1">
                ${isOpen ? 'Hide Workflow Steps' : 'Inspect Workflow Steps'}
              </button>
              <button type="button" data-open-booking="AI Automation: ${item.title}" class="text-xs font-semibold bg-obsidian hover:bg-slateDeep text-ivory px-3.5 py-2 rounded-full transition">
                Build This
              </button>
            </div>
          </div>
        `;
      }).join('');
    }

    function renderROI() {
      const team = Number(document.getElementById('roiTeamSize').value) || 1;
      const hrsWeek = Number(document.getElementById('roiHoursWeek').value) || 2;
      const rateUsd = Number(document.getElementById('roiHourlyRate').value) || 15;
      const capturePct = Number(document.getElementById('roiCapturePct').value) || 40;
      const c = CURRENCIES[state.currency];

      const displayRate = Math.round(rateUsd * c.rate);
      const monthlyHrs = Math.round(team * hrsWeek * 4.33 * (capturePct / 100));
      const annualVal = Math.round(monthlyHrs * 12 * displayRate);

      document.getElementById('roiTeamSizeVal').textContent = `${team} ${team === 1 ? 'person' : 'people'}`;
      document.getElementById('roiHoursWeekVal').textContent = `${hrsWeek} hrs/wk`;
      document.getElementById('roiHourlyRateVal').textContent = `${c.symbol}${displayRate.toLocaleString('en-US')} / hr`;
      document.getElementById('roiCapturePctVal').textContent = `${capturePct}%`;
      document.getElementById('roiCurrencyBadge').textContent = c.label;
      document.getElementById('roiMonthlyHoursOut').textContent = `${monthlyHrs.toLocaleString('en-US')} hrs`;
      document.getElementById('roiAnnualValueOut').textContent = `${c.symbol}${annualVal.toLocaleString('en-US')}`;

      const recTitle = document.getElementById('roiRecommendationOut');
      const recDetail = document.getElementById('roiRecDetailOut');
      if (monthlyHrs < 60) {
        recTitle.textContent = 'Quick-Win Automation Sprint (10–14 Days)';
        recDetail.textContent = 'Start with one high-leverage WhatsApp booking or lead-qualification agent to reclaim immediate founder hours.';
      } else if (monthlyHrs < 250) {
        recTitle.textContent = 'Core Workflow System (2–3 Connected Agents)';
        recDetail.textContent = 'Combine a multilingual WhatsApp concierge, CRM follow-up agent, and an automated morning KPI brief.';
      } else {
        recTitle.textContent = 'Full Operations & AI Transformation Retainer';
        recDetail.textContent = 'End-to-end BPO-grade process redesign across lead intake, invoice triage, support routing, and executive dashboards.';
      }
    }

    function renderStack() {
      const s = ACTIVATION_STACKS[state.activeStack];
      document.querySelectorAll('.stack-btn').forEach(btn => {
        const active = btn.dataset.stack === state.activeStack;
        btn.className = active
          ? 'stack-btn px-4 py-2 rounded-full text-xs font-semibold bg-gold text-ivory transition'
          : 'stack-btn px-4 py-2 rounded-full text-xs font-medium bg-charcoal text-ivorySoft border border-white/15 hover:border-gold transition';
      });
      document.getElementById('stackDetailBox').innerHTML = `
        <div class="grid md:grid-cols-12 gap-6 items-center">
          <div class="md:col-span-7 space-y-2">
            <h4 class="font-editorial text-2xl sm:text-3xl font-semibold text-goldLight">${s.title}</h4>
            <div class="text-xs uppercase tracking-wider text-ivorySoft/80">${s.subtitle}</div>
            <p class="text-sm text-ivorySoft leading-relaxed pt-1">${s.desc}</p>
          </div>
          <div class="md:col-span-5 grid grid-cols-1 gap-2">
            ${s.levers.map(l => `<div class="bg-obsidian/80 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-ivory">${l}</div>`).join('')}
          </div>
        </div>
      `;
    }

    function renderFaqs() {
      const container = document.getElementById('faqContainer');
      container.innerHTML = FAQS.map((f, i) => `
        <div class="bg-charcoal border border-white/10 rounded-2xl overflow-hidden">
          <button type="button" data-faq-idx="${i}" class="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-white/5 transition">
            <span class="text-sm font-medium text-ivory">${f.q}</span>
            <span class="text-gold text-lg leading-none faq-icon" id="faq-icon-${i}">+</span>
          </button>
          <div id="faq-body-${i}" class="hidden px-5 pb-4 text-xs sm:text-sm text-ivorySoft leading-relaxed border-t border-white/5 pt-3">
            ${f.a}
          </div>
        </div>
      `).join('');
    }

    // =========================================================================
    // MODAL & EVENTS
    // =========================================================================
    function openBookingModal(trackLabel) {
      // Fit calls for advisory and readings go to the one application form; AI automation and general enquiries stay on WhatsApp.
      if (!/^AI Automation|^General Enquiry/.test(trackLabel || '')) { window.location.href = '/apply'; return; }
      const modal = document.getElementById('bookingModal');
      document.getElementById('bookTrack').value = trackLabel || 'Executive Advisory — 20-Min Fit Call';
      document.getElementById('bookingConfirmation').classList.add('hidden');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeBookingModal() {
      const modal = document.getElementById('bookingModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function renderLegalModal() {
      const sec = LEGAL_SECTIONS[state.legalTab] || LEGAL_SECTIONS.advisory;
      document.querySelectorAll('.legal-tab-btn').forEach(btn => {
        const active = btn.dataset.legalTab === state.legalTab;
        btn.className = active
          ? 'legal-tab-btn px-3.5 py-1.5 rounded-full text-xs font-semibold bg-gold text-ivory transition'
          : 'legal-tab-btn px-3.5 py-1.5 rounded-full text-xs font-medium bg-obsidian text-ivorySoft border border-white/15 hover:border-gold transition';
      });
      document.getElementById('legalModalBody').innerHTML = `
        <h4 class="font-editorial text-2xl font-semibold text-goldLight">${sec.title}</h4>
        ${sec.blocks.map(b => `
          <div class="bg-obsidian/70 border border-white/10 rounded-2xl p-4">
            <div class="font-semibold text-ivory text-xs sm:text-sm mb-1.5">${b.heading}</div>
            <p class="text-xs text-ivorySoft leading-relaxed">${b.body}</p>
          </div>
        `).join('')}
      `;
    }

    function openLegalModal(tab) {
      state.legalTab = tab || 'advisory';
      renderLegalModal();
      const modal = document.getElementById('legalModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeLegalModal() {
      const modal = document.getElementById('legalModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    document.addEventListener('click', (e) => {
      const viewBtn = e.target.closest('[data-view]');
      if (viewBtn) {
        state.view = viewBtn.dataset.view;
        document.getElementById('mobileMenu').classList.add('hidden');
        renderView();
        return;
      }

      const legalBtn = e.target.closest('[data-open-legal]');
      if (legalBtn) {
        openLegalModal(legalBtn.dataset.openLegal);
        return;
      }

      const legalTabBtn = e.target.closest('[data-legal-tab]');
      if (legalTabBtn) {
        state.legalTab = legalTabBtn.dataset.legalTab;
        renderLegalModal();
        return;
      }

      const bookBtn = e.target.closest('[data-open-booking]');
      if (bookBtn) {
        openBookingModal(bookBtn.dataset.openBooking);
        return;
      }

      const vChip = e.target.closest('.vertical-chip');
      if (vChip) {
        state.vertical = vChip.dataset.vertical;
        renderUseCases();
        return;
      }

      const bpBtn = e.target.closest('[data-toggle-blueprint]');
      if (bpBtn) {
        const id = bpBtn.dataset.toggleBlueprint;
        state.expandedUseCases[id] = !state.expandedUseCases[id];
        renderUseCases();
        return;
      }

      const stackBtn = e.target.closest('.stack-btn');
      if (stackBtn) {
        state.activeStack = stackBtn.dataset.stack;
        renderStack();
        return;
      }

      const faqBtn = e.target.closest('[data-faq-idx]');
      if (faqBtn) {
        const idx = faqBtn.dataset.faqIdx;
        const body = document.getElementById(`faq-body-${idx}`);
        const icon = document.getElementById(`faq-icon-${idx}`);
        const hidden = body.classList.toggle('hidden');
        icon.textContent = hidden ? '+' : '−';
        return;
      }
    });

    document.getElementById('brandHomeBtn').addEventListener('click', () => {
      state.view = 'advisory';
      renderView();
    });

    document.getElementById('mobileMenuBtn').addEventListener('click', () => {
      document.getElementById('mobileMenu').classList.toggle('hidden');
    });

    document.getElementById('currencySelect').addEventListener('change', (e) => {
      state.currency = e.target.value;
      renderAdvisoryOffers();
      renderROI();
      showToast(`Prices updated to ${CURRENCIES[state.currency].label}`);
    });

    document.getElementById('languageSelect').addEventListener('change', (e) => {
      state.language = e.target.value;
      renderLanguage();
      showToast('Language preference updated');
    });

    document.getElementById('modeClientBtn').addEventListener('click', () => {
      state.aiMode = 'client';
      renderUseCases();
    });

    document.getElementById('modeInternalBtn').addEventListener('click', () => {
      state.aiMode = 'internal';
      renderUseCases();
    });

    ['roiTeamSize', 'roiHoursWeek', 'roiHourlyRate', 'roiCapturePct'].forEach(id => {
      document.getElementById(id).addEventListener('input', renderROI);
    });

    document.getElementById('closeBookingModal').addEventListener('click', closeBookingModal);
    document.getElementById('bookingModal').addEventListener('click', (e) => {
      if (e.target.id === 'bookingModal') closeBookingModal();
    });
    document.getElementById('closeLegalModal').addEventListener('click', closeLegalModal);
    document.getElementById('ackLegalModalBtn').addEventListener('click', closeLegalModal);
    document.getElementById('legalModal').addEventListener('click', (e) => {
      if (e.target.id === 'legalModal') closeLegalModal();
    });

    document.getElementById('bookingForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const track = document.getElementById('bookTrack').value.trim();
      const name = document.getElementById('bookName').value.trim();
      const market = document.getElementById('bookMarket').value;
      const slot = document.getElementById('bookSlot').value;
      const context = document.getElementById('bookContext').value.trim();

      const brief = [
        `Hello Himanshou / NAKSH369® Team,`,
        `Name: ${name}`,
        `Track: ${track}`,
        `Market / Time zone: ${market}`,
        `Preferred Slot: ${slot}`,
        `Currency / Language: ${state.currency} / ${state.language.toUpperCase()}`,
        `Goal: ${context}`,
        `18+. Terms and Conditions, Legal Disclaimer and Privacy Policy (version 21 Dec 2026): read, agreed to and accepted on naksh369.com at ${new Date().toISOString().slice(0,16).replace('T',' ')} UTC`
      ].join('\n');

      document.getElementById('bookingBriefText').textContent = brief;
      document.getElementById('whatsappSendLink').href = `https://wa.me/918355904017?text=${encodeURIComponent(brief)}`;
      document.getElementById('bookingConfirmation').classList.remove('hidden');
      showToast('Structured intake brief generated');
    });

    document.getElementById('copyBriefBtn').addEventListener('click', () => {
      const text = document.getElementById('bookingBriefText').textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast('Brief copied to clipboard')).catch(() => fallbackCopy(text));
      } else {
        fallbackCopy(text);
      }
    });

    function fallbackCopy(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); showToast('Brief copied to clipboard'); } catch (_) {}
      document.body.removeChild(ta);
    }

    // Initial render
    renderLanguage();
    renderAdvisoryOffers();
    renderUseCases();
    renderROI();
    renderStack();
    renderFaqs();
    (function icons(n) {
      if (window.lucide && typeof window.lucide.createIcons === 'function') { window.lucide.createIcons(); }
      else if (n < 60) { setTimeout(function () { icons(n + 1); }, 150); }
    })(0);
  
})();
