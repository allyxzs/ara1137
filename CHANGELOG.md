# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1137 Vision Diary (Diário de Visão), family
  11xx Pessoas, Cuidado & Bem-Estar.
- Diary entries (date, eye, clarity 0–10, symptoms, screen hours,
  notes) become per-eye clarity averages, symptom frequency,
  first-half vs second-half trend, worst days, screen-time split
  and urgent-sign alerts (sudden vision loss, curtain/shadow, new
  flashes + new floaters, severe eye pain, sudden double vision).
- CLI: `demo`, `analyze <diary.json>`, `grafico`, `serve`,
  `--version`, `--lang en|pt|es` for reports.
- Local API on 127.0.0.1:11370 (`/api/health`, `/api/demo`,
  `POST /api/analyze`) and a trilingual navy visual-field page
  (EN default, PT, ES) with a saved language preference.
- Deterministic demo (14 fictional entries, 2026-12-17) and chart.
- Honest limit: a diary, not a diagnosis — it does not replace an
  ophthalmologist; sudden vision loss is an emergency.
