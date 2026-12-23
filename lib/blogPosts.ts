// NAKSH369 blog: long-form guides written in Himanshou Mehtta's voice, for search and AI answers.
// Each post opens with a short answer, then sections, an FAQ and related links.
// Rules for every post: no predictions or guaranteed outcomes, no fear, no medical, legal or
// financial advice, no invented clients, results or figures. Dates are checked against published sources.

export type BlogBlock = { h: string; p?: string[]; list?: string[]; after?: string[] };
export type BlogLink = { href: string; label: string };
export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  published: string; // ISO date
  updated: string;
  minutes: number;
  tags: string[];
  answer: string;
  blocks: BlogBlock[];
  faq: [string, string][];
  related: BlogLink[];
  cta: 'advisory' | 'readings' | 'chart';
};

export const BLOG_AUTHOR = {
  name: 'Himanshou Mehtta',
  url: 'https://www.naksh369.com/',
  bio: 'Himanshou Mehtta is a Life & Growth Strategist and the founder of NAKSH369, run from Dubai under Mehtta Nova FZCO. He has spent ten years building services businesses for global technology companies and has worked in London, Singapore, the USA and India. He is a student of Vedic astrology, in his second year of the Jyotirvid course at Jyotisha Bharati, Bharatiya Vidya Bhavan, Mumbai.',
  sameAs: ['https://www.instagram.com/naksh3692026', 'https://www.youtube.com/@HimanshouMehtta-y5r', 'https://x.com/himanshouMehtta'],
};

