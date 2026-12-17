// visao.ts — core of ARA 1137 Vision Diary (Diário de Visão).
// A local diary of how your vision feels day to day: clarity 0–10 per
// eye, symptoms, screen hours and notes become per-eye averages,
// symptom frequency, a first-half vs second-half trend, the worst
// days and urgent-sign alerts. It records and summarises what YOU
// write — it does not examine eyes and never replaces an
// ophthalmologist. Sudden vision loss is an emergency.

export class ErroVisao extends Error {}

export type Eye = "left" | "right" | "both";

export const SYMPTOMS = [
  "blur", "dryness", "redness", "itching", "burning", "tearing",
  "headache", "eyeStrain", "lightSensitivity", "halos",
  "floaters", "flashes", "curtain", "suddenLoss", "severePain",
  "doubleVision",
] as const;
export type Symptom = (typeof SYMPTOMS)[number];

/** Symptoms that, on their own, mean: seek urgent care now. */
export const URGENT_ALONE: Symptom[] = ["suddenLoss", "curtain", "severePain", "doubleVision"];

export interface DiaryEntry {
  date: string; // YYYY-MM-DD
  eye: Eye;
  clarity: number; // 0–10, 10 = perfectly clear
  symptoms: Symptom[];
  screenHours: number; // 0–24
  notes: string;
}

export interface EyeStats { count: number; avgClarity: number | null; minClarity: number | null; }
export interface SymptomFreq { symptom: Symptom; count: number; pct: number; }
export interface UrgentAlert { date: string; eye: Eye; signs: Symptom[]; reason: string; }

export interface Analysis {
  entries: DiaryEntry[];
  summary: {
    referenceDate: string;
    entryCount: number;
    firstDate: string;
    lastDate: string;
    avgClarity: number;
    byEye: Record<Eye, EyeStats>;
    avgScreenHours: number;
    clarityHighScreen: number | null; // avg clarity on days with >= 8h screen
    clarityLowScreen: number | null;  // avg clarity on days with < 8h screen
    trend: { firstHalfAvg: number; secondHalfAvg: number; delta: number; direction: "improving" | "stable" | "declining" };
    symptomFrequency: SymptomFreq[];
    worstDays: DiaryEntry[];
    urgentAlerts: UrgentAlert[];
    recommendations: string[];
  };
}

