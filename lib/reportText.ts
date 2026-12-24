// Wording for the free NAKSH369 Moment Report.
// DRAFT for Himanshou's review (24 Dec 2026). Nothing here goes live until he approves it.
// The report never calculates anything itself: every placement and date comes from NAKSH369's own KP engine.
// Rules for this text: no guarantees; no health, death, legal or financial predictions;
// no fear wording; none of the banned wellness phrases; the reader is always "you".

export const PLANET: Record<string, { theme: string; lean: string; care: string }> = {
  Sun: { theme: 'visibility, authority and a clear sense of purpose', lean: 'step forward, take ownership and let your work carry your name', care: 'pride can make it hard to ask for help, so keep two or three people who can tell you the truth' },
  Moon: { theme: 'feelings, home, the people close to you and your public reputation', lean: 'look after your routines and the relationships that steady you', care: 'moods can swing your decisions, so sleep on anything big' },
  Mars: { theme: 'energy, courage, competition and getting things built', lean: 'start the hard thing, set deadlines and move your body', care: 'haste and sharp words cost more than they seem to in the moment' },
  Mercury: { theme: 'learning, communication, trade and clever problem-solving', lean: 'write, sell, negotiate, learn a new skill and tidy your systems', care: 'scattering your attention across too many small things' },
  Jupiter: { theme: 'growth, wisdom, mentors, teaching and good counsel', lean: 'learn from someone ahead of you, teach what you know and widen your circle', care: 'saying yes to too much because everything looks promising' },
  Venus: { theme: 'relationships, comfort, beauty, creativity and the good things in life', lean: 'invest in partnerships, your craft and the quality of your surroundings', care: 'comfort can quietly replace ambition, so keep one stretching goal in view' },
  Saturn: { theme: 'discipline, responsibility, patience and building things that last', lean: 'commit to the slow, structured work and keep your promises small and kept', care: 'carrying everything alone and mistaking delay for failure' },
  Rahu: { theme: 'ambition, the unfamiliar, technology, foreign links and sudden openings', lean: 'try the new path, the new market or the new tool with a clear plan', care: 'restlessness and shortcuts, so check the facts before you leap' },
  Ketu: { theme: 'reflection, deep focus, intuition and inner growth', lean: 'simplify, finish what is open and give time to study or spiritual practice', care: 'withdrawing from people who would gladly help you' },
};

export const LAGNA: Record<string, string> = {
  Aries: 'You meet the world head on. People notice your drive and your readiness to go first, and you do your best work when there is something to win or build.',
  Taurus: 'You meet the world steadily. People trust your calm, your taste and your loyalty, and you build things that last.',
  Gemini: 'You meet the world with curiosity. People enjoy your wit and your quick mind, and you connect ideas and people with ease.',
  Cancer: 'You meet the world with care. People feel looked after around you, and you read a room before anyone speaks.',
  Leo: 'You meet the world with warmth and presence. People look to you to lead and to lift the mood, and you shine when your work is seen.',
  Virgo: 'You meet the world with precision. People rely on your judgement and your eye for what needs fixing, and you turn chaos into order.',
  Libra: 'You meet the world with grace and fairness. People value your sense of balance and your gift for bringing others together.',
  Scorpio: 'You meet the world with depth and intensity. People sense your focus and your loyalty, and you see what others miss.',
  Sagittarius: 'You meet the world with optimism and a love of meaning. People are drawn to your honesty and your big-picture view.',
  Capricorn: 'You meet the world with ambition and a long view. People respect your discipline and your quiet authority, and you get better with time.',
  Aquarius: 'You meet the world as an original thinker. People notice your ideas, your fairness and your interest in the bigger system.',
  Pisces: 'You meet the world with sensitivity and imagination. People feel understood by you, and your intuition is often ahead of the facts.',
};

