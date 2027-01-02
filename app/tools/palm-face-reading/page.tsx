'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { PALM_STEPS, FACE_STEPS, palmReading, faceReading } from '@/lib/scans';

// Free instant face and palm reading.
// Privacy: photos are read INSIDE the visitor's browser by Google's open-source MediaPipe models
// (Apache-2.0, no known advisories on Snyk, checked 2 Jan 2027). The photos are never uploaded, sent
// to NAKSH369 or stored; they are cleared when the visitor taps "Delete my photos" or leaves the page.
// The models only measure shapes (palm and finger proportions, face outline, brows, eyes, jaw) and pick
// one of the same options a person would tap. NAKSH369's own rules write the reading. Palm lines are
// confirmed by the visitor, looking at their own photo, because the models cannot see creases.
const MP = 'https://unpkg.com/@mediapipe/tasks-vision@1.5.0';
const HAND_MODEL = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/latest/hand_landmarker.task';
const FACE_MODEL = 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/latest/face_landmarker.task';
const WA = '918355904017';

type Pt = { x: number; y: number };
type Ans = Record<string, string>;

let visionPromise: Promise<any> | null = null;
function loadVision() {
  if (!visionPromise) visionPromise = (async () => {
    const v: any = await import(/* webpackIgnore: true */ `${MP}/vision_bundle.mjs`);
    const files = await v.FilesetResolver.forVisionTasks(`${MP}/wasm`);
    return { v, files };
  })().catch((e) => { visionPromise = null; throw e; });
  return visionPromise;
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
}

const dist = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y);
const scale = (lm: any[], w: number, h: number): Pt[] => lm.map((p) => ({ x: p.x * w, y: p.y * h }));
const mid = (a: Pt, b: Pt): Pt => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
function lineGap(p: Pt, a: Pt, b: Pt) { return Math.abs((b.x - a.x) * (a.y - p.y) - (a.x - p.x) * (b.y - a.y)) / (dist(a, b) || 1); }

/** Hand shape from 21 landmarks: square or long palm, short or long fingers. */
function readHand(p: Pt[]): { ans: Ans; tip?: string } {
  const palmLen = dist(p[0], p[9]), palmW = dist(p[5], p[17]), finger = dist(p[9], p[12]);
  const bent = finger / (dist(p[9], p[10]) + dist(p[10], p[11]) + dist(p[11], p[12]) || 1);
  if (bent < 0.9) return { ans: {}, tip: 'Keep your fingers straight and together, with your palm flat towards the camera.' };
  const square = palmLen / palmW < 1.3, longFingers = finger / palmLen >= 0.86;
  return { ans: { shape: square ? (longFingers ? 'air' : 'earth') : (longFingers ? 'water' : 'fire') } };
}

/** Face shapes from 478 landmarks. Shapes only: nothing about age, looks, health, emotion or ethnicity. */
function readFace(p: Pt[]): Ans {
  const faceW = dist(p[234], p[454]), faceH = dist(p[10], p[152]);
  const a: Ans = {};
  const foreW = dist(p[54], p[284]) / faceW, foreH = dist(p[10], mid(p[107], p[336])) / faceH;
  a.forehead = foreH > 0.34 ? 'high' : foreW > 0.78 ? 'broad' : foreW < 0.68 ? 'narrow' : 'rounded';
  const arch = (lineGap(p[105], p[70], p[107]) / dist(p[70], p[107]) + lineGap(p[334], p[300], p[336]) / dist(p[300], p[336])) / 2;
  const thick = (dist(p[105], p[52]) + dist(p[334], p[282])) / 2 / faceH;
  a.brows = arch > 0.13 ? 'arched' : thick > 0.04 ? 'thick' : thick < 0.022 ? 'fine' : 'straight';
  const open = (dist(p[159], p[145]) / dist(p[33], p[133]) + dist(p[386], p[374]) / dist(p[263], p[362])) / 2;
  const eyeW = (dist(p[33], p[133]) + dist(p[263], p[362])) / 2 / faceW;
  a.eyes = open > 0.34 ? 'large' : open < 0.24 && eyeW < 0.2 ? 'bright' : 'almond';
  const jaw = dist(p[172], p[397]) / faceW;
  a.chin = jaw > 0.8 ? 'square' : jaw < 0.66 ? 'pointed' : 'rounded';
  return a;
}

