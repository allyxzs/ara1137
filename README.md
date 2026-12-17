# ARA 1137 · Vision Diary

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1137 logo">

**How your vision feels, day by day — clarity, symptoms and screen
time, summarised on your own machine.**

ARA 1137 is a local, private diary of vision evolution and symptoms
(family ARA 11xx — People, Care & Well-Being). You log each day's
eye (left / right / both), clarity from 0 to 10, symptoms, screen
hours and notes; it answers with per-eye clarity averages, symptom
frequency, a first-half vs second-half trend, your worst days, a
screen-time split — and loud alerts for urgent signs.

> ⚠️ **Honest limit:** this is a diary, not a diagnosis. It only
> summarises what you record and **does not replace an
> ophthalmologist** or any health professional. **Sudden vision
> loss is an emergency.** A curtain or shadow over your vision, new
> flashes together with new floaters, severe eye pain or sudden
> double vision also mean urgent eye care — now, not at the next
> routine appointment.

![Vision Diary page](assets/print.png)

## What it does

- **Diary entries** — `{date, eye, clarity 0–10, symptoms[],
  screenHours, notes}`, validated (real dates, known symptoms).
- **Per-eye averages** — left, right and both-eyes clarity mean,
  minimum and count.
- **Symptom frequency** — how often each of the 16 tracked symptoms
  appears, as count and percentage of entries.
- **Trend** — average clarity of the first half vs the second half
  of the diary: improving, stable or declining.
- **Worst days** — the three lowest-clarity entries.
- **Screen split** — clarity on ≥8h-screen days vs <8h days.
- **Urgent-sign alerts** — sudden vision loss, curtain/shadow,
  severe eye pain or sudden double vision on their own; new flashes
  **together with** new floaters. Each alert says: seek urgent care.
- **Suggestions** — book an eye exam when clarity trends down,
  mention frequent symptoms, 20-20-20 screen breaks, keep logging.

Tracked symptoms: `blur`, `dryness`, `redness`, `itching`,
`burning`, `tearing`, `headache`, `eyeStrain`, `lightSensitivity`,
`halos`, `floaters`, `flashes`, `curtain`, `suddenLoss`,
`severePain`, `doubleVision`.

## Demo (fictional entries, fixed date)

```console
$ ./bin/ara1137 demo
ARA 1137 Vision Diary — demo (fictional entries) (2026-12-17)
Entries: 14 · Period: 2026-12-01 → 2026-12-14 · Average clarity: 7.54/10
  Left eye         n=4  6.88/10  min 6
  Right eye        n=3  7.83/10  min 7
  Both eyes        n=7  7.79/10  min 6
Average screen time: 7.29 h/day · clarity on ≥8h-screen days: 7 · clarity on <8h-screen days: 7.94
Trend (1st half → 2nd half): 8.21 → 6.86 (Δ -1.35, declining)

Symptom frequency:
  dryness            4×  28.57%
  blur               3×  21.43%
  ...
URGENT alerts: 1
  ⚠ 2026-12-14 (left) flashes + floaters — new flashes together with new floaters
  Seek urgent eye care now — do not wait for a routine appointment.
```

The last demo entry deliberately contains new flashes + floaters so
the urgent alert is visible. Reports also speak Portuguese and
Spanish: `./bin/ara1137 demo --lang pt` / `--lang es`.

![Clarity chart](assets/grafico.svg)

## Run it

Requires Node.js 22+ (native TypeScript type stripping). Zero
dependencies, no build step, nothing leaves your machine.

```bash
./bin/ara1137 demo                          # offline demo
./bin/ara1137 demo --json                   # demo as JSON
./bin/ara1137 analyze exemplo/diario.json    # analyse your diary file
./bin/ara1137 analyze diario.json --lang pt  # report in Portuguese
./bin/ara1137 grafico > assets/grafico.svg   # regenerate the chart
./bin/ara1137 serve                         # page + API (below)
./bin/ara1137 --version
make test                                   # node --test tests/*.test.ts
make check                                  # tests + deterministic chart diff
```

Input JSON is an array of entries or `{"entries":[...]}` — see
[`exemplo/diario.json`](exemplo/diario.json).

## Web page and API

`./bin/ara1137 serve` opens a navy visual-field page — a disc of
luminous dots around a fixation cross that brightens with your
average clarity — at **http://127.0.0.1:11370/** (localhost only).
Add entries in the form, analyse through the API, load the demo.
The interface is complete in **English (default), Portuguese and
Spanish**, with a visible EN/PT/ES selector and the preference
saved in `localStorage`.

| Route | What |
|---|---|
| `GET /` | trilingual diary page |
| `GET /api/health` | `{"ok":true,"agente":"ara1137","porta":11370}` |
| `GET /api/demo` | fictional demo analysis as JSON |
| `POST /api/analyze` | body `{"entries":[...]}` → full analysis |

## Tests

```bash
make check
```

Core analysis (per-eye averages, trend, worst days, symptom
frequency), urgent-sign rules, validation, HTTP API
(health/demo/analyze/errors), trilingual dictionaries with identical
key sets, and the three READMEs linking to each other.

## Privacy

Local and private by design: the server binds only to `127.0.0.1`,
there are no external requests, no CDN, no telemetry, no accounts.
Your diary stays in your files and your browser tab.

## Limits

- A diary summarises self-reported feelings; it cannot examine
  eyes, measure acuity or diagnose anything.
- Clarity 0–10 is subjective — useful for your own patterns and for
  showing a professional, not comparable between people.
- Urgent-sign detection covers the listed red flags only; absence
  of an alert is not a clean bill of health. When in doubt, seek
  care.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
