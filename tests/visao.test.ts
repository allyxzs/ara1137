import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, parseEntries, urgentSigns, ErroVisao } from "../src/visao.ts";
import { executarDemo, relatorio } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

const e = (date: string, eye: string, clarity: number, symptoms: string[] = [], screenHours = 5) =>
  ({ date, eye, clarity, symptoms, screenHours, notes: "" });

test("per-eye averages, trend, worst days and symptom frequency", () => {
  const a = analyze([
    e("2026-12-01", "left", 9), e("2026-12-02", "right", 8),
    e("2026-12-03", "both", 6, ["dryness"], 10), e("2026-12-04", "left", 5, ["dryness", "blur"], 11),
  ]);
  assert.equal(a.summary.entryCount, 4);
  assert.equal(a.summary.byEye.left.avgClarity, 7);
  assert.equal(a.summary.byEye.left.minClarity, 5);
  assert.equal(a.summary.byEye.right.avgClarity, 8);
  assert.equal(a.summary.trend.firstHalfAvg, 8.5);
  assert.equal(a.summary.trend.secondHalfAvg, 5.5);
  assert.equal(a.summary.trend.direction, "declining");
  assert.equal(a.summary.worstDays[0].date, "2026-12-04");
  assert.deepEqual(a.summary.symptomFrequency[0], { symptom: "dryness", count: 2, pct: 50 });
  assert.equal(a.summary.clarityHighScreen, 5.5);
  assert.equal(a.summary.clarityLowScreen, 8.5);
  assert.ok(a.summary.recommendations.includes("bookEyeExam"));
});

test("urgent signs: red flags alone, flashes+floaters together only", () => {
  assert.deepEqual(urgentSigns(parseEntries([e("2026-12-01", "left", 2, ["suddenLoss"])])[0]), ["suddenLoss"]);
  assert.deepEqual(urgentSigns(parseEntries([e("2026-12-01", "left", 2, ["curtain"])])[0]), ["curtain"]);
  assert.deepEqual(urgentSigns(parseEntries([e("2026-12-01", "left", 2, ["flashes"])])[0]), []);
  assert.deepEqual(urgentSigns(parseEntries([e("2026-12-01", "left", 2, ["floaters"])])[0]), []);
  assert.deepEqual(
    urgentSigns(parseEntries([e("2026-12-01", "left", 2, ["flashes", "floaters"])])[0]).sort(),
    ["flashes", "floaters"]);
  const a = analyze([e("2026-12-01", "both", 8), e("2026-12-02", "right", 3, ["severePain", "doubleVision"])]);
  assert.equal(a.summary.urgentAlerts.length, 1);
  assert.ok(a.summary.recommendations.includes("urgentCare"));
});

test("validation rejects bad date, eye, clarity, symptom, screen hours", () => {
  assert.throws(() => analyze([]), ErroVisao);
  assert.throws(() => analyze([e("2026-02-30", "left", 8)]), /date/);
  assert.throws(() => analyze([e("2026-12-01", "middle", 8)]), /eye/);
  assert.throws(() => analyze([e("2026-12-01", "left", 11)]), /clarity/);
  assert.throws(() => analyze([e("2026-12-01", "left", 8, ["laserEyes"])]), /unknown symptom/);
  assert.throws(() => analyze([e("2026-12-01", "left", 8, [], 25)]), /screenHours/);
  assert.throws(() => analyze({ nope: 1 }), ErroVisao);
});

test("entries are sorted by date; {entries:[...]} wrapper accepted", () => {
  const a = analyze({ entries: [e("2026-12-03", "both", 7), e("2026-12-01", "both", 9)] });
  assert.equal(a.summary.firstDate, "2026-12-01");
  assert.equal(a.entries[0].date, "2026-12-01");
});

test("demo is deterministic, declining, with one urgent alert; reports in 3 languages", () => {
  const a = executarDemo();
  assert.equal(a.summary.entryCount, 14);
  assert.equal(a.summary.urgentAlerts.length, 1);
  assert.equal(a.summary.urgentAlerts[0].date, "2026-12-14");
  assert.equal(a.summary.trend.direction, "declining");
  assert.deepEqual(executarDemo(), a);
  assert.match(relatorio(a, "en"), /Vision Diary/);
  assert.match(relatorio(a, "pt"), /Diário de Visão/);
  assert.match(relatorio(a, "pt"), /substitui um oftalmologista/);
  assert.match(relatorio(a, "es"), /Diario de Visión/);
  assert.match(relatorio(a, "en"), /does not\nreplace an ophthalmologist/);
});

test("grafico is a deterministic navy SVG with the urgent ring", () => {
  const svg = gerarGrafico();
  assert.equal(svg, gerarGrafico());
  assert.ok(svg.startsWith("<svg"));
  assert.ok(svg.includes("ARA 1137"));
  assert.ok(svg.includes("#070d24"));
  assert.ok(svg.includes("#fb4d6d"));
});
