# ARA 1137 · Diario de Visión

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="Logo de ARA 1137">

**Cómo se siente tu visión, día a día — claridad, síntomas y tiempo
de pantalla, resumidos en tu propia máquina.**

ARA 1137 es un diario local y privado de evolución y síntomas de la
visión (familia ARA 11xx — Personas, Cuidado y Bienestar).
Registras el ojo del día (izquierdo / derecho / ambos), la claridad
de 0 a 10, síntomas, horas de pantalla y notas; responde con
medias de claridad por ojo, frecuencia de síntomas, tendencia de la
1ª mitad contra la 2ª mitad, tus peores días, un recorte por tiempo
de pantalla — y alertas bien visibles de signos de urgencia.

> ⚠️ **Límite honesto:** esto es un diario, no un diagnóstico. Solo
> resume lo que registras y **no sustituye a un oftalmólogo** ni a
> ningún profesional de la salud. **La pérdida súbita de visión es
> una urgencia.** Una cortina o sombra sobre la visión, destellos
> nuevos junto con moscas volantes nuevas, dolor ocular intenso o
> visión doble súbita también significan atención oftalmológica
> urgente — ahora, no en la próxima cita de rutina.

![Página del Diario de Visión](assets/print.png)

## Qué hace

- **Entradas del diario** — `{date, eye, clarity 0–10, symptoms[],
  screenHours, notes}`, validadas (fechas reales, síntomas conocidos).
- **Medias por ojo** — claridad media, mínima y conteo del ojo
  izquierdo, derecho y de ambos.
- **Frecuencia de síntomas** — cuántas veces aparece cada uno de
  los 16 síntomas seguidos, en conteo y % de las entradas.
- **Tendencia** — claridad media de la 1ª mitad contra la 2ª mitad
  del diario: mejorando, estable o empeorando.
- **Peores días** — las tres entradas de menor claridad.
- **Recorte de pantalla** — claridad en días con ≥8h de pantalla
  contra días con <8h.
- **Alertas de urgencia** — pérdida súbita de visión,
  cortina/sombra, dolor ocular intenso o visión doble súbita por sí
  solos; destellos nuevos **junto con** moscas volantes nuevas.
  Cada alerta dice: busca atención urgente.
- **Sugerencias** — reservar un examen de la vista cuando la
  claridad baja, mencionar síntomas frecuentes, pausas 20-20-20,
  seguir registrando.

Síntomas seguidos: `blur`, `dryness`, `redness`, `itching`,
`burning`, `tearing`, `headache`, `eyeStrain`, `lightSensitivity`,
`halos`, `floaters`, `flashes`, `curtain`, `suddenLoss`,
`severePain`, `doubleVision`.

## Demo (entradas ficticias, fecha fija)

```console
$ ./bin/ara1137 demo --lang es
ARA 1137 Diario de Visión — demo (entradas ficticias) (2026-12-17)
Entradas: 14 · Período: 2026-12-01 → 2026-12-14 · Claridad media: 7.54/10
  Ojo izquierdo    n=4  6.88/10  mín 6
  Ojo derecho      n=3  7.83/10  mín 7
  Ambos ojos       n=7  7.79/10  mín 6
Tiempo medio de pantalla: 7.29 h/día · claridad en días con ≥8h de pantalla: 7 · claridad en días con <8h de pantalla: 7.94
Tendencia (1ª mitad → 2ª mitad): 8.21 → 6.86 (Δ -1.35, empeorando)

Frecuencia de síntomas:
  dryness            4×  28.57%
  blur               3×  21.43%
  ...
Alertas URGENTES: 1
  ⚠ 2026-12-14 (left) flashes + floaters — new flashes together with new floaters
  Busca atención oftalmológica urgente ahora — no esperes una cita de rutina.
```

La última entrada de la demo contiene a propósito destellos nuevos
+ moscas volantes nuevas para que la alerta urgente se vea. Los
informes también hablan inglés y portugués: `./bin/ara1137 demo` /
`--lang pt`.

![Gráfico de claridad](assets/grafico.svg)

## Cómo ejecutarlo

Requiere Node.js 22+ (type stripping nativo de TypeScript). Cero
dependencias, sin build, nada sale de tu máquina.

```bash
./bin/ara1137 demo                          # demo sin conexión
./bin/ara1137 demo --json                   # demo en JSON
./bin/ara1137 analyze exemplo/diario.json    # analiza tu archivo de diario
./bin/ara1137 analyze diario.json --lang es  # informe en español
./bin/ara1137 grafico > assets/grafico.svg   # regenera el gráfico
./bin/ara1137 serve                         # página + API (abajo)
./bin/ara1137 --version
make test                                   # node --test tests/*.test.ts
make check                                  # pruebas + diff del gráfico determinístico
```

El JSON de entrada es un array de entradas o `{"entries":[...]}` —
mira [`exemplo/diario.json`](exemplo/diario.json).

## Página web y API

`./bin/ara1137 serve` abre una página de campo visual azul marino
— un disco de puntos luminosos alrededor de una cruz de fijación
que brilla según tu claridad media — en **http://127.0.0.1:11370/**
(solo localhost). Añade entradas en el formulario, analiza por la
API, carga la demo. La interfaz es completa en **inglés (por
defecto), portugués y español**, con selector EN/PT/ES visible y
preferencia guardada en `localStorage`.

| Ruta | Qué |
|---|---|
| `GET /` | página trilingüe del diario |
| `GET /api/health` | `{"ok":true,"agente":"ara1137","porta":11370}` |
| `GET /api/demo` | análisis de la demo ficticia en JSON |
| `POST /api/analyze` | cuerpo `{"entries":[...]}` → análisis completo |

## Pruebas

```bash
make check
```

Núcleo del análisis (medias por ojo, tendencia, peores días,
frecuencia de síntomas), reglas de urgencia, validación, API HTTP
(health/demo/analyze/errores), diccionarios trilingües con el mismo
conjunto de claves y los tres README enlazándose entre sí.

## Privacidad

Local y privado por diseño: el servidor escucha solo en
`127.0.0.1`, no hay peticiones externas, CDN, telemetría ni
cuentas. Tu diario queda en tus archivos y en tu pestaña del
navegador.

## Límites

- Un diario resume sensaciones autorreportadas; no examina ojos,
  no mide agudeza ni diagnostica nada.
- La claridad 0–10 es subjetiva — útil para tus patrones y para
  mostrarla a un profesional, no comparable entre personas.
- La detección de urgencia cubre solo los signos listados; la
  ausencia de alerta no es un certificado de salud. Ante la duda,
  busca atención.

## Licencia

MIT © 2026 allyxzs — mira [LICENSE](LICENSE).