export const MOON_SIGN: Record<string, string> = {
  Aries: 'Your mind settles when you are moving and have a clear challenge in front of you.',
  Taurus: 'Your mind settles with routine, good food, nature and people you can count on.',
  Gemini: 'Your mind settles when you can talk things through and keep learning.',
  Cancer: 'Your mind settles at home, with family and with a sense of belonging.',
  Leo: 'Your mind settles when you feel appreciated and can express yourself freely.',
  Virgo: 'Your mind settles when things are in order and you are being useful.',
  Libra: 'Your mind settles in harmony, with beauty around you and fairness in your relationships.',
  Scorpio: 'Your mind settles with privacy, trust and conversations that go below the surface.',
  Sagittarius: 'Your mind settles with freedom, travel, learning and a cause you believe in.',
  Capricorn: 'Your mind settles when you have a plan and can see progress towards it.',
  Aquarius: 'Your mind settles with space to think, good friends and work that improves things for others.',
  Pisces: 'Your mind settles with quiet, music, prayer or meditation, and time near water.',
};

export const NAKSHATRA: Record<string, string> = {
  Ashwini: 'Ashwini, the swift healers: quick to act, quick to help, at your best at the start of things.',
  Bharani: 'Bharani, the bearer: strong willed, able to carry heavy responsibility and see it through.',
  Krittika: 'Krittika, the blade of fire: sharp, honest and protective of what is right.',
  Rohini: 'Rohini, the growing one: creative, magnetic and drawn to beauty and abundance.',
  Mrigashira: 'Mrigashira, the seeker: curious, gentle and always searching for the next answer.',
  Ardra: 'Ardra, the storm: intense, inventive and gifted at reinventing yourself.',
  Punarvasu: 'Punarvasu, the return of light: hopeful, generous and good at starting again.',
  Pushya: 'Pushya, the nourisher: caring, dependable and at your best when you are supporting others to grow.',
  Ashlesha: 'Ashlesha, the coiled one: perceptive, strategic and hard to fool.',
  Magha: 'Magha, the throne: dignified, rooted in family and tradition, born to lead.',
  'Purva Phalguni': 'Purva Phalguni, the rest after work: warm, creative and good at enjoying life.',
  'Uttara Phalguni': 'Uttara Phalguni, the patron: loyal, helpful and good at keeping agreements.',
  Hasta: 'Hasta, the hand: skilled, practical and clever with your hands and your words.',
  Chitra: 'Chitra, the bright jewel: artistic, stylish and a builder of beautiful things.',
  Swati: 'Swati, the young shoot in the wind: independent, adaptable and good at business.',
  Vishakha: 'Vishakha, the forked branch: goal-driven and patient until the goal is reached.',
  Anuradha: 'Anuradha, the friend: devoted, cooperative and successful through partnerships.',
  Jyeshtha: 'Jyeshtha, the eldest: protective, capable and comfortable with responsibility.',
  Mula: 'Mula, the root: a seeker of truth who gets to the bottom of things.',
  'Purva Ashadha': 'Purva Ashadha, the undefeated: confident, persuasive and hard to discourage.',
  'Uttara Ashadha': 'Uttara Ashadha, the final victory: principled, steady and built for lasting success.',
  Shravana: 'Shravana, the listener: wise, a good learner and a trusted adviser.',
  Dhanishta: 'Dhanishta, the drum: rhythmic, ambitious and generous with what you gain.',
  Shatabhisha: 'Shatabhisha, the hundred healers: independent, private and drawn to research and solutions.',
  'Purva Bhadrapada': 'Purva Bhadrapada, the fire of transformation: idealistic, intense and capable of big change.',
  'Uttara Bhadrapada': 'Uttara Bhadrapada, the deep waters: calm, wise and steady under pressure.',
  Revati: 'Revati, the guide on the journey: kind, intuitive and protective of others on their way.',
};

// What each house stands for, used to explain KP cusp sub lord significations.
export const HOUSE: Record<number, string> = {
  1: 'yourself and your own initiative',
  2: 'family, your voice and what you build up over time',
  3: 'courage, communication and your own efforts',
  4: 'home, inner peace and your roots',
  5: 'creativity, learning and joy',
  6: 'daily work, service and healthy competition',
  7: 'partners, clients and agreements',
  8: 'change, research and what is hidden',
  9: 'mentors, higher learning and long journeys',
  10: 'career, standing and your public role',
  11: 'networks, goals and wishes fulfilled',
  12: 'rest, distant lands and letting go',
};