const round2 = (v: number) => Math.round(v * 100) / 100;
const avg = (xs: number[]) => (xs.length ? round2(xs.reduce((a, b) => a + b, 0) / xs.length) : null);

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function validDate(s: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

export function parseEntries(input: unknown): DiaryEntry[] {
  const raw: unknown = Array.isArray(input) ? input
    : isRecord(input) && Array.isArray(input.entries) ? input.entries
    : isRecord(input) && Array.isArray(input.diary) ? input.diary
    : null;
  if (!raw) throw new ErroVisao('expected an array of entries or {"entries":[...]}');
  const list = raw as unknown[];
  if (list.length === 0) throw new ErroVisao("at least one diary entry is required");
  if (list.length > 5000) throw new ErroVisao("too many entries (max 5000)");
  const entries = list.map((item, i) => {
    const where = `entry ${i + 1}`;
    if (!isRecord(item)) throw new ErroVisao(`${where}: must be an object`);
    const date = item.date;
    if (typeof date !== "string" || !validDate(date))
      throw new ErroVisao(`${where}: date must be a real YYYY-MM-DD date`);
    const eye = item.eye;
    if (eye !== "left" && eye !== "right" && eye !== "both")
      throw new ErroVisao(`${where}: eye must be "left", "right" or "both"`);
    const clarity = item.clarity;
    if (typeof clarity !== "number" || !Number.isFinite(clarity) || clarity < 0 || clarity > 10)
      throw new ErroVisao(`${where}: clarity must be a number 0–10`);
    const symptomsRaw = item.symptoms ?? [];
    if (!Array.isArray(symptomsRaw)) throw new ErroVisao(`${where}: symptoms must be an array`);
    const symptoms: Symptom[] = [];
    for (const s of symptomsRaw) {
      if (typeof s !== "string" || !(SYMPTOMS as readonly string[]).includes(s))
        throw new ErroVisao(`${where}: unknown symptom "${String(s)}" (known: ${SYMPTOMS.join(", ")})`);
      if (!symptoms.includes(s as Symptom)) symptoms.push(s as Symptom);
    }
    const screenHours = item.screenHours ?? 0;
    if (typeof screenHours !== "number" || !Number.isFinite(screenHours) || screenHours < 0 || screenHours > 24)
      throw new ErroVisao(`${where}: screenHours must be a number 0–24`);
    const notes = item.notes ?? "";
    if (typeof notes !== "string") throw new ErroVisao(`${where}: notes must be a string`);
    return { date, eye: eye as Eye, clarity, symptoms, screenHours, notes: notes.slice(0, 500) };
  });
  entries.sort((a, b) => a.date.localeCompare(b.date) || a.eye.localeCompare(b.eye));
  return entries;
}

/** Urgent signs in one entry: a red-flag symptom alone, or new
 *  flashes together with new floaters. */
export function urgentSigns(e: DiaryEntry): Symptom[] {
  const signs = e.symptoms.filter((s) => URGENT_ALONE.includes(s));
  if (e.symptoms.includes("flashes") && e.symptoms.includes("floaters")) {
    for (const s of ["flashes", "floaters"] as Symptom[]) if (!signs.includes(s)) signs.push(s);
  }
  return signs;
}

export function analyze(input: unknown, referenceDate = "2026-12-17"): Analysis {
  const entries = parseEntries(input);
  const byEye = {} as Record<Eye, EyeStats>;
  for (const eye of ["left", "right", "both"] as Eye[]) {
    const xs = entries.filter((e) => e.eye === eye);
    byEye[eye] = {
      count: xs.length,
      avgClarity: avg(xs.map((e) => e.clarity)),
      minClarity: xs.length ? Math.min(...xs.map((e) => e.clarity)) : null,
    };
  }
  const half = Math.floor(entries.length / 2);
  const first = half ? entries.slice(0, half) : entries;
  const second = half ? entries.slice(entries.length - half) : entries;
  const firstAvg = avg(first.map((e) => e.clarity)) ?? 0;
  const secondAvg = avg(second.map((e) => e.clarity)) ?? 0;
  const delta = round2(secondAvg - firstAvg);
  const direction = delta >= 0.5 ? "improving" : delta <= -0.5 ? "declining" : "stable";

  const counts = new Map<Symptom, number>();
  for (const e of entries) for (const s of e.symptoms) counts.set(s, (counts.get(s) ?? 0) + 1);
  const symptomFrequency: SymptomFreq[] = [...counts.entries()]
    .map(([symptom, count]) => ({ symptom, count, pct: round2((count / entries.length) * 100) }))
    .sort((a, b) => b.count - a.count || a.symptom.localeCompare(b.symptom));

  const worstDays = [...entries]
    .sort((a, b) => a.clarity - b.clarity || a.date.localeCompare(b.date))
    .slice(0, 3);

  const urgentAlerts: UrgentAlert[] = entries
    .map((e) => ({ date: e.date, eye: e.eye, signs: urgentSigns(e) }))
    .filter((a) => a.signs.length > 0)
    .map((a) => ({
      ...a,
      reason: a.signs.includes("flashes") && a.signs.includes("floaters") && a.signs.length === 2
        ? "new flashes together with new floaters"
        : `red-flag symptom: ${a.signs.join(", ")}`,
    }));

  const recommendations: string[] = [];
  if (urgentAlerts.length) recommendations.push("urgentCare");
  if (direction === "declining") recommendations.push("bookEyeExam");
  if (symptomFrequency.some((f) => f.pct >= 40)) recommendations.push("discussFrequentSymptoms");
  if ((avg(entries.map((e) => e.screenHours)) ?? 0) >= 7) recommendations.push("screenBreaks202020");
  if (entries.length < 7) recommendations.push("keepLogging");
  if (!recommendations.length) recommendations.push("keepLogging");

  return {
    entries,
    summary: {
      referenceDate,
      entryCount: entries.length,
      firstDate: entries[0].date,
      lastDate: entries[entries.length - 1].date,
      avgClarity: avg(entries.map((e) => e.clarity)) ?? 0,
      byEye,
      avgScreenHours: avg(entries.map((e) => e.screenHours)) ?? 0,
      clarityHighScreen: avg(entries.filter((e) => e.screenHours >= 8).map((e) => e.clarity)),
      clarityLowScreen: avg(entries.filter((e) => e.screenHours < 8).map((e) => e.clarity)),
      trend: { firstHalfAvg: firstAvg, secondHalfAvg: secondAvg, delta, direction },
      symptomFrequency,
      worstDays,
      urgentAlerts,
      recommendations,
    },
  };
}
