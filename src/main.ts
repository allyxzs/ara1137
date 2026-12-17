// main.ts — CLI of ARA 1137 Vision Diary (Diário de Visão).
//
//   bin/ara1137 demo [--json] [--lang en|pt|es]
//   bin/ara1137 analyze exemplo/diario.json [--json] [--lang en|pt|es]
//   bin/ara1137 grafico [file.svg]
//   bin/ara1137 serve [--porta 11370]
//   bin/ara1137 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analyze, ErroVisao, SYMPTOMS } from "./visao.ts";
import { executarDemo, relatorio } from "./demo.ts";
import type { Lang } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1137 · Vision Diary ${VERSAO}
A diary of how your vision feels — local and private.

Log date, eye (left/right/both), clarity 0–10, symptoms, screen
hours and notes; get per-eye clarity averages, symptom frequency,
first-half vs second-half trend, worst days and urgent-sign alerts
(sudden vision loss, curtain/shadow, new flashes + new floaters,
severe eye pain, sudden double vision → urgent care, now). It only
summarises what you write and does not replace an ophthalmologist.

Usage:
  ./bin/ara1137 demo [--lang en|pt|es]        offline demo (fictional entries)
  ./bin/ara1137 demo --json                   the same demo as JSON
  ./bin/ara1137 analyze exemplo/diario.json    analyse a diary JSON file
  ./bin/ara1137 analyze file.json --json      full analysis as JSON
  ./bin/ara1137 grafico                       print assets/grafico.svg
  ./bin/ara1137 grafico out.svg               write the chart to out.svg
  ./bin/ara1137 serve                         diary page at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1137 --version                     version
  ./bin/ara1137 help                          this help

Input JSON: an array of entries, or {"entries":[...]}. Each entry:
  date (YYYY-MM-DD), eye ("left"|"right"|"both"), clarity (0–10),
  symptoms (array), screenHours (0–24), notes.
Symptoms: ${SYMPTOMS.join(", ")}.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

function langDe(args: string[]): Lang {
  const l = opcao(args, "--lang") ?? "en";
  if (l !== "en" && l !== "pt" && l !== "es") throw new ErroVisao("--lang must be en, pt or es");
  return l;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1137 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorio(demo, langDe(rest)).trimEnd());
    } else if (cmd === "analyze" || cmd === "analisar") {
      const file = rest.find((a) => !a.startsWith("--") && a !== opcao(rest, "--lang"));
      if (!file) throw new ErroVisao("usage: ara1137 analyze <diary.json> [--json] [--lang en|pt|es]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroVisao(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const analise = analyze(parsed);
      const titulo = langDe(rest) === "pt" ? `análise de ${file}` : langDe(rest) === "es" ? `análisis de ${file}` : `analysis of ${file}`;
      console.log(rest.includes("--json") ? JSON.stringify(analise, null, 2) : relatorio(analise, langDe(rest), titulo).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroVisao("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