// Plain-language strengths each planet brings, positive only.
export const GIFT: Record<string, string> = {
  Sun: 'confidence, leadership and a name people remember',
  Moon: 'emotional intelligence, care for people and goodwill from the public',
  Mars: 'drive, courage and the energy to get things done',
  Mercury: 'a quick mind, clear communication and good business sense',
  Jupiter: 'wisdom, sound judgement and the support of mentors',
  Venus: 'charm, taste, creativity and warm relationships',
  Saturn: 'patience, discipline and the ability to build things that last',
  Rahu: 'bold ambition, comfort with new ideas and links abroad',
  Ketu: 'deep focus, intuition and quiet expertise',
};

// Life areas in the free report. houses = the KP houses read for the area; cusp = the cusp whose sub lord
// gives the area's main strength. Positive only. No guarantees, no amounts, no medical, legal or money predictions.
export interface Area { id: string; title: string; houses: number[]; cusp: number; line: string; act: string }
export const AREAS: Area[] = [
  { id: 'career', title: 'Career', houses: [2, 6, 10, 11], cusp: 10, line: 'You grow best in a role where people can see the value you add, and your reputation builds steadily with each thing you deliver.', act: 'step up, take on a bigger role or make a career move you have been planning' },
  { id: 'professional', title: 'Professional life', houses: [3, 6, 10], cusp: 6, line: 'Colleagues and clients come to rely on you, and your skills sharpen every time you take on something new.', act: 'learn a new skill, lead a project or build your professional network' },
  { id: 'business', title: 'Business', houses: [7, 10, 11], cusp: 7, line: 'You have a good eye for opportunity and for the people worth building something with.', act: 'start or grow a venture, sign up partners and widen your market' },
  { id: 'wealth', title: 'Wealth and resources', houses: [2, 6, 11], cusp: 2, line: 'Steady effort and good planning help you build a secure base over time.', act: 'plan, save and build the base you want for your family' },
  { id: 'marriage', title: 'Marriage and partnership', houses: [2, 7, 11], cusp: 7, line: 'You bring loyalty and warmth to your closest relationship, and you value a partner who is also a friend.', act: 'deepen your relationship, make shared plans or welcome a new partnership into your life' },
  { id: 'family', title: 'Family', houses: [2, 4, 11], cusp: 4, line: 'Family is a source of strength for you, and you are often the one who holds people together.', act: 'spend time with family, settle a home plan or celebrate together' },
  { id: 'education', title: 'Education and learning', houses: [4, 9, 11], cusp: 9, line: 'You learn well when the subject has meaning for you, and good teachers tend to find you.', act: 'study, take a course or earn a qualification' },
  { id: 'happiness', title: 'Happiness and peace of mind', houses: [4, 5, 11], cusp: 5, line: 'Joy comes to you through creativity, the people you love and time that is truly your own.', act: 'make time for what you enjoy and for the people who lift you' },
  { id: 'health', title: 'Health and well-being', houses: [1, 5, 11], cusp: 1, line: 'Your energy is at its best with a steady routine, good rest and time outdoors.', act: 'build healthy habits, a fitness routine and a calmer pace' },
];

// NAKSH369 communication standard (Himanshou, 24 Dec 2026): his exact line for less favourable timing.
export const LESS_FAVOURABLE = 'This may be a better period for preparation and reflection. Consider taking the next step once you feel ready.';

export const GOLDEN = {
  title: 'Your golden period',
  houses: [2, 10, 11],
  line: (lord: string, from: string, to: string, a: number, b: number) => `The ${lord} from ${from} to ${to}, from about age ${a} to ${b}, is the stretch your chart lights up most for growth, recognition and reaching your goals.`,
  act: 'It is a good time to act on the plans that matter most to you.',
  none: `${LESS_FAVOURABLE} A full reading maps your strongest years one by one.`,
};

export const WINDOW = {
  now: (lord: string, to: string, act: string) => `The ${lord} you are in now, until ${to}, is a favourable time to ${act}.`,
  next: (lord: string, from: string, age: number, act: string) => `The ${lord} from ${from}, when you will be about ${age}, is a favourable time to ${act}.`,
  none: LESS_FAVOURABLE,
};

