// Free face and palm reading rules, shared with the NAKSH369 app (naksh369-app/src/engine/scans.js).
// Keep both copies the same. Safety: no comments on health, lifespan, age, weight, looks, ethnicity or religion.
// Readings are traditional interpretations for reflection, not facts or predictions.
export const PALM_STEPS = [
  { key: 'shape', q: 'Look at your palm and fingers. Which fits best?', options: [
    ['earth', 'Square palm, shorter fingers'], ['air', 'Square palm, longer fingers'],
    ['fire', 'Longer palm, shorter fingers'], ['water', 'Longer palm, longer fingers']] },
  { key: 'heart', q: 'Where does your heart line (the top line) end?', options: [
    ['index', 'Under the index finger'], ['between', 'Between the index and middle fingers'],
    ['middle', 'Under the middle finger'], ['faint', 'It is faint or hard to see']] },
  { key: 'head', q: 'How does your head line (the middle line) run?', options: [
    ['straight', 'Straight across the palm'], ['slope', 'Slopes down towards the wrist'],
    ['short', 'Short, ending mid-palm'], ['joined', 'Starts joined with the life line']] },
  { key: 'life', q: 'How does your life line curve around the thumb?', options: [
    ['wide', 'A wide, generous curve'], ['close', 'Close to the thumb'], ['double', 'A second line runs beside it']] },
  { key: 'fate', q: 'Is there a line running up the middle of the palm (the fate line)?', options: [
    ['clear', 'Yes, clear'], ['late', 'Yes, starting from mid-palm'], ['none', 'Faint or none']] },
];
const PALM: Record<string, Record<string, string>> = {
  shape: {
    earth: 'Earth hand: practical, reliable and grounded. You trust what you can build with your own hands.',
    air: 'Air hand: curious, communicative and quick-minded. Ideas and conversation energise you.',
    fire: 'Fire hand: energetic, bold and instinctive. You learn by doing and inspire others to move.',
    water: 'Water hand: sensitive, imaginative and intuitive. You read people and moods well.',
  },
  heart: {
    index: 'Your heart line suggests high ideals in love and loyalty: you give your heart carefully and fully.',
    between: 'Your heart line suggests a balance of warmth and good sense in relationships.',
    middle: 'Your heart line suggests you show love through action and steady care more than words.',
    faint: 'A soft heart line is read as a private emotional nature: you open up slowly, to the right people.',
  },
  head: {
    straight: 'A straight head line points to logical, practical thinking and clear decisions.',
    slope: 'A sloping head line points to imagination and creative problem-solving.',
    short: 'A shorter head line is read as a quick, decisive mind that prefers action to long analysis.',
    joined: 'A head line joined with the life line is read as thoughtfulness: you weigh things before you act.',
  },
  life: {
    wide: 'A wide life line curve is read as outgoing energy and enthusiasm for new experiences.',
    close: 'A life line close to the thumb is read as a careful, conserving way of using your energy.',
    double: 'A sister line beside the life line is traditionally read as extra support around you.',
  },
  fate: {
    clear: 'A clear fate line is read as a strong sense of direction in your work.',
    late: 'A fate line rising from mid-palm is read as a path that becomes clearer with experience.',
    none: 'Without a strong fate line, palmists read freedom: you shape your own path rather than follow one.',
  },
};
export function palmReading(a: Record<string, string>): string[] {
  return ['shape', 'heart', 'head', 'life', 'fate'].filter((k) => a[k]).map((k) => PALM[k][a[k]]);
}

export const FACE_STEPS = [
  { key: 'forehead', q: 'Your forehead is mostly…', options: [['broad', 'Broad'], ['high', 'High'], ['rounded', 'Rounded'], ['narrow', 'Narrow']] },
  { key: 'brows', q: 'Your eyebrows are mostly…', options: [['straight', 'Straight'], ['arched', 'Arched'], ['thick', 'Full and thick'], ['fine', 'Fine']] },
  { key: 'eyes', q: 'Your eyes are mostly…', options: [['large', 'Large and open'], ['almond', 'Almond shaped'], ['deep', 'Deep set'], ['bright', 'Small and bright']] },
  { key: 'chin', q: 'Your chin and jaw are mostly…', options: [['square', 'Square'], ['rounded', 'Rounded'], ['pointed', 'Pointed'], ['strong', 'Prominent']] },
];
const FACE: Record<string, Record<string, string>> = {
  forehead: { broad: 'A broad forehead is read in Samudrika Shastra as wide vision and planning ability.', high: 'A high forehead is read as a thoughtful, idea-driven mind.', rounded: 'A rounded forehead is read as creativity and intuition.', narrow: 'A narrower forehead is read as focus: you go deep rather than wide.' },
  brows: { straight: 'Straight brows are read as a logical, steady temperament.', arched: 'Arched brows are read as expressiveness and a gift for connecting with people.', thick: 'Full brows are read as determination and energy.', fine: 'Fine brows are read as sensitivity and attention to detail.' },
  eyes: { large: 'Large, open eyes are read as warmth and openness to people.', almond: 'Almond eyes are read as charm and balance.', deep: 'Deep-set eyes are read as seriousness and a reflective nature.', bright: 'Small, bright eyes are read as sharp observation.' },
  chin: { square: 'A square jaw is read as persistence and reliability.', rounded: 'A rounded chin is read as kindness and diplomacy.', pointed: 'A pointed chin is read as quick wit and adaptability.', strong: 'A prominent chin is read as willpower and resilience.' },
};
export function faceReading(a: Record<string, string>): string[] {
  return ['forehead', 'brows', 'eyes', 'chin'].filter((k) => a[k]).map((k) => FACE[k][a[k]]);
}

