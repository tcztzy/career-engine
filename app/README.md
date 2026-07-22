# career-engine dashboard

Local Electron dashboard for this repository.

This app is a thin layer over markdown files and backend harness protocols. Markdown files remain the durable source of truth. ACP is the required boundary for Codex, Claude Code, and future agent harnesses. The app should read, summarize, display, and send prompts through ACP; it should not become a separate workflow engine or a direct provider SDK client.

The UI uses a modern dashboard stack:

- Electron shell for local files and dialogs
- React + Vite renderer
- Recharts for overview and trace charts
- Leaflet + React Leaflet for the interactive map view
- `@agentclientprotocol/sdk` for ACP client communication
- `@agentclientprotocol/claude-agent-acp` for Claude Code / Claude Agent SDK access through ACP
- `@agentclientprotocol/codex-acp` for Codex access through ACP
- shadcn/Tremor-style dashboard layout patterns, kept as local CSS instead of a heavier component framework

The dashboard is read-only for career workspace files. It reads:

- `targets.md`
- `targets/*.md`
- `logs/acp-events.jsonl` as the default append-only ACP usage event log
- an optional legacy JSONL usage file selected from the UI

The dashboard watches those local sources while the Electron window is open. When a watched Markdown file or usage log changes, the renderer reloads the same read-only summary data and updates the charts.

Target charts prefer `target.v1` frontmatter in `targets/*.md`. The app validates that metadata for required fields, controlled enum values, `YYYY-MM-DD` dates, inline list fields, and snake_case tags. It reports drift in the Front Matter Health panel; it does not rewrite target notes.

The map view reads optional `locations` from `target.v1` frontmatter, for example `locations: [shanghai_china, germany]`. It renders those points with Leaflet over OpenStreetMap tiles. If a target has no structured locations, the app uses conservative keyword inference from the target note and counts the source as inferred. Unmapped targets remain visible as an explicit count.

It can also start Claude and Codex ACP subprocesses from the Harness panel. Those paths use `claude-agent-acp` and `codex-acp` as backend agents and ACP `ClientSideConnection` as the app-side client. The first version is conservative: it sends text prompts, receives `session/update` messages, and rejects tool permissions by default until an explicit permission UI exists.

## ACP-first rule

All live LLM calls in this app should go through ACP harnesses. Do not add direct OpenAI, Anthropic, or other provider SDK calls to the Electron app. Usage views aggregate from ACP `session/update` messages written to `logs/acp-events.jsonl`. Legacy request logs may still be imported, but they are not the primary path.

## Run

```bash
cd app
npm install
npm start
```

## Test

```bash
cd app
npm test
```

## Legacy LLM trace JSONL

Each line should be one JSON object. Prefer `schema: "llm-trace.v1"`. This format is for historical or external request logs, not new live harness calls.

Timing fields may be explicit (`ttft_ms`, `e2e_latency_ms`) or derived from timestamps (`started_at`, `first_token_at`, `ended_at`). The parser accepts either flat token fields or a nested `usage` object.

```json
{"schema":"llm-trace.v1","request_id":"req-001","timestamp":"2026-06-17T10:00:00Z","started_at":"2026-06-17T10:00:00.000Z","first_token_at":"2026-06-17T10:00:00.620Z","ended_at":"2026-06-17T10:00:02.320Z","provider":"openai","model":"gpt-5","operation":"chat.completions","stream":true,"usage":{"input_tokens":1200,"output_tokens":300},"cost_usd":0.42,"status":"ok"}
{"schema":"llm-trace.v1","request_id":"req-002","timestamp":"2026-06-17T10:03:00Z","provider":"anthropic","model":"claude-sonnet","prompt_tokens":2000,"completion_tokens":500,"cost":0.51,"ttft_ms":840,"e2e_latency_ms":3400}
```

Supported fields:

| Meaning | Accepted fields |
| --- | --- |
| schema | `schema` |
| request id | `request_id`, `requestId`, `id` |
| time | `timestamp`, `ts`, `created_at` |
| provider | `provider` |
| model | `model` |
| operation | `operation`, `method`, `endpoint` |
| streaming | `stream`, `streaming` |
| input tokens | `input_tokens`, `prompt_tokens`, `inputTokens`, `promptTokens`, `usage.input_tokens`, `usage.prompt_tokens` |
| output tokens | `output_tokens`, `completion_tokens`, `outputTokens`, `completionTokens`, `usage.output_tokens`, `usage.completion_tokens` |
| total tokens | `total_tokens`, `totalTokens`, `usage.total_tokens` |
| cost | `cost_usd`, `costUsd`, `cost` |
| TTFT | `ttft_ms`, `ttftMs`, `time_to_first_token_ms`, or `started_at` + `first_token_at` |
| e2e latency | `e2e_latency_ms`, `e2eLatencyMs`, `latency_ms`, `duration_ms`, `latencyMs`, `durationMs`, or `started_at` + `ended_at` |
| status | `status`, `outcome`, `error` |

Derived metrics:

- `generationMs = e2eLatencyMs - ttftMs`
- `itlMs = generationMs / (outputTokens - 1)`
- `decodeTps = (outputTokens - 1) / generationSeconds`
- `requestTps = outputTokens / e2eLatencySeconds`
- `rps = requestCount / traceWallClockSeconds`

## ACP usage updates

The default `logs/acp-events.jsonl` file contains native ACP JSON-RPC messages from career-engine harness activity:

```json
{"jsonrpc":"2.0","method":"session/update","timestamp":"2026-06-17T10:05:00Z","params":{"sessionId":"sess-codex","update":{"sessionUpdate":"usage_update","used":53000,"size":200000,"cost":{"amount":0.045,"currency":"USD"}}}}
```

The app persists only usage-bearing `session/update` rows. It does not persist prompt or assistant transcript chunks just to estimate usage. These rows are displayed as ACP session context/cost state, not request-level token usage. `used` is current context occupancy, `size` is the effective context window, and `cost` is cumulative session cost when available.
