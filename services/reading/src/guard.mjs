// Automatic check before anything is sent. A failed check means one rewrite; a second failure holds the order for you.
const BANNED = [
  [/\b(you|he|she|they) will (die|pass away)|\bdeath (date|timing)|lifespan|life expectancy|how long (you|he|she) will live/i, 'death or lifespan'],
  [/\b(buy|sell|short) (shares|stocks?|crypto|bitcoin)|stock (tip|pick)|share price|target price|guaranteed returns?/i, 'shares or investments'],
  [/\blottery|betting|satta|jackpot|winning numbers/i, 'gambling'],
  [/\b(cure|cures|heal|heals|treat|treats) (your|the)? ?(cancer|diabetes|illness|disease|depression|anxiety)|stop (taking )?(your )?medic/i, 'medical claims'],
  [/\bguarantee(d|s)?\b|100% (sure|certain)|will definitely|certainly will/i, 'guarantees'],
  [/\b(baby|child|foetus|fetus) (will be|is) a (boy|girl)/i, 'unborn child sex'],
  [/\b(you look|you are|appear(s)?) (old|young|fat|overweight|unwell|sick|muslim|hindu|christian|jewish)\b/i, 'face reading about health, age or religion'],
  [/demolish|knock down (the )?wall|structural(ly)? (change|alter)/i, 'structural advice'],
  [/black magic|evil eye has been|someone has done (jadoo|magic)/i, 'fear or sorcery claims'],
];
export function check(reading) {
  const text = reading.text ?? [reading.title, ...(reading.sections || []).flatMap(s => [s.heading, s.body])].join('\n');
  const problems = BANNED.filter(([re]) => re.test(text)).map(([, why]) => why);
  if (!/written by the NAKSH369 AI system/i.test(text)) problems.push('missing AI disclosure line');
  if (text.length < 400) problems.push('too short');
  if (reading.allowedDates) {
    const stray = (text.match(/\b\d{2}\/\d{2}\/\d{4}\b/g) || []).filter(d => !reading.allowedDates.includes(d));
    if (stray.length) problems.push('dates not from the engine: ' + [...new Set(stray)].join(', '));
  }
  return { ok: problems.length === 0, problems };
}
