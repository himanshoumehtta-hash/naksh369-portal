// MOMENT Discovery: a short decision-style quiz (draft for Himanshou's review, 28 Dec 2026).
// Five original multiple-choice questions about how a visitor likes to make decisions.
// It is a light self-reflection, not a psychological test, a personality assessment or a diagnosis,
// and it asks nothing about health or feelings. Wording follows the NAKSH369 communication standard.

export type StyleKey = 'strategist' | 'pioneer' | 'connector' | 'builder';
export const STYLE_ORDER: StyleKey[] = ['strategist', 'pioneer', 'connector', 'builder'];

export const STYLE_QUESTIONS: { q: string; options: [string, string, string, string] }[] = [
  { q: 'When a big decision lands in front of you, what do you do first?',
    options: ['Gather the facts and compare the options.', 'Pick a direction and start moving.', 'Talk it through with people I trust.', 'Check what could go wrong and protect what I have.'] },
  { q: 'What helps you feel sure about a choice?',
    options: ['The numbers and a clear plan.', 'A strong gut feeling that it is right.', 'Hearing that people I respect agree.', 'Knowing I can step back if I need to.'] },
  { q: 'When a plan does not work out, you usually…',
    options: ['Work out why, then adjust the plan.', 'Try a new approach straight away.', 'Ask others what they would do.', 'Slow down and get back on firm ground first.'] },
  { q: 'Which word describes your best work?',
    options: ['Thoughtful', 'Bold', 'Collaborative', 'Reliable'] },
  { q: 'With one free week to move your goal forward, you would…',
    options: ['Research it and write a clear plan.', 'Launch a small test and learn by doing.', 'Meet people who can help or advise.', 'Strengthen the basics first: money, time and routines.'] },
];

export const STYLES: Record<StyleKey, { name: string; line: string; strength: string; watch: string; tip: string }> = {
  strategist: {
    name: 'The Strategist',
    line: 'You decide best when you can see the whole picture: the facts, the options and a plan.',
    strength: 'Your choices are well thought through, and people trust your judgement.',
    watch: 'Waiting for perfect information can slow down a decision that is already good enough.',
    tip: 'Set a decision date, and decide with the facts you have by then.',
  },
  pioneer: {
    name: 'The Pioneer',
    line: 'You decide by moving. You learn fastest by trying, and you are not afraid to go first.',
    strength: 'You create momentum, and you spot openings before others do.',
    watch: 'Speed can skip a check that matters.',
    tip: 'Before a big yes, sleep on it one night and ask one person who will tell you the truth.',
  },
  connector: {
    name: 'The Connector',
    line: 'You decide best with people. Good conversations sharpen your thinking.',
    strength: 'You build trust and support, so your decisions tend to carry others with you.',
    watch: 'Too many voices can blur what you want yourself.',
    tip: 'Write down your own answer first, then ask two people, not ten.',
  },
  builder: {
    name: 'The Steady Builder',
    line: 'You decide carefully, step by step, and you protect what you have built.',
    strength: 'You are dependable, and what you build tends to last.',
    watch: 'Comfort can delay a step that is ready to be taken.',
    tip: 'Take one small step this week that you could undo if you needed to.',
  },
};

/** answers: one option index (0 to 3) per question. Returns the main style and, on a tie, the second. */
export function decisionStyle(answers: number[]): { main: StyleKey; also?: StyleKey } | null {
  if (answers.length !== STYLE_QUESTIONS.length || answers.some(a => !(a >= 0 && a <= 3))) return null;
  const counts = [0, 0, 0, 0];
  answers.forEach(a => { counts[a] += 1; });
  const max = Math.max(...counts);
  // On a tie, the answer to the first question decides, then the order of the styles.
  const tied = counts.map((c, i) => (c === max ? i : -1)).filter(i => i >= 0);
  const mainIdx = tied.includes(answers[0]) ? answers[0] : tied[0];
  const alsoIdx = tied.find(i => i !== mainIdx);
  return { main: STYLE_ORDER[mainIdx], also: alsoIdx !== undefined ? STYLE_ORDER[alsoIdx] : undefined };
}
