# ACP Usage And Calls

Use ACP as the native live protocol for coding-agent calls and usage visibility.

Career-engine is ACP-first:

- all live LLM calls must go through an ACP harness
- the Electron app must not call OpenAI, Anthropic, or other provider SDKs directly
- Codex, Claude Code, and future agents are backend harnesses, not embedded provider clients
- usage is aggregated from ACP session state and ACP events

Career-engine treats ACP `session/update` notifications with `sessionUpdate: "usage_update"` as the canonical live signal for agent session usage. This is different from `llm-trace.v1`, which is a legacy/import JSONL format for request-level model telemetry.

## Native ACP Shape

ACP usage appears inside JSON-RPC `session/update` notifications:

```json
{
  "jsonrpc": "2.0",
  "method": "session/update",
  "params": {
    "sessionId": "sess_abc123",
    "update": {
      "sessionUpdate": "usage_update",
      "used": 53000,
      "size": 200000,
      "cost": {
        "amount": 0.045,
        "currency": "USD"
      }
    }
  }
}
```

Required fields:

| Field | Meaning |
| --- | --- |
| `params.sessionId` | ACP session identifier |
| `params.update.sessionUpdate` | Must be `usage_update` |
| `params.update.used` | Tokens currently in context |
| `params.update.size` | Current effective context window size |

Optional fields:

| Field | Meaning |
| --- | --- |
| `params.update.cost.amount` | Cumulative session cost |
| `params.update.cost.currency` | ISO 4217 currency code |

## Adapter Rule

An ACP adapter for Codex, Claude Code, or another agent should emit native ACP usage updates when the source agent exposes enough information.

Use these sources in order:

1. Agent-native ACP `usage_update`, if the agent already emits it.
2. Agent telemetry or SDK events that include context tokens and cumulative cost.
3. CLI-visible session status only when it can be read as structured data.
4. Manual/dashboard export as a fallback, marked as aggregate rather than live.

Do not scrape private prompt transcripts just to estimate usage.

## Aggregation Rule

The dashboard should aggregate usage from ACP, not from direct provider calls.

Preferred sources:

1. live ACP `session/update` notifications
2. append-only JSONL copies of usage-bearing ACP JSON-RPC messages in `logs/acp-events.jsonl`
3. ACP `PromptResponse.usage`, when available
4. legacy `llm-trace.v1` imports only for old or external logs

New provider integrations should add an ACP adapter or configure an existing ACP adapter. They should not add a direct OpenAI/Anthropic/etc. client to career-engine.

## Codex

Career-engine uses `@agentclientprotocol/codex-acp` for the Codex harness path. The Electron main process starts that adapter as an ACP subprocess and talks to it with `@agentclientprotocol/sdk` `ClientSideConnection`.

Codex has its own app-server and SDK surfaces. The ACP adapter should translate Codex thread/session usage into ACP `usage_update` whenever the Codex surface exposes current context and cumulative cost.

When only workspace analytics are available, import those as aggregate usage reports rather than ACP live session updates.

## Claude Code

Claude Code exposes local usage through `/usage`, status line data, and OpenTelemetry. For ACP usage, prefer OpenTelemetry or Agent SDK events over terminal scraping.

Career-engine uses `@agentclientprotocol/claude-agent-acp` for the Claude harness path. The Electron main process starts that adapter as an ACP subprocess and talks to it with `@agentclientprotocol/sdk` `ClientSideConnection`.

The adapter should update ACP after session creation, after resumed sessions, after each prompt turn, and whenever context or cumulative cost changes materially.

## Dashboard Semantics

The dashboard reads `logs/acp-events.jsonl` by default and may also read selected import files. The default log should persist only usage-bearing ACP JSON-RPC messages, not prompt or assistant transcript chunks. It should display ACP usage as session context/cost state:

- latest context used
- latest context size
- latest context percent
- latest cumulative session cost
- max observed context percent
- number of ACP usage updates

It should not count ACP `usage_update.used` as request input tokens. Context occupancy and request token billing are related but not the same measurement.