export const NUMBER: Record<number, string> = {
  1: 'The Leader: independent, pioneering, driven',
  2: 'The Diplomat: cooperative, sensitive, harmonious',
  3: 'The Creator: expressive, social, imaginative',
  4: 'The Builder: practical, disciplined, reliable',
  5: 'The Explorer: adventurous, freedom-loving, adaptable',
  6: 'The Nurturer: caring, responsible, family-oriented',
  7: 'The Seeker: introspective, analytical, spiritual',
  8: 'The Achiever: ambitious, authoritative, focused on results',
  9: 'The Humanitarian: compassionate, idealistic, universal',
};

export const LETTER = {
  opening: (first: string) => `Dear ${first},`,
  intro: 'Thank you for sharing your birth details with me. This report is put together from your birth chart by NAKSH369’s own chart engine, using the notes I work from in my readings. It looks at the strengths your chart shows in each part of your life, and at the times that favour them. Read it as a guide for reflection and planning, not a fixed forecast.',
  freeWill: 'Your chart shows tendencies and timing. Your choices, your effort and the people around you shape what you make of them.',
  closing: 'If something here speaks to you, I would be glad to go deeper with you.',
  signOff: 'Himanshou Mehtta',
  title: 'Life & Growth Strategist · Student of Vedic Astrology',
};

export const CTA = {
  lifeMapTitle: 'Life Map Reading',
  lifeMap: 'A 9-page personal report on your life year by year, with an action plan, on WhatsApp within 24 hours. I check your birth time first, so the timing is as close as it can be.',
  growthTitle: 'Growth Blueprint · for founders and leaders',
  growth: 'If a big decision or a business you carry is on your mind, the Growth Blueprint is my 90-day programme with 12 weekly one-to-one sessions. It starts with a free 20-minute fit call.',
};

export const DISCLAIMER = [
  'This report is for spiritual guidance, reflection and entertainment only. It is not a prediction of any fixed outcome, and it makes no guarantee.',
  'It is not medical, psychological, legal, financial, investment or immigration advice. Please speak to a qualified professional for those matters.',
  'NAKSH369 does not predict death, illness, accidents, gambling, lottery or share market outcomes, or legal and criminal matters.',
  'You remain free to make your own decisions, and you are responsible for them.',
  'NAKSH369 is a brand of Mehtta Nova FZCO, IFZA, Dubai, UAE.',
];

// ── Golden Life Map format (24 Dec 2026, from Himanshou's sample PDF). DRAFT for his review. ──

// "A message for you", keyed on the main life chapter (mahadasha) running now.
export const MESSAGE: Record<string, string> = {
  Sun: 'This chapter of your life asks you to step forward. The confidence you have built is ready to be seen, and the work you put your name to now can define the years ahead.',
  Moon: 'This chapter of your life is about the people and places that make you feel at home. Caring for what matters most to you is also what makes you strong.',
  Mars: 'This chapter of your life rewards courage. The plans you have carried for a while are ready to be started, one bold and practical step at a time.',
  Mercury: 'This chapter of your life belongs to learning and communication. What you know, and how clearly you share it, can open many new doors.',
  Jupiter: 'This chapter of your life is a season of growth and wisdom. The right teachers, mentors and opportunities tend to find you when you stay open to them.',
  Venus: 'This chapter of your life is about relationships, creativity and the good things in life. It invites you to build a life that feels as rewarding as it looks.',
  Saturn: 'This chapter of your life is about building something that lasts. Patient, steady effort now can lay a foundation you are proud of for years to come.',
  Rahu: 'This chapter of your life opens unfamiliar doors. New ideas, new places and new ways of working can take you further than the path you know.',
  Ketu: 'This chapter of your life invites depth and focus. Simplifying, finishing what matters and listening to your intuition can serve you beautifully.',
};

