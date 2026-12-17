// pagina.ts — trilingual page (EN default, PT, ES): a navy visual
// field of luminous dots, glass cards, diary form + analysis via API.
import { SYMPTOMS } from "./visao.ts";

export const DICIONARIOS = {
  en: {
    title: "Vision Diary", subtitle: "How your vision feels, day by day — clarity, symptoms and screen time, summarised locally.",
    badgeLocal: "local · private · 127.0.0.1:11370",
    heroAvg: "average clarity", heroTrend: "trend", entriesWord: "entries",
    fieldCaption: "Your visual field, as a field of light — brighter dots, clearer days.",
    formTitle: "Log today", date: "Date", eye: "Eye", eyeLeft: "Left", eyeRight: "Right", eyeBoth: "Both",
    clarity: "Clarity (0–10)", clarityHint: "10 = perfectly clear, 0 = cannot see",
    screenHours: "Screen hours", symptoms: "Symptoms", notes: "Notes", notesPh: "Anything worth remembering…",
    addEntry: "Add entry", analyze: "Analyse diary", loadDemo: "Load demo", clear: "Clear",
    diaryTitle: "Diary entries", emptyDiary: "No entries yet — add one above or load the demo.", remove: "Remove",
    resultsTitle: "Analysis", byEye: "Clarity by eye", avg: "avg", min: "min",
    screenAvg: "Average screen time", highScreen: "clarity on ≥8h-screen days", lowScreen: "clarity on <8h-screen days",
    trendTitle: "Trend", firstHalf: "1st half", secondHalf: "2nd half",
    improving: "improving", stable: "stable", declining: "declining",
    symptomFreq: "Symptom frequency", noSymptoms: "No symptoms logged.", worstDays: "Worst days",
    urgentTitle: "Urgent signs", noUrgent: "No urgent signs in these entries.",
    urgentNow: "Seek urgent eye care now — do not wait for a routine appointment.",
    suggestions: "Suggestions", period: "Period", clarityWord: "clarity", hoursShort: "h screen",
    disclaimer: "This diary only summarises what you record. It does not replace an ophthalmologist or any health professional. Sudden vision loss, a curtain or shadow, new flashes with new floaters, severe eye pain or sudden double vision means urgent care — now.",
    errorPrefix: "Error", addedMsg: "Entry added. Press “Analyse diary” to refresh the summary.",
    demoLoaded: "Demo diary loaded (fictional entries).",
    rec_urgentCare: "Urgent care for the red-flag signs above.",
    rec_bookEyeExam: "Book an eye exam — clarity is trending down.",
    rec_discussFrequentSymptoms: "Mention the frequent symptoms at your next eye appointment.",
    rec_screenBreaks202020: "Try 20-20-20 screen breaks: every 20 min, look 20 ft (6 m) away for 20 s.",
    rec_keepLogging: "Keep logging daily — patterns need a few weeks.",
    sym_blur: "Blur", sym_dryness: "Dryness", sym_redness: "Redness", sym_itching: "Itching",
    sym_burning: "Burning", sym_tearing: "Tearing", sym_headache: "Headache", sym_eyeStrain: "Eye strain",
    sym_lightSensitivity: "Light sensitivity", sym_halos: "Halos", sym_floaters: "Floaters",
    sym_flashes: "Flashes", sym_curtain: "Curtain / shadow", sym_suddenLoss: "Sudden vision loss",
    sym_severePain: "Severe eye pain", sym_doubleVision: "Double vision",
  },
  pt: {
    title: "Diário de Visão", subtitle: "Como a sua visão se sente, dia após dia — clareza, sintomas e tempo de tela, resumidos localmente.",
    badgeLocal: "local · privado · 127.0.0.1:11370",
    heroAvg: "clareza média", heroTrend: "tendência", entriesWord: "entradas",
    fieldCaption: "Seu campo visual como um campo de luz — pontos mais brilhantes, dias mais claros.",
    formTitle: "Registrar hoje", date: "Data", eye: "Olho", eyeLeft: "Esquerdo", eyeRight: "Direito", eyeBoth: "Ambos",
    clarity: "Clareza (0–10)", clarityHint: "10 = perfeitamente claro, 0 = não enxerga",
    screenHours: "Horas de tela", symptoms: "Sintomas", notes: "Notas", notesPh: "Algo que vale lembrar…",
    addEntry: "Adicionar entrada", analyze: "Analisar diário", loadDemo: "Carregar demo", clear: "Limpar",
    diaryTitle: "Entradas do diário", emptyDiary: "Nenhuma entrada ainda — adicione acima ou carregue a demo.", remove: "Remover",
    resultsTitle: "Análise", byEye: "Clareza por olho", avg: "média", min: "mín",
    screenAvg: "Tempo médio de tela", highScreen: "clareza em dias com ≥8h de tela", lowScreen: "clareza em dias com <8h de tela",
    trendTitle: "Tendência", firstHalf: "1ª metade", secondHalf: "2ª metade",
    improving: "melhorando", stable: "estável", declining: "piorando",
    symptomFreq: "Frequência de sintomas", noSymptoms: "Nenhum sintoma registrado.", worstDays: "Piores dias",
    urgentTitle: "Sinais de urgência", noUrgent: "Nenhum sinal de urgência nestas entradas.",
    urgentNow: "Procure atendimento oftalmológico urgente agora — não espere consulta de rotina.",
    suggestions: "Sugestões", period: "Período", clarityWord: "clareza", hoursShort: "h de tela",
    disclaimer: "Este diário só resume o que você registra. Ele não substitui um oftalmologista nem qualquer profissional de saúde. Perda súbita de visão, cortina ou sombra, flashes novos com moscas volantes novas, dor ocular intensa ou visão dupla súbita significam atendimento urgente — agora.",
    errorPrefix: "Erro", addedMsg: "Entrada adicionada. Toque em “Analisar diário” para atualizar o resumo.",
    demoLoaded: "Diário demo carregado (entradas fictícias).",
    rec_urgentCare: "Atendimento urgente pelos sinais de alerta acima.",
    rec_bookEyeExam: "Marque um exame de vista — a clareza está caindo.",
    rec_discussFrequentSymptoms: "Mencione os sintomas frequentes na próxima consulta.",
    rec_screenBreaks202020: "Experimente pausas 20-20-20: a cada 20 min, olhe a 6 m por 20 s.",
    rec_keepLogging: "Continue registrando todo dia — padrões pedem algumas semanas.",
    sym_blur: "Visão turva", sym_dryness: "Olho seco", sym_redness: "Vermelhidão", sym_itching: "Coceira",
    sym_burning: "Ardência", sym_tearing: "Lacrimejamento", sym_headache: "Dor de cabeça", sym_eyeStrain: "Cansaço ocular",
    sym_lightSensitivity: "Sensibilidade à luz", sym_halos: "Halos", sym_floaters: "Moscas volantes",
    sym_flashes: "Flashes de luz", sym_curtain: "Cortina / sombra", sym_suddenLoss: "Perda súbita de visão",
    sym_severePain: "Dor ocular intensa", sym_doubleVision: "Visão dupla",
  },
  es: {
    title: "Diario de Visión", subtitle: "Cómo se siente tu visión, día a día — claridad, síntomas y tiempo de pantalla, resumidos localmente.",
    badgeLocal: "local · privado · 127.0.0.1:11370",
    heroAvg: "claridad media", heroTrend: "tendencia", entriesWord: "entradas",
    fieldCaption: "Tu campo visual como un campo de luz — puntos más brillantes, días más claros.",
    formTitle: "Registrar hoy", date: "Fecha", eye: "Ojo", eyeLeft: "Izquierdo", eyeRight: "Derecho", eyeBoth: "Ambos",
    clarity: "Claridad (0–10)", clarityHint: "10 = perfectamente claro, 0 = no ve",
    screenHours: "Horas de pantalla", symptoms: "Síntomas", notes: "Notas", notesPh: "Algo que vale la pena recordar…",
    addEntry: "Añadir entrada", analyze: "Analizar diario", loadDemo: "Cargar demo", clear: "Limpiar",
    diaryTitle: "Entradas del diario", emptyDiary: "Aún no hay entradas — añade una arriba o carga la demo.", remove: "Eliminar",
    resultsTitle: "Análisis", byEye: "Claridad por ojo", avg: "media", min: "mín",
    screenAvg: "Tiempo medio de pantalla", highScreen: "claridad en días con ≥8h de pantalla", lowScreen: "claridad en días con <8h de pantalla",
    trendTitle: "Tendencia", firstHalf: "1ª mitad", secondHalf: "2ª mitad",
    improving: "mejorando", stable: "estable", declining: "empeorando",
    symptomFreq: "Frecuencia de síntomas", noSymptoms: "Ningún síntoma registrado.", worstDays: "Peores días",
    urgentTitle: "Signos de urgencia", noUrgent: "Ningún signo de urgencia en estas entradas.",
    urgentNow: "Busca atención oftalmológica urgente ahora — no esperes una cita de rutina.",
    suggestions: "Sugerencias", period: "Período", clarityWord: "claridad", hoursShort: "h de pantalla",
    disclaimer: "Este diario solo resume lo que registras. No sustituye a un oftalmólogo ni a ningún profesional de la salud. Pérdida súbita de visión, cortina o sombra, destellos nuevos con moscas volantes nuevas, dolor ocular intenso o visión doble súbita significan atención urgente — ahora.",
    errorPrefix: "Error", addedMsg: "Entrada añadida. Pulsa «Analizar diario» para actualizar el resumen.",
    demoLoaded: "Diario demo cargado (entradas ficticias).",
    rec_urgentCare: "Atención urgente por los signos de alarma anteriores.",
    rec_bookEyeExam: "Reserva un examen de la vista — la claridad está bajando.",
    rec_discussFrequentSymptoms: "Menciona los síntomas frecuentes en tu próxima cita.",
    rec_screenBreaks202020: "Prueba pausas 20-20-20: cada 20 min, mira a 6 m durante 20 s.",
    rec_keepLogging: "Sigue registrando a diario — los patrones necesitan semanas.",
    sym_blur: "Visión borrosa", sym_dryness: "Ojo seco", sym_redness: "Enrojecimiento", sym_itching: "Picor",
    sym_burning: "Ardor", sym_tearing: "Lagrimeo", sym_headache: "Dolor de cabeza", sym_eyeStrain: "Cansancio ocular",
    sym_lightSensitivity: "Sensibilidad a la luz", sym_halos: "Halos", sym_floaters: "Moscas volantes",
    sym_flashes: "Destellos", sym_curtain: "Cortina / sombra", sym_suddenLoss: "Pérdida súbita de visión",
    sym_severePain: "Dolor ocular intenso", sym_doubleVision: "Visión doble",
  },
} as const;