const STEP_FOR: Record<string, { strength: string; step: string }> = {
  earth: { strength: 'steady follow-through', step: 'Pick one goal for the next 30 days and block two fixed hours a week for it. Your strength grows with routine.' },
  air: { strength: 'ideas and communication', step: 'Write down your best idea this week and share it with one person who can help you act on it.' },
  fire: { strength: 'energy and initiative', step: 'Choose the one project that excites you most and take its first small step within 48 hours.' },
  water: { strength: 'intuition and understanding people', step: 'Before your next big decision, write what your instinct says and what the facts say, then compare them.' },
};

const box: React.CSSProperties = { background: '#fff', border: '1px solid var(--line, #e5ddd0)', borderRadius: '14px', padding: '18px', margin: '0 0 16px' };
const h2: React.CSSProperties = { fontFamily: 'var(--f-display)', fontWeight: 400, fontSize: '22px', color: 'var(--teal-deep)', margin: '0 0 10px' };
const btn: React.CSSProperties = { background: 'var(--teal-deep, #12423f)', color: '#fff', border: 0, borderRadius: '999px', padding: '12px 22px', fontSize: '15px', cursor: 'pointer' };
const chip = (on: boolean): React.CSSProperties => ({ border: '1px solid ' + (on ? 'var(--teal-deep, #12423f)' : 'var(--line, #e5ddd0)'), background: on ? 'var(--teal-deep, #12423f)' : '#fff', color: on ? '#fff' : 'inherit', borderRadius: '999px', padding: '7px 12px', fontSize: '13px', margin: '0 6px 6px 0', cursor: 'pointer' });

function Steps({ steps, ans, set, auto }: { steps: typeof PALM_STEPS; ans: Ans; set: (k: string, v: string) => void; auto: Ans }) {
  return (<>{steps.map((s) => (
    <div key={s.key} style={{ margin: '0 0 12px' }}>
      <div style={{ fontSize: '14px', margin: '0 0 6px' }}>{s.q}{auto[s.key] && <span style={{ fontSize: '12px', color: 'var(--gold-deep)' }}> · suggested from your photo, change it if it looks wrong</span>}</div>
      {s.options.map(([v, label]) => <button key={v} type="button" style={chip(ans[s.key] === v)} onClick={() => set(s.key, v)}>{label}</button>)}
    </div>))}</>);
}

