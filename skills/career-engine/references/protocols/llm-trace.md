# `llm-trace.v1`

Legacy/import JSONL protocol for LLM request telemetry.

Each line is one request record. The dashboard accepts this shape and common aliases for historical logs, external logs, and migration work.

For new career-engine LLM calls, do not use this protocol as the primary path. All live calls should go through ACP harnesses. Use native ACP `session/update` messages with `sessionUpdate: "usage_update"` for live session context and cumulative cost. See `acp-usage.md`.

Do not add direct provider SDK logging just to generate `llm-trace.v1`.

```json
{
  "schema": "llm-trace.v1",
  "request_id": "req_001",
  "timestamp": "2026-06-18T10:00:00Z",
  "provider": "openai",
  "model": "gpt-5",
  "operation": "chat.completions",
  "stream": true,
  "input_tokens": 1200,
  "output_tokens": 300,
  "cost_usd": 0.42,
  "started_at": "2026-06-18T10:00:00.000Z",
  "first_token_at": "2026-06-18T10:00:01.200Z",
  "ended_at": "2026-06-18T10:00:08.500Z",
  "ttft_ms": 1200,
  "latency_ms": 8500,
  "status": "ok"
}
```

## Derived Metrics

- `ttft_ms`: time from request start to first output token.
- `e2e_latency_ms`: request start to final token or final response.
- `generation_ms`: `e2e_latency_ms - ttft_ms`.
- `itl_ms`: inter-token latency, `(e2e_latency_ms - ttft_ms) / (output_tokens - 1)` when output tokens exceed 1.
- `decode_tps`: `(output_tokens - 1) / generation_seconds` when generation time is available.
- `request_tps`: `output_tokens / e2e_seconds`.
- `rps`: all loaded requests divided by wall-clock span for the loaded log.

## Visualization Use

- Overview cards: calls, tokens, cost, p50 TTFT, p50 TPS, error rate.
- Charts: daily tokens, latency trend, TTFT by model, TPS by model.
- Tables: slowest requests, model/provider breakdown, errors.
