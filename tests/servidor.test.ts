import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1137", porta: 11370 });
});

test("GET /api/demo returns the fictional diary analysis", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.summary.entryCount, 14);
  assert.equal(d.summary.urgentAlerts.length, 1);
});

test("POST /api/analyze analyses user entries and flags urgency", async () => {
  const r = await fetch(`${baseUrl}/api/analyze`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ entries: [
      { date: "2026-12-01", eye: "both", clarity: 9, symptoms: [], screenHours: 4 },
      { date: "2026-12-02", eye: "left", clarity: 2, symptoms: ["curtain"], screenHours: 2 },
    ] }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.summary.urgentAlerts.length, 1);
  assert.equal(d.summary.byEye.left.avgClarity, 2);
});

test("POST /api/analyze rejects invalid JSON and invalid entries", async () => {
  const bad = await fetch(`${baseUrl}/api/analyze`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/analyze`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ entries: [{ date: "2026-12-01", eye: "left", clarity: 99 }] }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual visual-field page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1137"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  assert.ok(html.includes('id="field"'));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