// "Your central theme", keyed on the rising sign (or the Moon sign when the birth time is not known).
export const THEME: Record<string, { headline: string; text: string }> = {
  Aries: { headline: 'Courage that leads the way', text: 'Your chart shows a natural pioneer. You are at your best when there is something new to start, a goal to win or people to lead into action.' },
  Taurus: { headline: 'Steady strength that lasts', text: 'Your chart shows patience, loyalty and a gift for building things of real value. What you grow slowly, you keep for a long time.' },
  Gemini: { headline: 'A mind that connects', text: 'Your chart shows curiosity and a gift for communication. You link ideas and people, and you keep learning all your life.' },
  Cancer: { headline: 'Care that builds trust', text: 'Your chart shows emotional intelligence and a deep sense of care. People feel safe with you, and that trust becomes your greatest strength.' },
  Leo: { headline: 'Warmth that inspires', text: 'Your chart shows a generous heart and a natural presence. When you lead with warmth, people want to follow and grow with you.' },
  Virgo: { headline: 'Skill that makes a difference', text: 'Your chart shows precision, judgement and a love of doing things well. Your care for detail turns good work into excellent work.' },
  Libra: { headline: 'Balance that brings people together', text: 'Your chart shows grace, fairness and a gift for partnership. You create harmony and help others find common ground.' },
  Scorpio: { headline: 'Depth that transforms', text: 'Your chart shows focus, loyalty and real insight. You see beneath the surface and have the strength to renew yourself again and again.' },
  Sagittarius: { headline: 'Vision with meaning', text: 'Your chart shows optimism, honesty and a love of learning. You are drawn to the big picture and to work that means something.' },
  Capricorn: { headline: 'Ambition that builds', text: 'Your chart shows discipline, a long view and quiet authority. You grow stronger with time, and your achievements stand on solid ground.' },
  Aquarius: { headline: 'Ideas that move the world', text: 'Your chart shows original thinking and a wish to improve things for everyone. Your ideas are often ahead of their time.' },
  Pisces: { headline: 'Intuition that guides', text: 'Your chart shows imagination, compassion and strong intuition. You understand people deeply and bring beauty and meaning into their lives.' },
};

export const CARDS = { lead: 'How you lead', heart: 'What your heart needs', gifts: 'Your natural gifts', purpose: 'Your life purpose' };

// Headline for a dated chapter in "Your golden opportunities".
export const CHAPTER_HEADLINE: Record<string, string> = {
  Sun: 'Step into visibility', Moon: 'Nurture what matters', Mars: 'Act with courage', Mercury: 'Share your voice', Jupiter: 'Wisdom, purpose and expansion',
  Venus: 'Create and connect', Saturn: 'Build your foundation', Rahu: 'Explore new horizons', Ketu: 'Focus and refine',
};

export const PAGES = {
  personal: { kicker: 'Your personal message', title: 'The strength within you', sub: 'A warm introduction to the story your Life Map invites you to explore.' },
  work: { kicker: 'Career and professional life', title: 'Lead with your strengths', sub: 'Two important themes: the direction of your career and the impact you create every day.' },
  money: { kicker: 'Business and wealth', title: 'Build value that lasts', sub: 'Growth is most meaningful when it serves your life and supports your choices.' },
  love: { kicker: 'Marriage and family', title: 'Make connection a priority', sub: 'A loving personal life grows through respect, shared effort and the little moments that build trust.' },
  joy: { kicker: 'Happiness and health', title: 'Make joy part of success', sub: 'Success can include peace, energy, connection and days that feel true to what matters.' },
  learn: { kicker: 'Education and personal growth', title: 'Your knowledge is an asset', sub: 'Learning is not confined to a classroom. What you learn can become a lasting contribution.' },
  golden: { kicker: 'Golden period', title: 'Your golden opportunities', sub: 'Each chapter of your chart invites its own kind of effort. Use the dates as positive planning themes, not predictions.' },
  next: { kicker: 'Your next moment', title: 'Make it meaningful', sub: 'A beautiful life is built one small intention, one conversation and one meaningful action at a time.' },
};

