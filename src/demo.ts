// demo.ts — deterministic offline demo: 14 fictional diary entries,
// fixed reference date. The last entry deliberately contains new
// flashes + floaters so the urgent-care alert is visible in the demo.
import { analyze } from "./visao.ts";
import type { Analysis, DiaryEntry } from "./visao.ts";

export const DATA_REFERENCIA = "2026-12-17";
export type Lang = "en" | "pt" | "es";

export const ENTRADAS_DEMO: DiaryEntry[] = [
  { date: "2026-12-01", eye: "both", clarity: 9, symptoms: [], screenHours: 5, notes: "Crisp morning." },
  { date: "2026-12-02", eye: "both", clarity: 8.5, symptoms: ["dryness"], screenHours: 7, notes: "" },
  { date: "2026-12-03", eye: "left", clarity: 8, symptoms: ["eyeStrain"], screenHours: 9, notes: "Long spreadsheet day." },
  { date: "2026-12-04", eye: "right", clarity: 8.5, symptoms: [], screenHours: 6, notes: "" },
  { date: "2026-12-05", eye: "both", clarity: 7.5, symptoms: ["dryness", "headache"], screenHours: 10, notes: "Deadline push." },
  { date: "2026-12-06", eye: "both", clarity: 9, symptoms: [], screenHours: 3, notes: "Hike, no screens." },
  { date: "2026-12-07", eye: "left", clarity: 7, symptoms: ["blur", "dryness"], screenHours: 8, notes: "Blurry by evening." },
  { date: "2026-12-08", eye: "right", clarity: 8, symptoms: ["itching"], screenHours: 7, notes: "" },
  { date: "2026-12-09", eye: "both", clarity: 7, symptoms: ["eyeStrain", "headache"], screenHours: 11, notes: "" },
  { date: "2026-12-10", eye: "left", clarity: 6.5, symptoms: ["blur", "lightSensitivity"], screenHours: 9, notes: "Glare on the drive home." },
  { date: "2026-12-11", eye: "both", clarity: 7.5, symptoms: ["dryness"], screenHours: 6, notes: "" },
  { date: "2026-12-12", eye: "right", clarity: 7, symptoms: ["floaters"], screenHours: 5, notes: "One familiar floater." },
  { date: "2026-12-13", eye: "both", clarity: 6, symptoms: ["blur", "eyeStrain", "headache"], screenHours: 12, notes: "Worst day this month." },
  { date: "2026-12-14", eye: "left", clarity: 6, symptoms: ["flashes", "floaters"], screenHours: 4, notes: "New flashes and a shower of floaters." },
];

export function executarDemo(): Analysis {
  return analyze(ENTRADAS_DEMO, DATA_REFERENCIA);
}

