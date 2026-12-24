import { fetchAstrologyChart } from './astrology';
import { buildPaidLifeMap } from './paidLifeMap';
import { renderPaidLifeMap } from './paidLifeMapHtml';

export interface BlueprintInput {
  name: string;
  dob: string;
  birthTime?: string;
  birthPlace: string;
  birthLat?: number | null;
  birthLng?: number | null;
  birthTz?: string | null;
  gender: string;
  lifePathNumber: number;
  birthdayNumber: number;
  personalYear: number;
  questions?: string;
  readingType: string;
}

export async function generateBlueprintWithClaude(input: BlueprintInput): Promise<string> {
  // Chart from NAKSH369's own KP engine. Errors are not hidden: the admin sees them and the reading is not delivered.
  const chart = await fetchAstrologyChart({
    name: input.name,
    dob: input.dob,
    birthTime: input.birthTime,
    birthPlace: input.birthPlace,
    lat: input.birthLat ?? null,
    lng: input.birthLng ?? null,
    tz: input.birthTz ?? null,
  });
  // The 9-page Life Map Reading in the Golden Life Map design. No AI model or paid tool writes it:
  // every chart-based line comes from the engine and the wording from lib/reportText.ts.
  const report = buildPaidLifeMap(chart.blueprint, {
    name: input.name, dob: input.dob, time: chart.timeKnown ? input.birthTime! : null,
    place: chart.place.name, tz: chart.place.tz, questions: input.questions || null,
  });
  return renderPaidLifeMap(report);
}