export const BLOG_NOTE = 'Astrology is a tool for reflection. Nothing on this page is a prediction or a guarantee, and it is not medical, legal, financial or investment advice. Your decisions remain your own.';

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'kp-vs-vedic-astrology',
    title: 'KP astrology vs Vedic astrology: what is the difference, and which should you use?',
    description: 'KP (Krishnamurti Paddhati) is a method inside Vedic astrology. Here is what it changes, why it needs an exact birth time, and when I use KP or Parashari reading.',
    published: '2026-12-22', updated: '2026-12-22', minutes: 7,
    tags: ['KP system', 'Vedic astrology', 'Method'],
    answer: 'KP (Krishnamurti Paddhati) is a system within Vedic astrology. Both use the sidereal zodiac, the 27 nakshatras and the Vimshottari dasha. KP adds two things: house cusps calculated by the Placidus method, and a division of every nakshatra into nine unequal parts, each ruled by a sub lord. Traditional Parashari reading is strong for the overall shape of a life. KP is built to answer a specific question, such as whether an event is promised and in which period. I use Parashari for the big picture and KP to check timing.',
    blocks: [
      { h: 'Where the two systems agree', p: [
        'Both systems work in the sidereal zodiac, which is fixed to the stars. Both use the same nine grahas, the same twelve signs and the same 27 nakshatras of 13 degrees 20 minutes each. Both time events with the Vimshottari dasha, the 120-year cycle of planetary periods that starts from the nakshatra of your Moon.',
        'So KP reads the same sky with a sharper set of rules. A KP astrologer and a Parashari astrologer will agree on where your planets are. They may disagree on how to judge a house.',
      ] },
      { h: 'What KP changes', list: [
        'House cusps: Parashari reading usually treats each sign as one house. KP uses the Placidus system, so a house can start in the middle of a sign and two houses can begin in the same sign.',
        'Star lord: in KP, a planet gives the results of the nakshatra lord it sits in, more than the results of the sign it sits in.',
        'Sub lord: each nakshatra is split into nine parts in the proportion of the dasha years. The lord of that part, the sub lord, decides whether a house can give its result. This is the heart of KP.',
        'Significators: KP lists, for each house, the planets that are its significators, in a fixed order of strength. A question is answered by checking the significators against the dasha you are running.',
        'Ruling planets: at the moment a question is judged, KP uses the planets ruling that moment as a check on the answer.',
      ] },
      { h: 'Why birth time matters more in KP', p: [
        'The ascendant moves about one degree every four minutes. In Parashari reading, a few minutes rarely change the sign of the ascendant. In KP, the sub lord of the ascendant and of each cusp can change within a few minutes, and the reading can change with it.',
        'This is why I check the birth time before any KP reading. If the time is uncertain, I say so, and I lean on the Parashari reading and the dasha until the time is confirmed. For questions where no reliable birth time exists, KP has its own method of horary astrology, where the person picks a number between 1 and 249.',
      ] },
      { h: 'When I use each', list: [
        'Parashari reading: temperament, the strengths and challenges of a chart, the themes of a long dasha period, and family or relationship questions where the whole picture matters.',
        'KP: a yes or no question with a clear event, such as a job change, a property purchase or a move abroad, and the question of which period is more supportive for it.',
        'Both together: big decisions. The Parashari reading shows whether the theme is strong in the chart. KP narrows down the timing.',
      ] },
      { h: 'How to tell whether a KP reading has been done properly', list: [
        'It shows the cusps and their sub lords, and names the significators it used.',
        'It names the dasha, antardasha and sub-period it is judging.',
        'It explains the reasoning in plain language, so you can follow it.',
        'It avoids fear and guarantees. A good reading gives you a frame for your decision. It does not make the decision for you.',
      ] },
    ],
    faq: [
      ['Is KP astrology more accurate than Vedic astrology?', 'No system of astrology has been shown to be more accurate in a scientific sense. KP is more precise in method, because it works with cusps and sub lords, but that precision depends on an exact birth time. With a doubtful birth time, a Parashari reading is often more reliable.'],
      ['Who created the KP system?', 'Professor K. S. Krishnamurti, an Indian astrologer, developed it in the twentieth century and set it out in his series of KP readers.'],
      ['Does KP use a different ayanamsa?', 'Yes. KP uses its own KP ayanamsa, which is very close to the Lahiri ayanamsa used in most Indian calendars. The difference is small, but it matters for sub lords.'],
      ['Can I get a KP reading without a birth time?', 'Yes, through KP horary (prashna). You choose a number between 1 and 249 while thinking of one clear question, and the chart is cast for that moment and number.'],
    ],
    related: [
      { href: '/blog/birth-time-abroad-daylight-saving-kundli', label: 'Born abroad or before 1955? How old time zones change your kundli' },
      { href: '/blog/mahadasha-explained', label: 'Mahadasha explained: how to read the period you are in' },
      { href: '/q/sade-sati-career', label: 'Does Sade Sati affect my career?' },
    ],
    cta: 'chart',
  },
  {
    slug: 'business-launch-date-muhurat-guide',
    title: 'How to choose a date to launch a business: a founder’s guide to muhurat',
    description: 'A practical guide to choosing a launch, opening or signing date with Vedic muhurat: the panchang, what tradition avoids, and how your own chart comes in.',
    published: '2026-12-22', updated: '2026-12-22', minutes: 8,
    tags: ['Muhurat', 'Founders', 'Business timing', 'UAE'],
    answer: 'In Vedic astrology, a good launch date comes from three checks. First, the panchang of the day: the tithi, nakshatra, weekday, yoga and karana. Second, the time of day: avoiding Rahu Kaal and using a supportive hora. Third, your own chart: the dasha you are running and how the day’s nakshatra relates to your birth Moon. Pick a window that also works for your business calendar. A muhurat supports a good plan. It does not replace one.',
    blocks: [
      { h: 'Start with the business calendar', p: [
        'Before I look at any panchang, I ask the founder for the real constraints. When is the licence expected? When does the lease start? When is the team ready, and when does the market buy? A muhurat that falls before the product is ready is of no use.',
        'So the first step is a window, usually two to six weeks wide, in which the launch is possible. Inside that window we look for the best day and hour.',
      ] },
      { h: 'The five limbs of the panchang', list: [
        'Tithi: the lunar day. Tradition avoids the Rikta tithis (the 4th, 9th and 14th) and the new moon (Amavasya) for beginnings.',
        'Nakshatra: the star the Moon is in. Nakshatras often chosen for new ventures include Ashwini, Rohini, Mrigashira, Pushya, Hasta, Chitra, Anuradha, the three Uttaras and Revati.',
        'Vara: the weekday. Wednesday, Thursday and Friday are commonly preferred for commerce. Tuesday and Saturday are usually avoided for openings.',
        'Yoga: a combination of the Sun and Moon. A few yogas, such as Vyatipata and Vaidhriti, are avoided.',
        'Karana: half a tithi. Vishti, also called Bhadra, is avoided for auspicious starts.',
      ] },
      { h: 'The time of day', p: [
        'Even on a good day, the hour matters. Rahu Kaal, about 90 minutes each day, is traditionally avoided for new beginnings. Within the rest of the day, the hora (planetary hour) can be matched to the purpose: Mercury for trade and contracts, Jupiter for advice and finance, Venus for hospitality, beauty and luxury.',
        'Both Rahu Kaal and hora depend on sunrise at the place of the launch. A Dubai opening must be calculated for Dubai, in Gulf Standard Time, even if the founder lives in Mumbai or London.',
      ] },
      { h: 'Your own chart', list: [
        'Tara bala: the day’s nakshatra counted from your birth nakshatra. Some counts are supportive and some are avoided.',
        'Chandra bala: the Moon’s sign on the day counted from your birth Moon sign.',
        'Dasha: the period you are running. If the period lord is linked to the houses of business (the 7th, 10th and 11th), the window is stronger for you.',
        'Partners: if there are two or three founders, I check the main decision-maker first, then make sure the date is not poor for the others.',
      ] },
      { h: 'Which moment counts as the launch?', p: [
        'Founders often ask this. In the UAE, the date on a trade licence is set by the licensing authority, so it is rarely yours to choose. What you can choose is the first act of trading: the first invoice, the opening of the doors, the signing of the main contract or the public announcement. I usually time the act that the founder sees as the true beginning.',
      ] },
      { h: 'A simple process you can follow', list: [
        'Write down the window in which the launch is possible.',
        'Remove the days with Rikta tithis, Amavasya, Vishti karana and eclipses.',
        'Keep the days with supportive nakshatras and weekdays.',
        'Check Tara bala and Chandra bala for the main founder.',
        'On the chosen day, avoid Rahu Kaal and pick a suitable hora for the place of the launch.',
        'Keep one back-up date in case the first one slips.',
      ] },
    ],
    faq: [
      ['Do I need a muhurat to register a company in the UAE?', 'No. Registration follows the licensing authority’s process and timeline. If you want to use a muhurat, apply it to an act you control, such as the first sale, the opening or the signing.'],
      ['Which time zone should the muhurat use?', 'The place where the act happens. For a Dubai opening, use Dubai sunrise and Gulf Standard Time (UTC+4). For an online launch, use the place where the founder makes the launch.'],
      ['What if the best date does not fit our plans?', 'Then choose the best date inside your real window. A muhurat works best as a choice among practical options, never as a reason to delay a launch that is ready.'],
      ['Can a muhurat guarantee success?', 'No. It is a traditional way of choosing a supportive time. Success depends on the product, the team, the market and the work.'],
    ],
    related: [
      { href: '/blog/rahu-kaal-hora-meeting-timing', label: 'Rahu Kaal and hora: picking the hour for a meeting or signing' },
      { href: '/blog/brand-name-numerology-check', label: 'How to check a business name with numerology' },
      { href: '/q/numerology-business-name-uae', label: 'Numerology for a business name in the UAE' },
    ],
    cta: 'advisory',
  },
  {
    slug: 'saturn-in-aries-2027',
    title: 'Saturn enters Aries on 3 June 2027: dates, Sade Sati changes and what to plan',
    description: 'Saturn moves into sidereal Aries on 3 June 2027, returns to Pisces in October and re-enters Aries in February 2028. The dates, the Moon signs affected and how to plan.',
    published: '2026-12-22', updated: '2026-12-22', minutes: 7,
    tags: ['Transits', 'Saturn', '2027', 'Sade Sati'],
    answer: 'In the sidereal zodiac used in Vedic astrology, Saturn moves from Pisces into Aries on 3 June 2027, early in the morning India time. It turns retrograde on 9 August, moves back into Pisces on 20 October 2027, turns direct on 24 December and re-enters Aries on 23 February 2028, where it stays until about 2030. Sade Sati begins for Taurus Moon signs, is at its middle phase for Aries and in its last phase for Pisces, and ends for Aquarius once Saturn settles in Aries. How it affects you depends on the houses Aries rules in your own chart.',
    blocks: [
      { h: 'The dates', list: [
        '3 June 2027: Saturn enters Aries (about 6:25 to 6:30 AM IST, depending on the source).',
        '9 August 2027: Saturn turns retrograde in Aries.',
        '20 October 2027: Saturn moves back into Pisces while retrograde.',
        '24 December 2027: Saturn turns direct in Pisces.',
        '23 February 2028: Saturn re-enters Aries and stays there until about 2030.',
      ], after: ['These dates are as published by several Indian panchang sources using the Lahiri ayanamsa. Times can differ by a few minutes between sources.'] },
      { h: 'Which Moon signs are affected', p: [
        'Sade Sati is the seven and a half years in which Saturn passes through the 12th, 1st and 2nd signs from your birth Moon. When Saturn moves into Aries:',
      ], list: [
        'Taurus Moon: Sade Sati begins, because Aries is the 12th sign from Taurus.',
        'Aries Moon: the middle phase begins, with Saturn over the Moon sign itself.',
        'Pisces Moon: the last phase begins, with Saturn in the 2nd sign.',
        'Aquarius Moon: Sade Sati ends. Because Saturn returns to Pisces from October 2027 to February 2028, it fully ends in February 2028.',
        'Capricorn and Virgo Moon: Saturn moves into the 4th and 8th signs from the Moon, the periods often called Kantaka and Ashtama Shani.',
        'Sagittarius and Leo Moon: those 4th and 8th sign periods end.',
      ] },
      { h: 'Saturn in Aries in classical texts', p: [
        'Classical texts call Aries the sign of Saturn’s debilitation. That does not make the transit bad for everyone. A debilitated planet can work very differently in individual charts, and Saturn’s own position at your birth, the house it rules for you and your dasha matter more than the sign alone.',
        'In my own reading, I treat Saturn transits as periods of structure, effort and responsibility in the area of life it touches. For a leader, that often means questions of discipline, delegation and long-term commitments.',
      ] },
      { h: 'How I read this transit for a client', list: [
        'Which house Aries is from the ascendant and from the Moon.',
        'Which houses Saturn rules in the chart, since it brings those themes with it.',
        'The dasha and antardasha running in 2027 and 2028.',
        'Saturn’s strength at birth, and in Ashtakavarga, the points Saturn has in Aries in your chart.',
      ] },
      { h: 'Planning around the back-and-forth', p: [
        'Because Saturn enters Aries, returns to Pisces and enters Aries again, the period from June 2027 to February 2028 is a transition. Some astrologers prefer to finalise long commitments, such as a long lease or a partnership, after February 2028 when the transit has settled. Others are comfortable acting in June. I look at the individual chart before suggesting either.',
        'If you are planning a move, a new role or a launch in 2027, the useful question is which months in your own chart are supportive for that specific step. Whether Saturn is good or bad in general tells you very little.',
      ] },
    ],
    faq: [
      ['When does Saturn enter Aries in 2027?', 'On 3 June 2027, in the early morning India time, in the sidereal zodiac with the Lahiri ayanamsa. It returns to Pisces on 20 October 2027 and re-enters Aries on 23 February 2028.'],
      ['Which signs start Sade Sati in 2027?', 'Taurus Moon signs, when Saturn enters Aries on 3 June 2027. It is the Moon sign, not the Sun sign, that counts in Vedic astrology.'],
      ['When does Sade Sati end for Aquarius?', 'It ends when Saturn leaves Pisces. Saturn leaves on 3 June 2027 but returns from 20 October 2027, so it ends fully when Saturn re-enters Aries on 23 February 2028.'],
      ['Is Saturn in Aries bad?', 'Not for everyone. Aries is the sign of Saturn’s debilitation in classical texts, but the result depends on your own chart, the houses involved and your dasha. Fear is not a useful way to plan.'],
      ['Is this the same in Western astrology?', 'No. Western astrology uses the tropical zodiac, in which Saturn entered Aries in 2025. Vedic astrology uses the sidereal zodiac, which is about 24 degrees behind.'],
    ],
    related: [
      { href: '/q/sade-sati-career', label: 'Does Sade Sati affect my career?' },
      { href: '/q/saturn-return-reading-singapore', label: 'Saturn return reading' },
      { href: '/blog/vedic-vs-western-astrology-sign', label: 'Why is my sign different in Vedic astrology?' },
    ],
    cta: 'advisory',
  },
  {
    slug: 'birth-time-abroad-daylight-saving-kundli',
    title: 'Born abroad or before 1955? How daylight saving and old time zones change your kundli',
    description: 'India War Time, Bombay Time, British double summer time and Singapore’s 1982 change can move your ascendant. How to enter your birth time correctly.',
    published: '2026-12-22', updated: '2026-12-22', minutes: 7,
    tags: ['Birth time', 'NRI', 'UK', 'Singapore', 'USA'],
    answer: 'Enter the time that was on the clock where you were born, and let the chart software apply that place’s historical time zone and daylight saving. Errors usually come from correcting the time by hand, or from old local times that some software misses: India War Time (one hour ahead of IST, from about September 1942 to 15 October 1945), Bombay Time (used until 1955), British double summer time in the war years and British Standard Time from 1968 to 1971. An error of one hour can change your ascendant and every house in the chart.',
    blocks: [
      { h: 'Why a few minutes matter', p: [
        'The ascendant moves through all twelve signs in about a day, so it changes sign roughly every two hours and moves about one degree every four minutes. The houses, the divisional charts such as the D9, and in the KP system the cusp sub lords all follow the ascendant.',
        'An error of an hour can therefore give you a different ascendant and a different set of houses. The planets barely move in an hour, except the Moon, which moves about half a degree. That is why a wrong birth time often produces a reading that feels almost right but not quite.',
      ] },
      { h: 'The rule: enter clock time', p: [
        'Enter the time as it was written on the birth certificate or hospital record, which is the clock time at that place. Good chart software then looks up the time zone and daylight saving for that date and place.',
        'Problems start when someone has already converted the time, to IST or to GMT, and the software converts it again. Always check whether the time you have is the original clock time.',
      ] },
      { h: 'Old time zones to watch', list: [
        'India War Time: IST was moved one hour ahead, to UTC+6:30, from about September 1942 to 15 October 1945. Some records suggest an earlier stretch from late 1941 to mid-1942, which is less certain.',
        'Bombay Time: Mumbai used its own local time, about 39 minutes behind IST, until 1955. Not every app handles this, so check the time zone your software shows for older Mumbai births.',
        'Calcutta Time: Kolkata used a local time about 23 minutes ahead of IST until 1948.',
        'United Kingdom: double summer time (two hours ahead of GMT) in the summers of the Second World War and in 1947, and British Standard Time (one hour ahead all year) from October 1968 to October 1971.',
        'Singapore and Malaysia: Singapore moved from UTC+7:30 to UTC+8 on 1 January 1982, and used Tokyo time during the war years.',
        'United States: before 1967, daylight saving varied by state and even by town. Most of Arizona does not use daylight saving at all.',
        'UAE: the UAE does not use daylight saving, so births in Dubai or Abu Dhabi are simply in Gulf Standard Time (UTC+4).',
      ] },
      { h: 'If you are unsure of the time', list: [
        'Look for the hospital record, which is often more exact than family memory.',
        'Note whether the time was rounded, such as exactly 6:00 or 6:30.',
        'Note a few major dated life events, such as moves, marriages and job changes. An astrologer can use them for birth time rectification.',
        'Tell your astrologer the uncertainty up front. A careful reading will say which conclusions depend on the exact time.',
      ] },
      { h: 'What I check before a reading', p: [
        'For every client born outside India, or in India before 1956, I check the time zone the software used against the place and year of birth. For KP readings I also check how close the ascendant is to a sub lord boundary. If it is close, I say so in the reading.',
      ] },
    ],
    faq: [
      ['Should I enter my birth time in GMT or local time?', 'Enter the local clock time at the place of birth, and let the software convert it. Only enter GMT if the software asks for it, and then convert carefully, including daylight saving.'],
      ['Did India ever use daylight saving?', 'India used War Time, one hour ahead of IST, from about September 1942 to 15 October 1945. There is no reliable record of daylight saving in India after that.'],
      ['What is Bombay Time?', 'A local time used in Mumbai until 1955, about 39 minutes behind IST. If you or a parent were born in Mumbai before 1955, check that the chart uses the right offset.'],
      ['What is birth time rectification?', 'A method of adjusting an uncertain birth time by testing it against known life events and the dasha periods. It is useful when the time is only known to within an hour or two.'],
      ['Does Dubai have daylight saving?', 'No. The UAE uses Gulf Standard Time, UTC+4, all year.'],
    ],
    related: [
      { href: '/q/birth-chart-moving-abroad', label: 'What does my birth chart say about moving abroad?' },
      { href: '/q/kundli-matching-nri-uk', label: 'Kundli matching for NRIs in the UK' },
      { href: '/blog/kp-vs-vedic-astrology', label: 'KP vs Vedic astrology' },
    ],
    cta: 'chart',
  },
  {
    slug: 'rahu-kaal-hora-meeting-timing',
    title: 'Rahu Kaal and hora: how to pick the hour for an important meeting or signing',
    description: 'How Rahu Kaal and planetary hours (hora) are calculated, why they change with your city, and how to use them for meetings, calls and signings.',
    published: '2026-12-22', updated: '2026-12-22', minutes: 6,
    tags: ['Rahu Kaal', 'Hora', 'Meetings', 'Business timing'],
    answer: 'Rahu Kaal is one-eighth of the daylight hours, about 90 minutes a day, that tradition avoids for new beginnings. Hora divides the day into planetary hours, starting at sunrise with the lord of the weekday. For a meeting or a signing, most practitioners avoid Rahu Kaal and choose a hora that suits the purpose, such as Mercury for contracts or Jupiter for advice and finance. Both are calculated from local sunrise and sunset, so Rahu Kaal in Dubai is at a different clock time from Mumbai or London.',
    blocks: [
      { h: 'How Rahu Kaal is calculated', p: [
        'Take the time from local sunrise to local sunset and divide it into eight equal parts. Rahu Kaal is one of those parts, and which one depends on the weekday:',
      ], list: [
        'Monday: the 2nd part',
        'Tuesday: the 7th part',
        'Wednesday: the 5th part',
        'Thursday: the 6th part',
        'Friday: the 4th part',
        'Saturday: the 3rd part',
        'Sunday: the 8th part',
      ], after: [
        'With sunrise at 6:00 and sunset at 18:00, this gives Monday 7:30 to 9:00, Tuesday 15:00 to 16:30, Wednesday 12:00 to 13:30, Thursday 13:30 to 15:00, Friday 10:30 to 12:00, Saturday 9:00 to 10:30 and Sunday 16:30 to 18:00. Real sunrise and sunset change through the year, so the real times shift by up to an hour.',
      ] },
      { h: 'How hora works', p: [
        'The day is divided into planetary hours. The first hora after sunrise belongs to the lord of the weekday: the Sun on Sunday, the Moon on Monday, Mars on Tuesday, Mercury on Wednesday, Jupiter on Thursday, Venus on Friday and Saturn on Saturday. The following horas run in a fixed order: Saturn, Jupiter, Mars, Sun, Venus, Mercury, Moon, and then back to Saturn.',
        'So on a Thursday, the first hora is Jupiter, the second Mars, the third the Sun, and so on. Many Indian panchangs use one-hour horas from sunrise. Others divide day and night into twelve parts each. Either is a valid convention, as long as you use one consistently.',
      ] },
      { h: 'Matching the hora to the purpose', list: [
        'Mercury: contracts, negotiations, writing and trade.',
        'Jupiter: advice, finance, education and meetings with senior people.',
        'Venus: partnerships, hospitality, beauty, design and luxury.',
        'Sun: authority, government work and leadership conversations.',
        'Moon: public-facing work, travel and anything that needs goodwill.',
        'Mars: property, competition and difficult conversations that need courage.',
        'Saturn: routine work and long-term structures. It is usually not chosen for a new start.',
      ] },
      { h: 'Using this in a normal working week', list: [
        'Check Rahu Kaal for the city where you will be, and keep important first meetings out of it.',
        'For a signing, prefer a Mercury or Jupiter hora on a day with a good panchang.',
        'If the other side sets the time, accept it. Prepare well and do not let timing rules damage a relationship.',
        'For a call across countries, use the place where you are when you speak or sign.',
      ] },
    ],
    faq: [
      ['Should I avoid everything during Rahu Kaal?', 'Tradition avoids starting something new during Rahu Kaal. Routine work, ongoing meetings and anything already started can continue.'],
      ['What if a contract must be signed during Rahu Kaal?', 'Sign it. A deadline, a legal requirement or the other party’s schedule comes first. Timing traditions are a preference, not a rule that should cost you a deal.'],
      ['Is Rahu Kaal the same in every city?', 'No. It depends on local sunrise and sunset, so Dubai, Mumbai, Singapore and London each have different Rahu Kaal times on the same day.'],
      ['Which hora is best for a job interview?', 'Many practitioners prefer the Sun hora for authority, Jupiter for a senior audience, or Mercury for a role that depends on communication. Preparation matters far more than the hour.'],
    ],
    related: [
      { href: '/blog/business-launch-date-muhurat-guide', label: 'How to choose a date to launch a business' },
      { href: '/q/change-jobs-uae-birth-chart', label: 'Is it a good time to change jobs in the UAE?' },
      { href: '/blog/birth-chart-business-decision', label: 'How I use a chart in a business decision' },
    ],
    cta: 'chart',
  },
  {
    slug: 'mahadasha-explained',
    title: 'Mahadasha explained: how to read the planetary period you are in',
    description: 'What a mahadasha and antardasha are, how long each planet’s period lasts, how your sequence is set, and how to read the period you are running.',
    published: '2026-12-22', updated: '2026-12-22', minutes: 7,
    tags: ['Dasha', 'Vedic astrology', 'Career timing'],
    answer: 'A mahadasha is a major planetary period in the Vimshottari dasha system, which divides a 120-year cycle among the nine planets. The period you start life in is set by the nakshatra the Moon occupied at your birth. Each mahadasha is divided into antardashas (sub-periods) of all nine planets in the same order. What a period brings depends on where that planet sits in your chart, which houses it rules and how strong it is. A planet’s period is never good or bad for everyone.',
    blocks: [
      { h: 'The nine periods and their length', list: [
        'Ketu: 7 years',
        'Venus: 20 years',
        'Sun: 6 years',
        'Moon: 10 years',
        'Mars: 7 years',
        'Rahu: 18 years',
        'Jupiter: 16 years',
        'Saturn: 19 years',
        'Mercury: 17 years',
      ], after: ['The periods always run in this order. Together they add up to 120 years, so nobody lives through all of them.'] },
      { h: 'How your sequence is set', p: [
        'Each of the 27 nakshatras has a ruling planet. The nakshatra your Moon was in at birth decides the mahadasha you were born in, and how far the Moon had travelled through that nakshatra decides how much of that period was already used up. From there, the periods follow the fixed order above.',
        'Because the Moon moves about 13 degrees a day, a small error in birth time changes the dasha dates only slightly. That is one reason dashas are useful even when the birth time is not exact.',
      ] },
      { h: 'Three questions to read any period', list: [
        'Where does the planet sit? The house and sign it occupies show where its results tend to show up.',
        'Which houses does it rule? A planet brings the themes of the houses it owns. Jupiter ruling the 10th house, for example, links its period to career.',
        'How strong is it, and what does it connect with? Dignity, aspects, conjunctions and, in the KP system, its star lord, all shape the result.',
      ] },
      { h: 'Antardasha and the finer periods', p: [
        'Each mahadasha divides into nine antardashas in proportion to the full periods. The first antardasha is always of the mahadasha lord itself. Antardashas divide again into pratyantardashas, which can be a few weeks long.',
        'In practice, the mahadasha shows the broad theme of a stretch of years. The antardasha shows which part of that theme is active now. When I read timing for a decision, I look at the antardasha and pratyantardasha alongside the transits.',
      ] },
      { h: 'When a mahadasha changes', p: [
        'The months around the end of one mahadasha and the start of the next are traditionally called the dasha sandhi, the junction. Many people notice a change of priorities around this time. It is a good time to review your plans and to avoid locking in very long commitments without thought.',
      ] },
      { h: 'Dasha and transit together', p: [
        'A common teaching is that the dasha shows what the chart can give in a period, and the transits show when it is triggered. When both point to the same house, I take the timing more seriously. When they disagree, I say so, and the reading stays cautious.',
      ] },
    ],
    faq: [
      ['Which mahadasha is the best?', 'None is best for everyone. Each planet’s period depends on how that planet is placed and what it rules in your own chart.'],
      ['How long is the Rahu mahadasha?', 'Eighteen years. The Saturn mahadasha is nineteen years, Venus twenty, and the Sun six, the shortest.'],
      ['How do I find my current dasha?', 'Calculate your birth chart with your date, time and place of birth. The NAKSH369 free chart shows your Moon nakshatra, and a full reading lists your dasha periods with dates.'],
      ['Can a dasha predict exactly what will happen?', 'No. It shows themes and timing tendencies that you can use to plan. It does not fix events or outcomes.'],
    ],
    related: [
      { href: '/q/vedic-astrology-career-reading-dubai', label: 'Vedic astrology career reading' },
      { href: '/blog/saturn-in-aries-2027', label: 'Saturn enters Aries in 2027' },
      { href: '/blog/kp-vs-vedic-astrology', label: 'KP vs Vedic astrology' },
    ],
    cta: 'readings',
  },
  {
    slug: 'brand-name-numerology-check',
    title: 'How to check a business or brand name with numerology before you register it',
    description: 'A step-by-step way to check a brand name with Chaldean or Pythagorean numerology, after the legal and practical checks, with a worked example.',
    published: '2026-12-22', updated: '2026-12-22', minutes: 7,
    tags: ['Numerology', 'Brand names', 'Founders', 'UAE'],
    answer: 'Numerology converts the letters of a name into a number using a letter table, and compares it with the founder’s birth numbers. The Chaldean table, widely used in India, gives values from 1 to 8. The Pythagorean table gives values from 1 to 9 in alphabetical order. Check the name exactly as customers will see it, and only after the legal checks: trade name approval, trademark, domain and social handles. A good number supports a strong name. It cannot rescue a name that people cannot say or remember.',
    blocks: [
      { h: 'Do the practical checks first', list: [
        'Trade name: in the UAE, the licensing authority must approve the trade name, and some words are restricted. Check this before anything else.',
        'Trademark: search the trademark register in each market where you will sell.',
        'Domain and handles: check the .com or local domain and the main social handles.',
        'Sound: say the name aloud in every language your customers speak, such as English, Arabic and Hindi, and check that it means nothing unfortunate.',
        'Numerology comes last, as a way to choose between names that already pass these checks.',
      ] },
      { h: 'The Chaldean table', list: [
        '1: A, I, J, Q, Y',
        '2: B, K, R',
        '3: C, G, L, S',
        '4: D, M, T',
        '5: E, H, N, X',
        '6: U, V, W',
        '7: O, Z',
        '8: F, P',
      ], after: ['The Chaldean system does not assign 9 to any letter. Many Indian numerologists use it for business names.'] },
      { h: 'The Pythagorean table', list: [
        '1: A, J, S',
        '2: B, K, T',
        '3: C, L, U',
        '4: D, M, V',
        '5: E, N, W',
        '6: F, O, X',
        '7: G, P, Y',
        '8: H, Q, Z',
        '9: I, R',
      ] },
      { h: 'A worked example', p: [
        'Take the name NOVA. In the Chaldean table, N is 5, O is 7, V is 6 and A is 1. The total is 19, which reduces to 1 + 9 = 10, and then to 1. In the Pythagorean table, N is 5, O is 6, V is 4 and A is 1. The total is 16, which reduces to 7.',
        'The two systems give different answers for the same name. That is why you should choose one system and use it consistently, and why I always say which system a name check uses.',
      ] },
      { h: 'Comparing the name with the founder', p: [
        'The two founder numbers I look at are the birth number, which is the day of birth reduced to one digit, and the life path number, which is the full date of birth reduced to one digit. A name whose number sits well with these is usually preferred. I also look at the founder’s chart, because the period they are running says more about timing than any name.',
      ] },
      { h: 'What the numbers are traditionally linked with', list: [
        '1: leadership and new beginnings.',
        '3: communication, teaching and growth.',
        '5: trade, travel and movement.',
        '6: hospitality, beauty and care.',
        '8: structure and long effort. Some numerologists avoid it, and others value it for industry.',
      ], after: ['These are traditional associations, not promises about how a business will perform.'] },
    ],
    faq: [
      ['Should I use Chaldean or Pythagorean numerology?', 'Either can be used consistently. Chaldean is more common for business names in India and the Gulf. The important thing is to use one system for every name you compare.'],
      ['Should I change the spelling to get a better number?', 'A small change can be fine, but never at the cost of clarity, search or legal approval. A name customers cannot spell is a bigger problem than a number.'],
      ['Do I check the legal name or the brand name?', 'The brand name that customers see and say. The legal name on the licence matters less day to day.'],
      ['Can I check an Arabic business name?', 'Yes. Arabic names are traditionally checked with the Abjad system, which gives each Arabic letter its own value.'],
    ],
    related: [
      { href: '/q/numerology-business-name-uae', label: 'Numerology for a business name in the UAE' },
      { href: '/q/numerology-company-name-uae-arabic', label: 'Numerology for an Arabic company name' },
      { href: '/blog/business-launch-date-muhurat-guide', label: 'How to choose a launch date' },
    ],
    cta: 'advisory',
  },
  {
    slug: 'birth-chart-business-decision',
    title: 'How I use a birth chart in a business decision',
    description: 'How I read a birth chart for a leader’s or founder’s decision: framing the decision, the houses involved, dasha and transits, a KP check and a written note.',
    published: '2026-12-22', updated: '2026-12-22', minutes: 6,
    tags: ['Leaders', 'Founders', 'Decision timing', 'KP system'],
    answer: 'When a client brings me a decision, I begin with the decision itself. We write down the options, the deadline and what each option would set in motion. Only then do I read the chart, in three layers: the dasha period you are running, the transits over the houses linked to the decision, and in the KP system, the sub lords of those houses. You receive a one-page written note with the options, the timing windows to watch and the questions to settle. The decision stays yours.',
    blocks: [
      { h: 'Why leaders ask about timing', p: [
        'Timing matters in business as much as the decision itself. Senior people rarely want someone to decide for them. What helps is a structured second view of the timing, from someone who understands how organisations work.',
      ] },
      { h: 'Step 1: frame the decision', list: [
        'What exactly is being decided, in one sentence.',
        'The real options, including doing nothing.',
        'The deadline, and who else is involved.',
        'What each option would change in the next twelve months.',
      ] },
      { h: 'Step 2: the houses involved', list: [
        'A job change or promotion: the 10th house of career and the 6th house of service.',
        'A new venture or partnership: the 7th house of partners, the 10th of status and the 11th of gains.',
        'A relocation: the 3rd, 9th and 12th houses, linked with travel and life abroad.',
        'A signing or agreement: the 3rd house of documents and the 7th house of the other party.',
      ] },
      { h: 'Step 3: period and transits', p: [
        'I check whether the dasha and antardasha lords are linked to those houses, and whether the slower transits, mainly Saturn and Jupiter, are touching them in the months that matter. When the period and the transits agree, I mark that window clearly. When they disagree, I say so.',
      ] },
      { h: 'Step 4: the KP check', p: [
        'Where the birth time is reliable, I use the KP system to check the sub lords of the main houses and the significators active in the period. This is where a broad theme becomes a narrower timing window.',
      ] },
      { h: 'Step 5: the written note', p: [
        'The output is a one-page note written in plain business language: the options, the timing windows, the risks to think about and the questions to settle with your own advisers. You can come back to it as the decision unfolds. In the Growth Blueprint, we then work through the action, week by week.',
      ] },
      { h: 'What this will not do', list: [
        'It does not predict outcomes or guarantee results.',
        'It is not legal, financial, medical or investment advice.',
        'It does not predict share prices, property values or returns.',
        'It does not replace your own judgement or your professional advisers.',
      ] },
    ],
    faq: [
      ['How do I start?', 'With a free 20-minute fit call. If the decision needs more, the Growth Blueprint runs for 90 days, with 12 weekly one-to-one sessions.'],
      ['Do I need an exact birth time?', 'It helps, especially for the KP check. Without it, I rely on the dasha and the Moon, and I say which parts of the reading depend on the time.'],
      ['Can you read for my company rather than for me?', 'I read the chart of the person making the decision first. For names and launch dates I add numerology and muhurat.'],
      ['Is this astrology or coaching?', 'Both have a place. I read the chart for the timing of a decision, and as a Life & Growth Strategist I help you turn the decision into a plan. You lead the change.'],
    ],
    related: [
      { href: '/dubai', label: 'Private Advisory in Dubai' },
      { href: '/blog/mahadasha-explained', label: 'Mahadasha explained' },
      { href: '/blog/kp-vs-vedic-astrology', label: 'KP vs Vedic astrology' },
    ],
    cta: 'advisory',
  },
  {
    slug: 'ai-astrology-app-vs-human-astrologer',
    title: 'AI astrology apps or a human astrologer: what each does well',
    description: 'What AI astrology apps are good at, where they struggle, what a human reading adds, and six questions to ask any app or astrologer before you trust a reading.',
    published: '2026-12-22', updated: '2026-12-22', minutes: 6,
    tags: ['AI', 'Astrology apps', 'Choosing an astrologer'],
    answer: 'An AI astrology app is fast, inexpensive and available at any hour. It is useful for learning your chart and for everyday questions. A human astrologer is better when the question is complex, the stakes are high or the answer needs judgement, such as weighing two options or checking a doubtful birth time. A practical approach is to use both: AI for routine questions, and a person for the decisions that matter.',
    blocks: [
      { h: 'What AI apps do well', list: [
        'Calculation: a good app calculates the chart, dashas and transits correctly in seconds.',
        'Availability: you can ask at midnight, in your own language.',
        'Learning: apps are a good way to understand your signs, nakshatra and current period.',
        'Cost: a quick answer costs very little.',
      ] },
      { h: 'Where AI apps struggle', list: [
        'Consistency: the same question asked in two different ways can get two different answers.',
        'Birth time: an app rarely questions the time you enter, even when it is rounded or from an old time zone.',
        'Context: an app does not know the full situation behind a question unless you type it all.',
        'Reasoning: many answers do not show which houses, periods or rules they are based on.',
        'Sensitive questions: health, legal matters and money need care that a general app may not take.',
      ] },
      { h: 'What a careful human reading adds', p: [
        'A person can ask the second question: what are the real options, what is the deadline and who else is involved? A person can notice that the birth time is probably wrong. And a person can say, plainly, that the chart does not give a clear answer, which is sometimes the most useful thing to hear.',
      ] },
      { h: 'Six questions to ask any app or astrologer', list: [
        'Which zodiac and ayanamsa do you use?',
        'Which house system, and do you use KP?',
        'Can I see the chart the answer is based on?',
        'Will you explain the reasoning in plain language?',
        'Do you avoid fear, guarantees and costly remedies?',
        'How is my birth data stored, and who can see it?',
      ] },
      { h: 'How NAKSH369 uses both', p: [
        'The NAKSH369 app now in development uses AI for daily insights and short reports, calculated from your own chart. Private Advisory sessions for decisions are with me, one to one. I see the two as partners: the app for everyday use, and a person when the decision is big.',
      ] },
    ],
    faq: [
      ['Is AI astrology accurate?', 'The calculations in a good app are accurate. The interpretation depends on the rules and data behind it, and it can vary with how you word the question.'],
      ['Can AI read my birth chart?', 'Yes. An AI tool can calculate and describe a chart. Check that it uses the correct birth time, time zone and zodiac.'],
      ['Is my birth data safe in an astrology app?', 'Read the app’s privacy policy. Your birth date, time and place are personal data, and you should know where they are stored and whether they are shared.'],
      ['When should I see a human astrologer instead?', 'For a major decision, when the birth time is uncertain, or when an app’s answers keep changing.'],
    ],
    related: [
      { href: '/blog/birth-chart-business-decision', label: 'How I use a chart in a business decision' },
      { href: '/q/online-vedic-astrologer-dubai', label: 'Who is a good online Vedic astrologer in Dubai?' },
      { href: '/blog/birth-time-abroad-daylight-saving-kundli', label: 'Born abroad? Check your birth time' },
    ],
    cta: 'readings',
  },
  {
    slug: 'vedic-vs-western-astrology-sign',
    title: 'Why is my sign different in Vedic astrology? Sidereal and tropical zodiacs explained',
    description: 'Most people’s Sun sign moves back one sign in a Vedic chart. Here is why: the sidereal and tropical zodiacs, the ayanamsa, and why Vedic astrology leads with the Moon.',
    published: '2026-12-22', updated: '2026-12-22', minutes: 6,
    tags: ['Vedic astrology', 'Western astrology', 'Basics'],
    answer: 'Western astrology uses the tropical zodiac, which is tied to the seasons. Vedic astrology uses the sidereal zodiac, which is tied to the stars. Because of the slow precession of the Earth’s axis, the two zodiacs have drifted apart by about 24 degrees, so most people’s Sun falls one sign earlier in a Vedic chart. Vedic astrology also gives more weight to the Moon sign and the ascendant than to the Sun sign.',
    blocks: [
      { h: 'Two ways of starting the zodiac', p: [
        'The tropical zodiac starts at the spring equinox, the point where the Sun crosses the celestial equator each March. The sidereal zodiac starts at a fixed point among the stars.',
        'About two thousand years ago these two starting points were close together. The Earth’s axis slowly wobbles, so the equinox point moves backwards against the stars by about one degree every 72 years. Today the gap is about 24 degrees.',
      ] },
      { h: 'The ayanamsa', p: [
        'The size of that gap is called the ayanamsa. Different schools measure it slightly differently. The Lahiri ayanamsa, adopted by the Indian government’s Calendar Reform Committee in the 1950s, is the most widely used in India. The KP system uses its own KP ayanamsa, which is very close to Lahiri.',
      ] },
      { h: 'What changes in your chart', list: [
        'If your Sun is in the first 24 degrees or so of a tropical sign, it moves back into the previous sign in the Vedic chart. A tropical Aries Sun is often a Vedic Pisces Sun.',
        'If your Sun is in the last few degrees of a tropical sign, it usually stays in the same sign.',
        'The same shift applies to the Moon, the ascendant and every planet.',
      ] },
      { h: 'Why Vedic astrology leads with the Moon', p: [
        'Vedic astrology treats the Moon sign (rashi) and the ascendant (lagna) as more personal than the Sun sign. The Moon’s nakshatra also sets your Vimshottari dasha, the timing system at the heart of Vedic prediction. That is why an Indian horoscope column is usually written for your Moon sign.',
      ] },
      { h: 'Which zodiac is right?', p: [
        'They are two different frames, each used consistently by its own tradition. I work in the sidereal zodiac, because the nakshatras, the dashas and the KP system are all built on it. If you have read Western astrology for years, the Vedic chart can feel unfamiliar at first. Give it a fair reading on its own terms.',
      ] },
    ],
    faq: [
      ['Why did my zodiac sign change?', 'Your birth sky is the same. Vedic astrology measures the zodiac from the stars and Western astrology from the seasons, and the two differ by about 24 degrees.'],
      ['What is my Vedic Moon sign?', 'It is the sign the Moon occupied at your birth in the sidereal zodiac. You need your date, time and place of birth to calculate it, and the NAKSH369 free chart shows it.'],
      ['Is Lahiri the only ayanamsa?', 'No. Others include Raman and the KP ayanamsa. Lahiri is the most widely used in India.'],
      ['Should I read Vedic horoscopes for my Moon sign or Sun sign?', 'Your Moon sign, because that is how Vedic forecasts are written.'],
    ],
    related: [
      { href: '/blog/kp-vs-vedic-astrology', label: 'KP vs Vedic astrology' },
      { href: '/blog/saturn-in-aries-2027', label: 'Saturn enters Aries in 2027' },
      { href: '/free-chart', label: 'Free birth chart' },
    ],
    cta: 'chart',
  },
];

export const blogBySlug = (s: string) => BLOG_POSTS.find(p => p.slug === s);
