# ARA 1137 · Diário de Visão

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="Logo do ARA 1137">

**Como a sua visão se sente, dia após dia — clareza, sintomas e
tempo de tela, resumidos na sua própria máquina.**

O ARA 1137 é um diário local e privado de evolução e sintomas de
visão (família ARA 11xx — Pessoas, Cuidado & Bem-Estar). Você
registra o olho do dia (esquerdo / direito / ambos), a clareza de 0
a 10, sintomas, horas de tela e notas; ele responde com médias de
clareza por olho, frequência de sintomas, tendência da 1ª metade
contra a 2ª metade, seus piores dias, um recorte por tempo de tela
— e alertas bem visíveis de sinais de urgência.

> ⚠️ **Limite honesto:** isto é um diário, não um diagnóstico. Ele
> só resume o que você registra e **não substitui um
> oftalmologista** nem qualquer profissional de saúde. **Perda
> súbita de visão é urgência.** Cortina ou sombra sobre a visão,
> flashes novos junto com moscas volantes novas, dor ocular intensa
> ou visão dupla súbita também significam atendimento
> oftalmológico urgente — agora, não na próxima consulta de rotina.

![Página do Diário de Visão](assets/print.png)

## O que ele faz

- **Entradas do diário** — `{date, eye, clarity 0–10, symptoms[],
  screenHours, notes}`, validadas (datas reais, sintomas conhecidos).
- **Médias por olho** — clareza média, mínima e contagem do olho
  esquerdo, direito e de ambos.
- **Frequência de sintomas** — quantas vezes cada um dos 16
  sintomas acompanhados aparece, em contagem e % das entradas.
- **Tendência** — clareza média da 1ª metade contra a 2ª metade do
  diário: melhorando, estável ou piorando.
- **Piores dias** — as três entradas de menor clareza.
- **Recorte de tela** — clareza em dias com ≥8h de tela contra dias
  com <8h.
- **Alertas de urgência** — perda súbita de visão, cortina/sombra,
  dor ocular intensa ou visão dupla súbita sozinhos; flashes novos
  **junto com** moscas volantes novas. Cada alerta diz: procure
  atendimento urgente.
- **Sugestões** — marcar exame de vista quando a clareza cai,
  mencionar sintomas frequentes, pausas 20-20-20, seguir registrando.

Sintomas acompanhados: `blur`, `dryness`, `redness`, `itching`,
`burning`, `tearing`, `headache`, `eyeStrain`, `lightSensitivity`,
`halos`, `floaters`, `flashes`, `curtain`, `suddenLoss`,
`severePain`, `doubleVision`.

## Demo (entradas fictícias, data fixa)

```console
$ ./bin/ara1137 demo --lang pt
ARA 1137 Diário de Visão — demo (entradas fictícias) (2026-12-17)
Entradas: 14 · Período: 2026-12-01 → 2026-12-14 · Clareza média: 7.54/10
  Olho esquerdo    n=4  6.88/10  mín 6
  Olho direito     n=3  7.83/10  mín 7
  Ambos os olhos   n=7  7.79/10  mín 6
Tempo médio de tela: 7.29 h/dia · clareza em dias com ≥8h de tela: 7 · clareza em dias com <8h de tela: 7.94
Tendência (1ª metade → 2ª metade): 8.21 → 6.86 (Δ -1.35, piorando)

Frequência de sintomas:
  dryness            4×  28.57%
  blur               3×  21.43%
  ...
Alertas URGENTES: 1
  ⚠ 2026-12-14 (left) flashes + floaters — new flashes together with new floaters
  Procure atendimento oftalmológico urgente agora — não espere consulta de rotina.
```

A última entrada da demo contém de propósito flashes novos + moscas
volantes novas para o alerta urgente aparecer. Os relatórios também
falam inglês e espanhol: `./bin/ara1137 demo` / `--lang es`.

![Gráfico de clareza](assets/grafico.svg)

## Como rodar

Requer Node.js 22+ (type stripping nativo de TypeScript). Zero
dependências, sem build, nada sai da sua máquina.

```bash
./bin/ara1137 demo                          # demo offline
./bin/ara1137 demo --json                   # demo em JSON
./bin/ara1137 analyze exemplo/diario.json    # analisa seu arquivo de diário
./bin/ara1137 analyze diario.json --lang pt  # relatório em português
./bin/ara1137 grafico > assets/grafico.svg   # regenera o gráfico
./bin/ara1137 serve                         # página + API (abaixo)
./bin/ara1137 --version
make test                                   # node --test tests/*.test.ts
make check                                  # testes + diff do gráfico determinístico
```

O JSON de entrada é um array de entradas ou `{"entries":[...]}` —
veja [`exemplo/diario.json`](exemplo/diario.json).

## Página web e API

`./bin/ara1137 serve` abre uma página de campo visual azul-marinho
— um disco de pontos luminosos em volta de uma cruz de fixação que
brilha conforme a sua clareza média — em
**http://127.0.0.1:11370/** (só localhost). Adicione entradas no
formulário, analise pela API, carregue a demo. A interface é
completa em **inglês (padrão), português e espanhol**, com seletor
EN/PT/ES visível e preferência salva em `localStorage`.

| Rota | O quê |
|---|---|
| `GET /` | página trilíngue do diário |
| `GET /api/health` | `{"ok":true,"agente":"ara1137","porta":11370}` |
| `GET /api/demo` | análise da demo fictícia em JSON |
| `POST /api/analyze` | corpo `{"entries":[...]}` → análise completa |

## Testes

```bash
make check
```

Núcleo da análise (médias por olho, tendência, piores dias,
frequência de sintomas), regras de urgência, validação, API HTTP
(health/demo/analyze/erros), dicionários trilíngues com o mesmo
conjunto de chaves e os três READMEs se linkando.

## Privacidade

Local e privado por desenho: o servidor escuta só em `127.0.0.1`,
não há requisições externas, CDN, telemetria nem contas. Seu diário
fica nos seus arquivos e na sua aba do navegador.

## Limites

- Um diário resume sensações autorrelatadas; ele não examina olhos,
  não mede acuidade nem diagnostica nada.
- Clareza 0–10 é subjetiva — útil para os seus padrões e para
  mostrar a um profissional, não comparável entre pessoas.
- A detecção de urgência cobre só os sinais listados; ausência de
  alerta não é atestado de saúde. Na dúvida, procure atendimento.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