export default function PalmFaceReading() {
  const [consent, setConsent] = useState(false);
  const [adult, setAdult] = useState(false);
  const [palmUrl, setPalmUrl] = useState('');
  const [faceUrl, setFaceUrl] = useState('');
  const [palm, setPalm] = useState<Ans>({});
  const [face, setFace] = useState<Ans>({});
  const [auto, setAuto] = useState<Ans>({});
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const [read, setRead] = useState(false);
  const urls = useRef<string[]>([]);

  const clearPhotos = () => { urls.current.forEach((u) => URL.revokeObjectURL(u)); urls.current = []; setPalmUrl(''); setFaceUrl(''); };
  useEffect(() => () => urls.current.forEach((u) => URL.revokeObjectURL(u)), []);

  const pick = (kind: 'palm' | 'face') => (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; e.target.value = '';
    if (!f || !f.type.startsWith('image/')) return;
    const u = URL.createObjectURL(f); urls.current.push(u);
    if (kind === 'palm') setPalmUrl(u); else setFaceUrl(u);
    setRead(false);
  };

  async function readPhotos() {
    setBusy(true); setStatus('Reading your photos on this device. The first time takes a few seconds…');
    const tips: string[] = []; const found: Ans = {};
    try {
      const { v, files } = await loadVision();
      if (palmUrl) {
        const hl = await v.HandLandmarker.createFromOptions(files, { baseOptions: { modelAssetPath: HAND_MODEL }, runningMode: 'IMAGE', numHands: 2 });
        const img = await loadImage(palmUrl); const r = hl.detect(img); hl.close();
        if (r.landmarks?.length !== 1) tips.push('Palm photo: we could not see one open hand clearly. Try again in good light, with one hand filling most of the photo.');
        else { const h = readHand(scale(r.landmarks[0], img.naturalWidth, img.naturalHeight)); if (h.tip) tips.push('Palm photo: ' + h.tip); Object.assign(found, h.ans); setPalm((a) => ({ ...a, ...h.ans })); }
      }
      if (faceUrl) {
        const fl = await v.FaceLandmarker.createFromOptions(files, { baseOptions: { modelAssetPath: FACE_MODEL }, runningMode: 'IMAGE', numFaces: 2 });
        const img = await loadImage(faceUrl); const r = fl.detect(img); fl.close();
        if (r.faceLandmarks?.length !== 1) tips.push('Face photo: we could not see one face clearly. Use a front-facing photo in good light, with only you in it, and a relaxed expression.');
        else { const fa = readFace(scale(r.faceLandmarks[0], img.naturalWidth, img.naturalHeight)); Object.assign(found, fa); setFace((a) => ({ ...a, ...fa })); }
      }
      setAuto(found);
      setStatus(tips.length ? tips.join(' ') : 'Done. Check the suggestions below, add your palm lines, and your report appears straight away.');
    } catch {
      setStatus('The photo reader could not load on this connection. You can still pick the options below while you look at your photos, and your report appears straight away.');
    }
    setBusy(false); setRead(true);
  }

  const palmLines = palmReading(palm), faceLines = faceReading(face);
  const hasReport = palmLines.length + faceLines.length > 0;
  const el = palm.shape && STEP_FOR[palm.shape];
  const ready = consent && adult;

  return (
    <main style={{ maxWidth: '760px', margin: '0 auto', padding: 'clamp(40px,6vw,80px) 20px', fontFamily: 'var(--f-sans)', color: 'var(--warm-mid)' }}>
      <Link href="/tools" style={{ fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '2px', color: 'var(--gold-deep)', textDecoration: 'none' }}>NAKSH369 · Know Your Moment®</Link>
      <h1 style={{ fontFamily: 'var(--f-display)', fontWeight: 300, fontSize: 'clamp(28px,4vw,42px)', lineHeight: 1.15, color: 'var(--teal-deep)', margin: '18px 0 12px' }}>Free face and palm reading</h1>
      <p style={{ fontSize: '17px', lineHeight: 1.6, margin: '0 0 20px', color: 'var(--ink, #1c1a17)' }}>Add a photo of your palm, your face, or both, and get your reading straight away. It draws on traditional palmistry (Hast Rekha) and face reading (Samudrika Shastra), to help you reflect on your strengths.</p>

      <div style={{ ...box, background: 'var(--cream, #faf6ef)' }}>
        <h2 style={h2}>Your photos stay on your device</h2>
        <p style={{ fontSize: '14px', lineHeight: 1.6, margin: '0 0 12px' }}>Your photos are read inside your own browser. They are never uploaded, never sent to NAKSH369 and never stored, and they are not used to train any AI. They are cleared when you tap “Delete my photos” or leave this page. The reader only measures shapes, such as your palm and finger proportions and the outline of your face. It says nothing about health, age, looks or ethnicity.</p>
        <label style={{ display: 'flex', gap: '10px', fontSize: '13px', lineHeight: 1.55, margin: '0 0 8px', cursor: 'pointer' }}>
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} style={{ marginTop: '3px', width: '18px', height: '18px', flexShrink: 0 }} />
          <span>I agree that the photos I choose, which may include my face, are read on this device to prepare my free reading, as described above and in the <Link href="/privacy">Privacy Policy</Link>.</span>
        </label>
        <label style={{ display: 'flex', gap: '10px', fontSize: '13px', lineHeight: 1.55, cursor: 'pointer' }}>
          <input type="checkbox" checked={adult} onChange={(e) => setAdult(e.target.checked)} style={{ marginTop: '3px', width: '18px', height: '18px', flexShrink: 0 }} />
          <span>I am 18 or older, and the photos are of me.</span>
        </label>
      </div>

      {ready && (<div style={box}>
        <h2 style={h2}>1. Add your photos</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '14px' }}>
          {([['palm', 'Palm photo', 'Your main hand, palm open and flat, fingers straight, in daylight.', palmUrl, 'environment'], ['face', 'Face photo', 'Front-facing, in good light, hair off your forehead, relaxed expression.', faceUrl, 'user']] as const).map(([k, t, hint, url, cap]) => (
            <label key={k} style={{ border: '1px dashed var(--line, #e5ddd0)', borderRadius: '12px', padding: '14px', cursor: 'pointer', fontSize: '13px', lineHeight: 1.5 }}>
              <strong style={{ display: 'block', fontSize: '15px', marginBottom: '4px' }}>{t}</strong>{hint}
              <input type="file" accept="image/*" capture={cap} onChange={pick(k)} style={{ display: 'block', marginTop: '8px', fontSize: '12px' }} />
              {url && <img src={url} alt={t} style={{ width: '100%', maxHeight: '260px', objectFit: 'contain', marginTop: '10px', borderRadius: '8px' }} />}
            </label>))}
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '14px' }}>
          <button type="button" style={{ ...btn, opacity: (palmUrl || faceUrl) && !busy ? 1 : 0.5 }} disabled={!(palmUrl || faceUrl) || busy} onClick={readPhotos}>{busy ? 'Reading…' : 'Read my photos'}</button>
          {(palmUrl || faceUrl) && <button type="button" style={{ ...btn, background: '#fff', color: 'var(--teal-deep)', border: '1px solid var(--teal-deep)' }} onClick={clearPhotos}>Delete my photos</button>}
          <button type="button" style={{ ...btn, background: 'transparent', color: 'var(--teal-deep)', padding: '12px 6px' }} onClick={() => setRead(true)}>Or pick the options myself</button>
        </div>
        {status && <p style={{ fontSize: '13px', lineHeight: 1.55, margin: '12px 0 0' }}>{status}</p>}
      </div>)}

      {ready && read && (<div style={box}>
        <h2 style={h2}>2. Check and complete</h2>
        <p style={{ fontSize: '13px', margin: '0 0 12px' }}>Look at your photo for each palm line. Your report below updates as you tap.</p>
        <h3 style={{ fontSize: '15px', margin: '0 0 8px' }}>Palm</h3>
        <Steps steps={PALM_STEPS} ans={palm} auto={auto} set={(k, v) => setPalm((a) => ({ ...a, [k]: v }))} />
        <h3 style={{ fontSize: '15px', margin: '8px 0 8px' }}>Face</h3>
        <Steps steps={FACE_STEPS} ans={face} auto={auto} set={(k, v) => setFace((a) => ({ ...a, [k]: v }))} />
      </div>)}

      {ready && read && hasReport && (<div id="report" style={{ ...box, borderColor: 'var(--gold-deep, #a8843c)' }}>
        <div style={{ fontFamily: 'var(--f-caps)', fontSize: '10px', letterSpacing: '2px', color: 'var(--gold-deep)' }}>YOUR NAKSH369 FACE AND PALM READING</div>
        {palmLines.length > 0 && (<><h2 style={{ ...h2, marginTop: '10px' }}>Your palm</h2><ul style={{ fontSize: '15px', lineHeight: 1.6, paddingLeft: '18px' }}>{palmLines.map((l) => <li key={l}>{l}</li>)}</ul></>)}
        {faceLines.length > 0 && (<><h2 style={{ ...h2, marginTop: '10px' }}>Your face</h2><ul style={{ fontSize: '15px', lineHeight: 1.6, paddingLeft: '18px' }}>{faceLines.map((l) => <li key={l}>{l}</li>)}</ul></>)}
        {el && (<><h2 style={{ ...h2, marginTop: '10px' }}>One practical step</h2><p style={{ fontSize: '15px', lineHeight: 1.6 }}>Your hand points to a strength in {el.strength}. {el.step}</p></>)}
        <p style={{ fontSize: '13px', lineHeight: 1.6, opacity: 0.8 }}>Palmistry and face reading are traditional systems for reflection, not facts or predictions. Your choices shape your path, and this reading does not replace medical, psychological, legal or financial advice.</p>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '12px' }}>
          <Link href="/free-chart" style={{ ...btn, textDecoration: 'none' }}>Add your free birth chart</Link>
          <a href={`https://wa.me/${WA}?text=${encodeURIComponent('Hi, I did the free face and palm reading on naksh369.com and would like a full reading.')}`} style={{ ...btn, background: '#fff', color: 'var(--teal-deep)', border: '1px solid var(--teal-deep)', textDecoration: 'none' }}>Ask for a full reading on WhatsApp</a>
          <button type="button" style={{ ...btn, background: 'transparent', color: 'var(--teal-deep)', padding: '12px 6px' }} onClick={() => window.print()}>Save as PDF</button>
        </div>
      </div>)}
    </main>
  );
}