// Per area: a headline and one positive step. Lines and favourable windows come from AREAS and the chart.
export const AREA_EXTRA: Record<string, { headline: string; step: string; opener?: string }> = {
  career: { headline: 'A rewarding path ahead', step: 'Write down the three problems you solve better than anyone around you, and use that list in your next career conversation.' },
  professional: { headline: 'Become a trusted guide', step: 'Choose one thing you have learned this year and share it with a colleague or your team.' },
  business: { headline: 'Create something uniquely yours', step: 'Write one sentence on the problem your work or business solves, and test it with three people you trust.' },
  wealth: { headline: 'Create lasting security', step: 'Set one clear goal for the year ahead and review it each month, with a qualified adviser where you need one.' },
  marriage: { headline: 'Deepen meaningful connection', step: 'Set aside unhurried time this week for a genuine conversation or a thoughtful gesture of appreciation.' },
  family: { headline: 'Create memories that stay', step: 'Plan one family activity or quality conversation each week, with your attention fully present.' },
  education: { headline: 'Learn, apply and share', step: 'Protect a short block each week for learning, and one for applying or teaching what you learned.' },
  happiness: { headline: 'Find your own definition of joy', step: 'Choose one activity you love and give it a protected place in your week.' },
  health: { headline: 'Nurture your energy', step: 'Choose one simple routine you can keep, such as a daily walk, a regular bedtime or a calming practice.', opener: 'This section is about positive habits, not medical astrology. ' },
};

export const LEARNING_JOURNEY = { kicker: 'Your learning journey', title: 'From knowledge to contribution', steps: ['Learn: finish one topic that excites you.', 'Apply: turn it into one practical example.', 'Share: explain it in plain words to someone who can benefit.', 'Reflect: ask what helped and what could be better.'] };

export const GOLDEN_NOTE = { title: 'What “golden period” means', text: 'A positive theme to plan around. Timing is approximate, depends on your exact birth details, and does not guarantee any particular event, relationship or financial outcome.' };

export const INTENTION = (lean: string) => `Make the year ahead a time to ${lean}, while keeping success, relationships and inner contentment in balance.`;

export const NEXT_MOMENT = [
  { when: 'Next 30 days', title: 'Clarity', text: 'Choose one meaningful goal for your work or business, one activity that brings you joy and one way to be present with your loved ones.' },
  { when: 'Next 60 days', title: 'Connection', text: 'Share what you know with someone who benefits, try one small new idea and give quality time to the relationships that matter.' },
  { when: 'Next 90 days', title: 'Contribution', text: 'Look back at what brought you satisfaction and results. Celebrate small wins, build on the habits you enjoy and choose your next step.' },
];

export const QUOTE = '“Your moment is not something to wait for. It is yours to create.”';

export const ABOUT = 'About your Life Map: prepared from your birth details with traditional Vedic astrology by NAKSH369’s own chart engine. It offers positive prompts for reflection, not a forecast, and it is not medical, legal or financial advice. No outcome is guaranteed. Your decisions remain yours.';

// ── Paid Life Map Reading (9 pages, ₹1,499). DRAFT for Himanshou's review, 24 Dec 2026. ──

export const PAID_PAGES = {
  personal: { kicker: 'Your personal message', title: 'The strength within you', sub: 'Who you are at your best, and the chapter of life you are in now.' },
  question: { kicker: 'Your question and your best years', title: 'Where your chart points', sub: 'Your question, the part of life it touches, and the strongest windows for every area of your life.' },
  work: { kicker: 'Career, profession and business', title: 'Lead with your strengths', sub: 'How you grow at work, and the times that favour each step.' },
  home: { kicker: 'Wealth, marriage and family', title: 'Build what lasts', sub: 'Security, partnership and the people who matter most.' },
  joy: { kicker: 'Happiness, health and learning', title: 'Make joy part of success', sub: 'Peace of mind, energy and a life of learning.' },
  golden: { kicker: 'Golden period and the decade ahead', title: 'Your golden opportunities', sub: 'Every chapter of the next ten years, with your age at each step. Use the dates as planning themes, not predictions.' },
  year: { kicker: 'Your next twelve months', title: 'Your year, season by season', sub: 'The shorter periods running through the coming year, and your Activation Stack for this season.' },
  numbers: { kicker: 'Your numbers and next steps', title: 'Make it meaningful', sub: 'Your numerology for the years ahead, and how to keep the momentum going.' },
};