export function paginaHtml(): string {
  const i18n = JSON.stringify(DICIONARIOS);
  const symptoms = JSON.stringify(SYMPTOMS);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1137 · Vision Diary</title>
<style>
  * { box-sizing: border-box; }
  body { margin:0; font-family: system-ui, -apple-system, "Segoe UI", sans-serif; color:#e6efff;
    background:
      radial-gradient(900px 520px at 12% -10%, rgba(56,189,248,.28), transparent 60%),
      radial-gradient(820px 520px at 105% 8%, rgba(139,92,246,.26), transparent 60%),
      radial-gradient(700px 500px at 50% 115%, rgba(14,116,233,.20), transparent 60%),
      #070d24; min-height:100vh; }
  .wrap { max-width:1180px; margin:0 auto; padding:22px 18px 44px; }
  header { display:flex; flex-wrap:wrap; gap:14px; align-items:center; justify-content:space-between; }
  .brand { display:flex; gap:14px; align-items:center; flex-wrap:wrap; min-width:0; }
  .logo { width:58px; height:58px; border-radius:16px; flex:0 0 auto;
    background:radial-gradient(circle at 50% 50%, #0b1a44 0 34%, #123 35%, #0a1430 72%);
    border:1px solid rgba(125,211,252,.55); position:relative; box-shadow:0 0 26px rgba(56,189,248,.35); }
  .logo::before { content:""; position:absolute; inset:13px; border-radius:50%;
    background:radial-gradient(circle, #e0f2fe 0 18%, #38bdf8 19% 42%, #1d4ed8 43% 70%, transparent 71%); }
  .logo::after { content:""; position:absolute; width:7px; height:7px; border-radius:50%; background:#fff;
    top:17px; left:34px; box-shadow:0 0 10px #fff; }
  h1 { margin:0; font-size:clamp(26px,4.4vw,40px); letter-spacing:.2px; }
  h1 .num { color:#7dd3fc; }
  .sub { margin:4px 0 0; color:#a9bde8; max-width:640px; line-height:1.45; }
  .pill { display:inline-block; padding:5px 12px; border-radius:999px; font-size:12.5px; color:#bae6fd;
    border:1px solid rgba(125,211,252,.45); background:rgba(14,42,92,.45); margin-top:8px; }
  .langs { display:flex; gap:6px; flex-wrap:wrap; }
  .langs button { cursor:pointer; border-radius:999px; padding:8px 16px; font-weight:700; font-size:14px;
    color:#a9bde8; background:rgba(15,28,66,.6); border:1px solid rgba(125,211,252,.35); }
  .langs button.on { color:#04122e; background:linear-gradient(135deg,#7dd3fc,#38bdf8); border-color:transparent; }
  .grid { display:grid; gap:16px; margin-top:18px; }
  .hero { grid-template-columns: minmax(min(340px,100%), 5fr) minmax(min(320px,100%), 7fr); }
  .cols { grid-template-columns: repeat(auto-fit, minmax(min(330px,100%), 1fr)); }
  .card { background:linear-gradient(160deg, rgba(23,38,88,.72), rgba(10,18,48,.78));
    border:1px solid rgba(125,211,252,.24); border-radius:22px; padding:20px;
    box-shadow:0 18px 44px rgba(0,0,0,.42), inset 0 1px 0 rgba(255,255,255,.07); backdrop-filter: blur(10px); min-width:0; }
  .card h2 { margin:0 0 14px; font-size:18px; color:#bae6fd; }
  /* the visual field: navy disc of luminous dots + fixation cross */
  .field { position:relative; width:min(330px,86vw); aspect-ratio:1; margin:2px auto 10px; border-radius:50%;
    background:radial-gradient(circle at 50% 50%, #10245e 0%, #0a173f 58%, #060e2c 100%);
    border:1px solid rgba(125,211,252,.5); box-shadow:0 0 44px rgba(56,189,248,.30), inset 0 0 60px rgba(2,6,24,.8); overflow:hidden; }
  .field .dot { position:absolute; border-radius:50%; background:#bae6fd; transform:translate(-50%,-50%); }
  .field .cross { position:absolute; left:50%; top:50%; width:26px; height:26px; transform:translate(-50%,-50%); }
  .field .cross::before, .field .cross::after { content:""; position:absolute; background:#facc15; border-radius:2px; }
  .field .cross::before { left:50%; top:0; width:3px; height:100%; transform:translateX(-50%); }
  .field .cross::after { top:50%; left:0; height:3px; width:100%; transform:translateY(-50%); }
  .caption { text-align:center; color:#8fa3d9; font-size:13.5px; line-height:1.45; margin:0; }
  .bignums { display:flex; flex-wrap:wrap; gap:22px; align-items:flex-end; }
  .bignum .v { font-size:clamp(44px,7vw,68px); font-weight:800; line-height:1;
    background:linear-gradient(135deg,#e0f2fe,#38bdf8 60%,#818cf8); -webkit-background-clip:text; background-clip:text; color:transparent; }
  .bignum .k { color:#8fa3d9; font-size:13px; margin-top:6px; text-transform:uppercase; letter-spacing:.08em; }
  .urgent { margin-top:16px; border-radius:16px; padding:14px 16px; line-height:1.5; font-size:14.5px;
    border:1px solid rgba(251,77,109,.65); background:linear-gradient(160deg, rgba(120,10,38,.55), rgba(60,6,26,.6)); }
  .urgent.ok { border-color:rgba(74,222,128,.45); background:linear-gradient(160deg, rgba(8,64,40,.5), rgba(6,36,28,.55)); }
  label { display:block; font-size:13px; color:#a9bde8; margin:12px 0 6px; text-transform:uppercase; letter-spacing:.06em; }
  input, select, textarea { width:100%; padding:11px 12px; border-radius:12px; font-size:15px; color:#e6efff;
    background:rgba(6,13,38,.75); border:1px solid rgba(125,211,252,.32); }
  input[type=range] { padding:0; accent-color:#38bdf8; }
  .row { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr)); gap:12px; }
  .hint { color:#6478ad; font-size:12.5px; margin-top:4px; }
  .syms { display:flex; flex-wrap:wrap; gap:8px; }
  .syms label { margin:0; text-transform:none; letter-spacing:0; font-size:13.5px; cursor:pointer;
    padding:7px 12px; border-radius:999px; border:1px solid rgba(125,211,252,.35); color:#c7d7fb;
    background:rgba(15,28,66,.55); display:inline-flex; gap:7px; align-items:center; }
  .syms input { width:auto; accent-color:#38bdf8; }
  .syms label:has(input:checked) { background:linear-gradient(135deg,#0369a1,#1d4ed8); color:#fff; border-color:transparent; }
  .btns { display:flex; flex-wrap:wrap; gap:10px; margin-top:18px; }
  button.act { cursor:pointer; border:0; border-radius:999px; padding:12px 20px; font-weight:750; font-size:15px;
    color:#04122e; background:linear-gradient(135deg,#7dd3fc,#38bdf8); }
  button.ghost { cursor:pointer; border-radius:999px; padding:12px 18px; font-weight:700; font-size:14.5px;
    color:#bae6fd; background:rgba(15,28,66,.6); border:1px solid rgba(125,211,252,.4); }
  .msg { color:#fde68a; font-size:14px; margin-top:12px; min-height:20px; line-height:1.45; }
  ul.entries { list-style:none; margin:0; padding:0; display:grid; gap:9px; max-height:520px; overflow:auto; }
  ul.entries li { display:flex; flex-wrap:wrap; gap:8px; align-items:center; justify-content:space-between;
    padding:10px 13px; border-radius:14px; background:rgba(8,16,44,.65); border:1px solid rgba(125,211,252,.18); font-size:14px; }
  .tag { padding:2px 9px; border-radius:999px; background:rgba(56,189,248,.18); color:#bae6fd; font-size:12px; }
  .tag.red { background:rgba(251,77,109,.22); color:#fecdd3; }
  .rm { cursor:pointer; border:0; border-radius:999px; padding:5px 11px; font-size:12.5px; font-weight:700;
    color:#fecdd3; background:rgba(120,10,38,.5); }
  .eye3 { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(120px,100%),1fr)); gap:12px; }
  .eye3 .box { border-radius:16px; padding:14px; background:rgba(8,16,44,.65); border:1px solid rgba(125,211,252,.2); }
  .eye3 .v { font-size:32px; font-weight:800; color:#7dd3fc; }
  .eye3 .k { color:#8fa3d9; font-size:12.5px; margin-top:3px; line-height:1.4; }
  .bar { display:grid; grid-template-columns:minmax(110px,1.2fr) 2fr auto; gap:10px; align-items:center; margin:8px 0; font-size:14px; }
  .bar .track { height:12px; border-radius:999px; background:rgba(30,48,102,.8); overflow:hidden; }
  .bar .fill { height:100%; border-radius:999px; background:linear-gradient(90deg,#38bdf8,#818cf8); }
  .lines { line-height:1.65; font-size:15px; }
  .lines b { color:#7dd3fc; }
  footer { margin-top:20px; color:#8fa3d9; font-size:13.5px; line-height:1.6;
    border:1px solid rgba(250,204,21,.4); background:rgba(66,50,4,.28); border-radius:16px; padding:15px 17px; }
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div class="brand">
      <div class="logo" aria-hidden="true"></div>
      <div>
        <h1><span class="num">ARA 1137</span> · <span data-i18n="title"></span></h1>
        <p class="sub" data-i18n="subtitle"></p>
        <span class="pill" data-i18n="badgeLocal"></span>
      </div>
    </div>
    <nav class="langs" aria-label="Language">
      <button type="button" data-lang="en">EN</button>
      <button type="button" data-lang="pt">PT</button>
      <button type="button" data-lang="es">ES</button>
    </nav>
  </header>

  <section class="grid hero">
    <div class="card">
      <div class="field" id="field"><div class="cross"></div></div>
      <p class="caption" data-i18n="fieldCaption"></p>
    </div>
    <div class="card">
      <div class="bignums">
        <div class="bignum"><div class="v" id="bigAvg">—</div><div class="k" data-i18n="heroAvg"></div></div>
        <div class="bignum"><div class="v" id="bigTrend">—</div><div class="k" data-i18n="heroTrend"></div></div>
        <div class="bignum"><div class="v" id="bigCount">—</div><div class="k" data-i18n="entriesWord"></div></div>
      </div>
      <div class="lines" id="heroLines" style="margin-top:16px"></div>
      <div class="urgent ok" id="urgentBox"></div>
    </div>
  </section>

  <section class="grid cols">
    <div class="card">
      <h2 data-i18n="formTitle"></h2>
      <div class="row">
        <div><label for="fDate" data-i18n="date"></label><input id="fDate" type="date"></div>
        <div><label for="fEye" data-i18n="eye"></label>
          <select id="fEye">
            <option value="left" data-i18n="eyeLeft"></option>
            <option value="right" data-i18n="eyeRight"></option>
            <option value="both" selected data-i18n="eyeBoth"></option>
          </select></div>
        <div><label for="fScreen" data-i18n="screenHours"></label>
          <input id="fScreen" type="number" min="0" max="24" step="0.5" value="6"></div>
      </div>
      <label for="fClarity"><span data-i18n="clarity"></span>: <b id="clarityVal">8</b></label>
      <input id="fClarity" type="range" min="0" max="10" step="0.5" value="8">
      <div class="hint" data-i18n="clarityHint"></div>
      <label data-i18n="symptoms"></label>
      <div class="syms" id="syms"></div>
      <label for="fNotes" data-i18n="notes"></label>
      <textarea id="fNotes" rows="2" data-i18n-ph="notesPh"></textarea>
      <div class="btns">
        <button class="act" id="btnAdd" type="button" data-i18n="addEntry"></button>
        <button class="act" id="btnAnalyze" type="button" data-i18n="analyze"></button>
        <button class="ghost" id="btnDemo" type="button" data-i18n="loadDemo"></button>
        <button class="ghost" id="btnClear" type="button" data-i18n="clear"></button>
      </div>
      <div class="msg" id="msg"></div>
    </div>
    <div class="card">
      <h2 data-i18n="diaryTitle"></h2>
      <ul class="entries" id="entries"></ul>
    </div>
  </section>

  <section class="grid cols" id="results"></section>

  <footer data-i18n="disclaimer"></footer>
</div>
<script id="i18n-data" type="application/json">${i18n}</script>
<script>
"use strict";
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var SYMPTOMS = ${symptoms};
var URGENT = ["suddenLoss","curtain","severePain","doubleVision"];
var lang = localStorage.getItem("ara1137-lang") || "en";
if (!I18N[lang]) lang = "en";
var entries = [];
var lastAnalysis = null;
function t(k){ return (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k; }
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
function eyeName(e){ return e==="left" ? t("eyeLeft") : e==="right" ? t("eyeRight") : t("eyeBoth"); }
function isUrgent(e){
  if (e.symptoms.some(function(s){ return URGENT.indexOf(s)>=0; })) return true;
  return e.symptoms.indexOf("flashes")>=0 && e.symptoms.indexOf("floaters")>=0;
}
function drawField(brightness){
  var field = document.getElementById("field");
  field.querySelectorAll(".dot").forEach(function(d){ d.remove(); });
  var n = 13;
  for (var i=0;i<n;i++) for (var j=0;j<n;j++){
    var x = (i+0.5)/n, y = (j+0.5)/n;
    var dx = x-0.5, dy = y-0.5, r = Math.sqrt(dx*dx+dy*dy);
    if (r > 0.47) continue;
    var wave = 0.55 + 0.45*Math.sin((i*7+j*13)%9);
    var a = Math.max(0.08, Math.min(1, brightness * wave * (1-r*0.9)));
    var dot = document.createElement("span");
    dot.className = "dot";
    var size = 4 + a*7;
    dot.style.left = (x*100)+"%"; dot.style.top = (y*100)+"%";
    dot.style.width = size+"px"; dot.style.height = size+"px";
    dot.style.opacity = a.toFixed(2);
    dot.style.boxShadow = "0 0 "+(4+a*12)+"px rgba(125,211,252,"+(0.35+a*0.6)+")";
    field.appendChild(dot);
  }
}
function renderSyms(){
  var checked = {};
  document.querySelectorAll("#syms input:checked").forEach(function(c){ checked[c.value]=true; });
  document.getElementById("syms").innerHTML = SYMPTOMS.map(function(s){
    return '<label><input type="checkbox" value="'+s+'"'+(checked[s]?" checked":"")+'>'+esc(t("sym_"+s))+"</label>";
  }).join("");
}
function renderEntries(){
  var ul = document.getElementById("entries");
  if (!entries.length){ ul.innerHTML = "<li>"+esc(t("emptyDiary"))+"</li>"; return; }
  ul.innerHTML = entries.map(function(e, idx){
    var tags = e.symptoms.map(function(s){
      return '<span class="tag'+(isUrgent(e)?" red":"")+'">'+esc(t("sym_"+s))+"</span>";
    }).join(" ");
    return "<li><span><b>"+esc(e.date)+"</b> · "+esc(eyeName(e.eye))+" · "+esc(t("clarityWord"))+" <b>"+e.clarity+"/10</b> · "+e.screenHours+esc(t("hoursShort"))+
      (tags ? "<br>"+tags : "") + (e.notes ? "<br><i>"+esc(e.notes)+"</i>" : "") +
      '</span><button class="rm" type="button" data-rm="'+idx+'">'+esc(t("remove"))+"</button></li>";
  }).join("");
  ul.querySelectorAll("[data-rm]").forEach(function(b){
    b.addEventListener("click", function(){
      entries.splice(Number(b.getAttribute("data-rm")), 1);
      renderEntries();
    });
  });
}
function renderResults(a){
  lastAnalysis = a;
  var s = a.summary;
  document.getElementById("bigAvg").textContent = s.avgClarity.toFixed(2);
  document.getElementById("bigTrend").textContent = (s.trend.delta>=0?"+":"")+s.trend.delta.toFixed(2);
  document.getElementById("bigCount").textContent = s.entryCount;
  drawField(Math.max(0.15, s.avgClarity/10));
  document.getElementById("heroLines").innerHTML =
    esc(t("period"))+": <b>"+esc(s.firstDate)+" → "+esc(s.lastDate)+"</b><br>"+
    esc(t("trendTitle"))+": <b>"+s.trend.firstHalfAvg.toFixed(2)+" → "+s.trend.secondHalfAvg.toFixed(2)+"</b> ("+esc(t(s.trend.direction))+")<br>"+
    esc(t("screenAvg"))+": <b>"+s.avgScreenHours.toFixed(2)+"h</b> · "+esc(t("highScreen"))+": <b>"+(s.clarityHighScreen===null?"—":s.clarityHighScreen.toFixed(2))+"</b> · "+esc(t("lowScreen"))+": <b>"+(s.clarityLowScreen===null?"—":s.clarityLowScreen.toFixed(2))+"</b>";
  var box = document.getElementById("urgentBox");
  if (s.urgentAlerts.length){
    box.className = "urgent";
    box.innerHTML = "<b>"+esc(t("urgentTitle"))+":</b> " + s.urgentAlerts.map(function(al){
      return esc(al.date)+" ("+esc(eyeName(al.eye))+") — "+al.signs.map(function(x){ return esc(t("sym_"+x)); }).join(" + ");
    }).join("; ") + "<br><b>"+esc(t("urgentNow"))+"</b>";
  } else {
    box.className = "urgent ok";
    box.textContent = t("noUrgent");
  }
  function eyeBox(label, st){
    return '<div class="box"><div class="v">'+(st.avgClarity===null?"—":st.avgClarity.toFixed(2))+'</div><div class="k">'+
      esc(label)+" · "+esc(t("avg"))+" · n="+st.count+" · "+esc(t("min"))+" "+(st.minClarity===null?"—":st.minClarity)+"</div></div>";
  }
  var freq = s.symptomFrequency.length ? s.symptomFrequency.map(function(f){
    return '<div class="bar"><span>'+esc(t("sym_"+f.symptom))+'</span><span class="track"><span class="fill" style="display:block;width:'+f.pct+'%"></span></span><b>'+f.count+"× · "+f.pct+"%</b></div>";
  }).join("") : "<p>"+esc(t("noSymptoms"))+"</p>";
  var worst = s.worstDays.map(function(e){
    return "<div>"+esc(e.date)+" · "+esc(eyeName(e.eye))+" · <b>"+e.clarity+"/10</b> · "+e.screenHours+esc(t("hoursShort"))+
      (e.symptoms.length ? " · "+e.symptoms.map(function(x){ return esc(t("sym_"+x)); }).join(", ") : "")+"</div>";
  }).join("");
  document.getElementById("results").innerHTML =
    '<div class="card"><h2>'+esc(t("resultsTitle"))+" — "+esc(t("byEye"))+'</h2><div class="eye3">'+
      eyeBox(t("eyeLeft"), s.byEye.left)+eyeBox(t("eyeRight"), s.byEye.right)+eyeBox(t("eyeBoth"), s.byEye.both)+
    '</div><div class="lines" style="margin-top:14px">'+esc(t("trendTitle"))+": "+esc(t("firstHalf"))+" <b>"+s.trend.firstHalfAvg.toFixed(2)+"</b> → "+esc(t("secondHalf"))+" <b>"+s.trend.secondHalfAvg.toFixed(2)+"</b> ("+esc(t(s.trend.direction))+")</div></div>"+
    '<div class="card"><h2>'+esc(t("symptomFreq"))+"</h2>"+freq+"</div>"+
    '<div class="card"><h2>'+esc(t("worstDays"))+'</h2><div class="lines">'+worst+
      '</div><h2 style="margin-top:18px">'+esc(t("suggestions"))+'</h2><div class="lines">'+
      s.recommendations.map(function(r){ return "• "+esc(t("rec_"+r)); }).join("<br>")+"</div></div>";
}
function applyLang(next){
  lang = I18N[next] ? next : "en";
  localStorage.setItem("ara1137-lang", lang);
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1137 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-i18n-ph]").forEach(function(el){ el.placeholder = t(el.getAttribute("data-i18n-ph")); });
  document.querySelectorAll(".langs button").forEach(function(b){
    b.classList.toggle("on", b.getAttribute("data-lang") === lang);
  });
  renderSyms(); renderEntries();
  if (lastAnalysis) renderResults(lastAnalysis);
}
function msg(text){ document.getElementById("msg").textContent = text; }
async function analyzeNow(){
  try {
    var r = await fetch("/api/analyze", { method:"POST", headers:{"content-type":"application/json"},
      body: JSON.stringify({ entries: entries }) });
    var data = await r.json();
    if (!r.ok) throw new Error(data.error || r.status);
    entries = data.entries;
    renderEntries(); renderResults(data); msg("");
  } catch (e) { msg(t("errorPrefix")+": "+e.message); }
}
async function loadDemo(){
  try {
    var r = await fetch("/api/demo");
    var data = await r.json();
    entries = data.entries;
    renderEntries(); renderResults(data); msg(t("demoLoaded"));
  } catch (e) { msg(t("errorPrefix")+": "+e.message); }
}
document.querySelectorAll(".langs button").forEach(function(b){
  b.addEventListener("click", function(){ applyLang(b.getAttribute("data-lang")); });
});
document.getElementById("fClarity").addEventListener("input", function(ev){
  document.getElementById("clarityVal").textContent = ev.target.value;
  drawField(Math.max(0.15, Number(ev.target.value)/10));
});
document.getElementById("btnAdd").addEventListener("click", function(){
  var syms = [];
  document.querySelectorAll("#syms input:checked").forEach(function(c){ syms.push(c.value); });
  entries.push({
    date: document.getElementById("fDate").value,
    eye: document.getElementById("fEye").value,
    clarity: Number(document.getElementById("fClarity").value),
    symptoms: syms,
    screenHours: Number(document.getElementById("fScreen").value || 0),
    notes: document.getElementById("fNotes").value
  });
  entries.sort(function(a,b){ return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
  renderEntries(); msg(t("addedMsg"));
});
document.getElementById("btnAnalyze").addEventListener("click", analyzeNow);
document.getElementById("btnDemo").addEventListener("click", loadDemo);
document.getElementById("btnClear").addEventListener("click", function(){
  entries = []; lastAnalysis = null; renderEntries();
  document.getElementById("results").innerHTML = "";
  document.getElementById("bigAvg").textContent = "—";
  document.getElementById("bigTrend").textContent = "—";
  document.getElementById("bigCount").textContent = "—";
  msg("");
});
document.getElementById("fDate").value = new Date().toISOString().slice(0,10);
drawField(0.8);
applyLang(lang);
loadDemo();
</script>
</body>
</html>
`;
}