const T = {
  en: {
    title: "Vision Diary", demo: "demo (fictional entries)", analysisOf: "analysis of",
    entries: "Entries", period: "Period", avgClarity: "Average clarity",
    left: "Left eye", right: "Right eye", both: "Both eyes", n: "n", min: "min",
    screen: "Average screen time", hDay: "h/day",
    highScreen: "clarity on ≥8h-screen days", lowScreen: "clarity on <8h-screen days",
    trend: "Trend (1st half → 2nd half)", improving: "improving", stable: "stable", declining: "declining",
    symptoms: "Symptom frequency", worst: "Worst days", alerts: "URGENT alerts",
    noAlerts: "No urgent signs in these entries.",
    urgent: "Seek urgent eye care now — do not wait for a routine appointment.",
    recs: "Suggestions", clarityWord: "clarity", screenWord: "screen",
    disclaimer: "Note: this diary only summarises what you record. It does not\nreplace an ophthalmologist or any health professional. Sudden\nvision loss, a curtain/shadow, new flashes with new floaters,\nsevere eye pain or sudden double vision = urgent care, now.",
    rec: {
      urgentCare: "urgent care for the red-flag signs above",
      bookEyeExam: "book an eye exam — clarity is trending down",
      discussFrequentSymptoms: "mention the frequent symptoms at your next eye appointment",
      screenBreaks202020: "try 20-20-20 screen breaks (every 20 min, look 20 ft away for 20 s)",
      keepLogging: "keep logging daily — patterns need a few weeks",
    } as Record<string, string>,
  },
  pt: {
    title: "Diário de Visão", demo: "demo (entradas fictícias)", analysisOf: "análise de",
    entries: "Entradas", period: "Período", avgClarity: "Clareza média",
    left: "Olho esquerdo", right: "Olho direito", both: "Ambos os olhos", n: "n", min: "mín",
    screen: "Tempo médio de tela", hDay: "h/dia",
    highScreen: "clareza em dias com ≥8h de tela", lowScreen: "clareza em dias com <8h de tela",
    trend: "Tendência (1ª metade → 2ª metade)", improving: "melhorando", stable: "estável", declining: "piorando",
    symptoms: "Frequência de sintomas", worst: "Piores dias", alerts: "Alertas URGENTES",
    noAlerts: "Nenhum sinal de urgência nestas entradas.",
    urgent: "Procure atendimento oftalmológico urgente agora — não espere consulta de rotina.",
    recs: "Sugestões", clarityWord: "clareza", screenWord: "tela",
    disclaimer: "Nota: este diário só resume o que você registra. Ele não\nsubstitui um oftalmologista nem qualquer profissional de saúde.\nPerda súbita de visão, cortina/sombra, flashes novos com moscas\nvolantes novas, dor ocular intensa ou visão dupla súbita =\natendimento urgente, agora.",
    rec: {
      urgentCare: "atendimento urgente pelos sinais de alerta acima",
      bookEyeExam: "marque um exame de vista — a clareza está caindo",
      discussFrequentSymptoms: "mencione os sintomas frequentes na próxima consulta",
      screenBreaks202020: "experimente pausas 20-20-20 (a cada 20 min, olhe a 6 m por 20 s)",
      keepLogging: "continue registrando todo dia — padrões pedem algumas semanas",
    } as Record<string, string>,
  },
  es: {
    title: "Diario de Visión", demo: "demo (entradas ficticias)", analysisOf: "análisis de",
    entries: "Entradas", period: "Período", avgClarity: "Claridad media",
    left: "Ojo izquierdo", right: "Ojo derecho", both: "Ambos ojos", n: "n", min: "mín",
    screen: "Tiempo medio de pantalla", hDay: "h/día",
    highScreen: "claridad en días con ≥8h de pantalla", lowScreen: "claridad en días con <8h de pantalla",
    trend: "Tendencia (1ª mitad → 2ª mitad)", improving: "mejorando", stable: "estable", declining: "empeorando",
    symptoms: "Frecuencia de síntomas", worst: "Peores días", alerts: "Alertas URGENTES",
    noAlerts: "Ningún signo de urgencia en estas entradas.",
    urgent: "Busca atención oftalmológica urgente ahora — no esperes una cita de rutina.",
    recs: "Sugerencias", clarityWord: "claridad", screenWord: "pantalla",
    disclaimer: "Nota: este diario solo resume lo que registras. No sustituye\na un oftalmólogo ni a ningún profesional de la salud. Pérdida\nsúbita de visión, cortina/sombra, destellos nuevos con moscas\nvolantes nuevas, dolor ocular intenso o visión doble súbita =\natención urgente, ahora.",
    rec: {
      urgentCare: "atención urgente por los signos de alarma anteriores",
      bookEyeExam: "reserva un examen de la vista — la claridad está bajando",
      discussFrequentSymptoms: "menciona los síntomas frecuentes en tu próxima cita",
      screenBreaks202020: "prueba pausas 20-20-20 (cada 20 min, mira a 6 m durante 20 s)",
      keepLogging: "sigue registrando a diario — los patrones necesitan semanas",
    } as Record<string, string>,
  },
};

export function relatorio(a: Analysis = executarDemo(), lang: Lang = "en", titulo?: string): string {
  const t = T[lang];
  const s = a.summary;
  const eyeLine = (label: string, st: { count: number; avgClarity: number | null; minClarity: number | null }) =>
    `  ${label.padEnd(16)} ${t.n}=${st.count}  ${st.avgClarity === null ? "—" : st.avgClarity.toFixed(2)}/10  ${t.min} ${st.minClarity === null ? "—" : st.minClarity}`;
  const lines = [
    `ARA 1137 ${t.title} — ${titulo ?? t.demo} (${s.referenceDate})`,
    `${t.entries}: ${s.entryCount} · ${t.period}: ${s.firstDate} → ${s.lastDate} · ${t.avgClarity}: ${s.avgClarity.toFixed(2)}/10`,
    eyeLine(t.left, s.byEye.left),
    eyeLine(t.right, s.byEye.right),
    eyeLine(t.both, s.byEye.both),
    `${t.screen}: ${s.avgScreenHours.toFixed(2)} ${t.hDay} · ${t.highScreen}: ${s.clarityHighScreen ?? "—"} · ${t.lowScreen}: ${s.clarityLowScreen ?? "—"}`,
    `${t.trend}: ${s.trend.firstHalfAvg.toFixed(2)} → ${s.trend.secondHalfAvg.toFixed(2)} (Δ ${s.trend.delta >= 0 ? "+" : ""}${s.trend.delta.toFixed(2)}, ${t[s.trend.direction]})`,
    "",
    `${t.symptoms}:`,
    ...(s.symptomFrequency.length
      ? s.symptomFrequency.map((f) => `  ${f.symptom.padEnd(18)} ${f.count}×  ${f.pct}%`)
      : ["  —"]),
    "",
    `${t.worst}:`,
    ...s.worstDays.map((e) => `  ${e.date}  ${e.eye.padEnd(5)} ${t.clarityWord} ${e.clarity}/10  ${t.screenWord} ${e.screenHours}h  [${e.symptoms.join(", ")}]`),
    "",
    `${t.alerts}: ${s.urgentAlerts.length}`,
    ...(s.urgentAlerts.length
      ? [...s.urgentAlerts.map((al) => `  ⚠ ${al.date} (${al.eye}) ${al.signs.join(" + ")} — ${al.reason}`), `  ${t.urgent}`]
      : [`  ${t.noAlerts}`]),
    "",
    `${t.recs}: ${s.recommendations.map((r) => t.rec[r] ?? r).join("; ")}`,
    t.disclaimer,
  ];
  return lines.join("\n") + "\n";
}