// Which life area a client's question touches, by keywords in the question.
export const QUESTION_KEYS: [string, string[]][] = [
  ['marriage', ['marriage', 'marry', 'married', 'partner', 'spouse', 'wife', 'husband', 'relationship', 'love', 'wedding', 'shaadi', 'shadi', 'vivah']],
  ['business', ['business', 'startup', 'start-up', 'venture', 'company', 'client', 'shop', 'restaurant', 'partnership', 'founder']],
  ['career', ['career', 'job', 'work', 'promotion', 'role', 'boss', 'office', 'interview', 'offer', 'naukri', 'switch', 'resign']],
  ['wealth', ['money', 'wealth', 'finance', 'financial', 'savings', 'property', 'house', 'home loan', 'income', 'salary', 'debt', 'investment']],
  ['education', ['study', 'studies', 'exam', 'education', 'course', 'degree', 'college', 'university', 'mba', 'school', 'learning']],
  ['family', ['family', 'child', 'children', 'son', 'daughter', 'parents', 'mother', 'father', 'baby', 'kids']],
  ['health', ['health', 'energy', 'fitness', 'stress', 'sleep', 'wellbeing', 'well-being']],
  ['happiness', ['happy', 'happiness', 'peace', 'purpose', 'meaning', 'joy', 'calm']],
];

export const QUESTION_TEXT = {
  none: 'You did not send a question with your order, so this page looks at the strongest windows across your whole life. If a question comes up, my AED 199 astrologer session can take it further.',
  intro: (area: string) => `Your question touches on ${area.toLowerCase()}. Here is what your chart shows for it.`,
  general: 'Your question touches several parts of life at once. The table below shows the strongest windows for each of them.',
};

// Activation Stack: simple, positive practices for the period running now (no remedies, no purchases).
export const ACTIVATION: Record<string, { daily: string; weekly: string; season: string }> = {
  Sun: { daily: 'Start the day with ten minutes of planning in morning light.', weekly: 'Take on one task where your name and judgement are visible.', season: 'Lead one project from start to finish and share the result.' },
  Moon: { daily: 'Keep a regular bedtime and a short evening reflection.', weekly: 'Call or meet one person who makes you feel at home.', season: 'Create one family or home ritual you can keep.' },
  Mars: { daily: 'Move your body for twenty minutes.', weekly: 'Set one deadline and meet it.', season: 'Start the bold project you have been putting off, in small steps.' },
  Mercury: { daily: 'Read or learn for fifteen minutes.', weekly: 'Write one clear note, post or proposal about what you know.', season: 'Learn one new skill and use it in your work.' },
  Jupiter: { daily: 'Note one thing you are grateful for and one thing you learned.', weekly: 'Spend an hour with a mentor, a teacher or a good book.', season: 'Teach or guide someone through what you know.' },
  Venus: { daily: 'Give a few minutes to something beautiful or creative.', weekly: 'Plan quality time with your partner or closest friend.', season: 'Improve one space you live or work in.' },
  Saturn: { daily: 'Do the one important task before anything else.', weekly: 'Review your commitments and keep only the ones you can honour.', season: 'Build one system or habit that can still serve you in five years.' },
  Rahu: { daily: 'Spend fifteen minutes exploring a new idea or tool.', weekly: 'Reach out to one new contact, market or community.', season: 'Test one new direction with a small, clear experiment.' },
  Ketu: { daily: 'Sit quietly for ten minutes.', weekly: 'Finish or let go of one open item.', season: 'Simplify your commitments and go deep on what matters most.' },
};

export const PERSONAL_YEAR: Record<number, string> = {
  1: 'a year of new beginnings and fresh starts',
  2: 'a year of patience, partnership and cooperation',
  3: 'a year of expression, creativity and connection',
  4: 'a year of building foundations and steady work',
  5: 'a year of change, travel and new experiences',
  6: 'a year of home, family and responsibility',
  7: 'a year of reflection, study and inner growth',
  8: 'a year of ambition, achievement and recognition',
  9: 'a year of completion, generosity and making room for what comes next',
};

export const PAID_CTA = {
  title: 'Keep the momentum going',
  session: 'If you would like to talk your Life Map through, a 30-minute session with a NAKSH369 astrologer is AED 199.',
  growth: 'If you lead a business or carry a big decision, the Growth Blueprint is my 90-day programme with 12 weekly one-to-one sessions. It starts with a free 20-minute fit call.',
};
