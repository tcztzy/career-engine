import assert from "node:assert/strict";
import { test } from "node:test";

import {
  createCareerSnapshot,
  parseTargetFrontmatter,
  normalizeTargetStatus,
  parseTargetsTable,
  summarizeTargetNote,
  validateTargetFrontmatter,
} from "../src/data/targets.mjs";
import { labeledCountEntries, labelTargetValue } from "../src/data/targetLabels.mjs";
import { parseUsageJsonl, summarizeUsage } from "../src/data/llmUsage.mjs";

const targetsMarkdown = `# targets

| target | type | current hypothesis | next evidence needed | status |
| --- | --- | --- | --- | --- |
| DeepSeek - Agent | company / role | Agent infra fit | ownership boundary | applied 2026-05-17 / pursue |
| Apollo Research | small company / team cluster | Strong eval infra fit | sponsorship path | opened 2026-06-11 / primary target: Backend SWE |
| Alpaca Markets | company | API-first brokerage infra | manager quality | explore carefully |
| Cradle | company / role | role URL stale | watch Ashby list | hold / link expired 2026-06-15 |
| Photoroom | company / role cluster | residence restriction | recruiter confirmation | blocked by residence eligibility |
| NVIDIA DGX Cloud | company subteam / role | declined after interview | preserve learning artifact | closed — declined 2026-06-08 |
| xAI | company | wind-down outreach | none | permanently closed |
`;

test("normalizeTargetStatus maps local career status language to dashboard buckets", () => {
  assert.equal(normalizeTargetStatus("applied 2026-05-17 / pursue"), "pursue");
  assert.equal(normalizeTargetStatus("opened 2026-06-11 / primary target: Backend SWE"), "pursue");
  assert.equal(normalizeTargetStatus("interview stage — reopened after referral clarification"), "pursue");
  assert.equal(normalizeTargetStatus("explore carefully"), "explore");
  assert.equal(normalizeTargetStatus("hold / link expired 2026-06-15"), "pause");
  assert.equal(normalizeTargetStatus("blocked by residence eligibility"), "blocked");
  assert.equal(normalizeTargetStatus("closed — declined 2026-06-08"), "closed");
  assert.equal(normalizeTargetStatus("permanently closed"), "closed");
  assert.equal(normalizeTargetStatus("avoid"), "avoid");
  assert.equal(normalizeTargetStatus(""), "unknown");
});

test("parseTargetsTable extracts target rows and normalized status buckets", () => {
  const targets = parseTargetsTable(targetsMarkdown);

  assert.equal(targets.length, 7);
  assert.deepEqual(
    targets.map((target) => [target.name, target.statusKind]),
    [
      ["DeepSeek - Agent", "pursue"],
      ["Apollo Research", "pursue"],
      ["Alpaca Markets", "explore"],
      ["Cradle", "pause"],
      ["Photoroom", "blocked"],
      ["NVIDIA DGX Cloud", "closed"],
      ["xAI", "closed"],
    ],
  );
});

test("target display labels keep stalled screening readable in the UI", () => {
  assert.equal(labelTargetValue("stage", "screening"), "Screening");
  assert.equal(labelTargetValue("outcome", "no_response"), "No response");
  assert.equal(labelTargetValue("reason", "screening_stalled"), "Screening stalled");
  assert.equal(labelTargetValue("outcome", "custom_signal_gap"), "Custom Signal Gap");
  assert.deepEqual(labeledCountEntries({ no_response: 1, active: 2 }, "outcome"), [
    { key: "active", name: "Active", value: 2 },
    { key: "no_response", name: "No response", value: 1 },
  ]);
});

test("parseTargetFrontmatter reads visualization metadata from target notes", () => {
  const note = `---
schema: target.v1
id: didi-ad-simulation-platform
title: Didi - AD Simulation Platform
kind: role
company: Didi
team: Autonomous Driving - Simulation Platform
role: 仿真云平台研发工程师
source: internal_referral
stage: closed
outcome: interview_failed
decision: closed
reason_code: interview_failed
status_updated: 2026-06-17
last_event_date: 2026-06-17
last_event: interview_failed
last_event_note: 面试失败；保留仿真平台和工程定位教训。
fit_level: strong
priority: none
work_surfaces: [simulation_platform, distributed_systems, gpu_inference_cache]
risk_flags: [motivation_fit, ad_domain_gap]
locations: [shanghai_china]
next_action: preserve_learning
privacy: public_safe
---

# Didi (滴滴)
`;

  assert.deepEqual(parseTargetFrontmatter("targets/didi.md", note), {
    path: "targets/didi.md",
    schema: "target.v1",
    id: "didi-ad-simulation-platform",
    title: "Didi - AD Simulation Platform",
    kind: "role",
    company: "Didi",
    team: "Autonomous Driving - Simulation Platform",
    role: "仿真云平台研发工程师",
    source: "internal_referral",
    stage: "closed",
    outcome: "interview_failed",
    decision: "closed",
    reasonCode: "interview_failed",
    statusUpdated: "2026-06-17",
    lastEventDate: "2026-06-17",
    lastEvent: "interview_failed",
    lastEventNote: "面试失败；保留仿真平台和工程定位教训。",
    fitLevel: "strong",
    priority: "none",
    workSurfaces: ["simulation_platform", "distributed_systems", "gpu_inference_cache"],
    riskFlags: ["motivation_fit", "ad_domain_gap"],
    locations: ["shanghai_china"],
    locationSource: "frontmatter",
    nextAction: "preserve_learning",
    privacy: "public_safe",
  });
});

test("validateTargetFrontmatter reports target.v1 schema drift without mutating notes", () => {
  const validNote = `---
schema: target.v1
id: didi-ad-simulation-platform
title: Didi - AD Simulation Platform
kind: role
company: Didi
team: Autonomous Driving - Simulation Platform
role: Simulation Platform Engineer
source: internal_referral
stage: closed
outcome: interview_failed
decision: closed
reason_code: interview_failed
status_updated: 2026-06-17
last_event_date: 2026-06-17
last_event: interview_failed
last_event_note: Interview failed; preserve the simulation-platform lesson.
fit_level: strong
priority: none
work_surfaces: [simulation_platform, distributed_systems]
risk_flags: [motivation_fit, ad_domain_gap]
locations: [shanghai_china]
next_action: preserve_learning
privacy: public_safe
---
# Didi
`;

  assert.deepEqual(validateTargetFrontmatter("targets/didi.md", validNote), {
    path: "targets/didi.md",
    schema: "target.v1",
    isTargetMetadata: true,
    issues: [],
    warnings: [],
  });

  const invalidNote = `---
schema: target.v1
title: Broken Target
kind: role
source: friend
stage: sent
outcome: active
decision: maybe
reason_code: Needs Evidence
status_updated: 2026/06/17
last_event_date: 2026-06-17
last_event: applied
last_event_note: One factual sentence.
fit_level: high
priority: urgent
work_surfaces: agent_runtime
risk_flags: [visa unknown]
locations: shanghai_china
next_action: ask recruiter
privacy: public_safe
---
# Broken
`;
  const result = validateTargetFrontmatter("targets/broken.md", invalidNote);

  assert.equal(result.isTargetMetadata, true);
  assert.deepEqual(
    result.issues.map((issue) => [issue.severity, issue.field]),
    [
      ["error", "id"],
      ["error", "source"],
      ["error", "stage"],
      ["error", "decision"],
      ["error", "fit_level"],
      ["error", "priority"],
      ["error", "work_surfaces"],
      ["error", "locations"],
      ["error", "status_updated"],
      ["error", "role"],
    ],
  );
  assert.deepEqual(
    result.warnings.map((warning) => [warning.field, warning.value]),
    [
      ["reason_code", "Needs Evidence"],
      ["risk_flags", "visa unknown"],
      ["next_action", "ask recruiter"],
    ],
  );
});

test("summarizeTargetNote counts fieldwork signals without interpreting private notes", () => {
  const note = `# target

## current hypothesis
- The team may reward incident response more than platform quality.

## signals
- evidence: JD names on-call and owning production incidents.
- interpretation: role may include firefighting.
- confidence: medium
- next check: ask manager for first 90 day failure modes.
- evidence: interviewer described trace replay work.
- confidence: high

## conversations
- who: hiring manager
- date: 2026-06-14
- strongest signal: concrete first project

## decision
- current recommendation: explore carefully
- next step: schedule insider conversation
`;

  assert.deepEqual(summarizeTargetNote("targets/example.md", note), {
    path: "targets/example.md",
    title: "target",
    evidenceCount: 2,
    conversationCount: 1,
    nextCheckCount: 1,
    confidence: { high: 1, medium: 1, low: 0, unknown: 0 },
  });
});

test("createCareerSnapshot combines table and note-level metrics", () => {
  const snapshot = createCareerSnapshot({
    targetsMarkdown,
    targetNotes: [
      {
        path: "targets/deepseek.md",
        content: `---
schema: target.v1
id: deepseek-agent-fullstack
title: DeepSeek - Agent Fullstack
kind: role
company: DeepSeek
role: Fullstack Engineer
source: official_job_board
stage: applied
outcome: active
decision: pursue
reason_code: fit_strong
status_updated: 2026-05-17
last_event_date: 2026-05-17
last_event: applied
last_event_note: Application submitted.
fit_level: strong
priority: high
work_surfaces: [agent_runtime, eval_platform]
risk_flags: [visa_unknown]
locations: [china_remote]
next_action: ask_about_ownership
privacy: public_safe
---
# DeepSeek
- evidence: JD names Agent tooling.
- confidence: high
- next check: ask about ownership.
`,
      },
      {
        path: "targets/alpaca.md",
        content: `---
schema: target.v1
id: alpaca-markets
title: Alpaca Markets
kind: company
company: Alpaca Markets
source: public_research
stage: research
outcome: active
decision: explore
reason_code: needs_manager_signal
status_updated: 2026-06-01
last_event_date: 2026-06-01
last_event: target_opened
last_event_note: Target opened from public research.
fit_level: medium
priority: medium
work_surfaces: [brokerage_infra]
risk_flags: [manager_unknown]
locations: []
next_action: inspect_manager_signal
privacy: public_safe
---
# Alpaca
- evidence: API-first brokerage infra.
- confidence: medium
Location: San Francisco.
`,
      },
    ],
  });

  assert.equal(snapshot.totalTargets, 2);
  assert.deepEqual(snapshot.statusCounts, {
    pursue: 1,
    explore: 1,
    pause: 0,
    blocked: 0,
    closed: 0,
    avoid: 0,
    unknown: 0,
  });
  assert.equal(snapshot.activeTargets.length, 2);
  assert.equal(snapshot.noteMetrics.evidenceCount, 2);
  assert.equal(snapshot.noteMetrics.nextCheckCount, 1);
  assert.deepEqual(snapshot.stageCounts, { applied: 1, research: 1 });
  assert.deepEqual(snapshot.outcomeCounts, { active: 2 });
  assert.deepEqual(snapshot.reasonCounts, { fit_strong: 1, needs_manager_signal: 1 });
  assert.deepEqual(snapshot.sourceCounts, { official_job_board: 1, public_research: 1 });
  assert.deepEqual(snapshot.workSurfaceCounts, {
    agent_runtime: 1,
    eval_platform: 1,
    brokerage_infra: 1,
  });
  assert.equal(snapshot.locationSummary.mappedTargetCount, 2);
  assert.equal(snapshot.locationSummary.unmappedTargetCount, 0);
  assert.deepEqual(
    snapshot.locationSummary.locationPoints.map((point) => ({
      key: point.key,
      value: point.value,
      inferred: point.inferred,
    })),
    [
      { key: "china_remote", value: 1, inferred: 0 },
      { key: "san_francisco_us", value: 1, inferred: 1 },
    ],
  );
  assert.equal(snapshot.metadataQuality.targetMetadataCount, 2);
  assert.equal(snapshot.metadataQuality.validTargetMetadataCount, 2);
  assert.equal(snapshot.metadataQuality.issueCounts.error, 0);
  assert.equal(snapshot.metadataQuality.issueCounts.warning, 0);
});

test("parseUsageJsonl accepts OpenAI-like, flat, and error usage records", () => {
  const usage = parseUsageJsonl(`
{"timestamp":"2026-06-16T10:00:00Z","provider":"openai","model":"gpt-5","usage":{"input_tokens":1200,"output_tokens":300},"cost_usd":0.42,"latency_ms":1800,"status":"ok"}
{"ts":"2026-06-16T10:03:00Z","provider":"anthropic","model":"claude-sonnet","prompt_tokens":2000,"completion_tokens":500,"cost":0.51,"duration_ms":2400}
{"timestamp":"2026-06-16T10:05:00Z","provider":"openai","model":"gpt-5-mini","input_tokens":100,"output_tokens":0,"status":"error","error":"rate_limit"}
not json
`);

  assert.equal(usage.records.length, 3);
  assert.equal(usage.skipped.length, 1);
  assert.deepEqual(
    usage.records.map((record) => ({
      provider: record.provider,
      model: record.model,
      inputTokens: record.inputTokens,
      outputTokens: record.outputTokens,
      totalTokens: record.totalTokens,
      costUsd: record.costUsd,
      latencyMs: record.latencyMs,
      status: record.status,
    })),
    [
      {
        provider: "openai",
        model: "gpt-5",
        inputTokens: 1200,
        outputTokens: 300,
        totalTokens: 1500,
        costUsd: 0.42,
        latencyMs: 1800,
        status: "ok",
      },
      {
        provider: "anthropic",
        model: "claude-sonnet",
        inputTokens: 2000,
        outputTokens: 500,
        totalTokens: 2500,
        costUsd: 0.51,
        latencyMs: 2400,
        status: "ok",
      },
      {
        provider: "openai",
        model: "gpt-5-mini",
        inputTokens: 100,
        outputTokens: 0,
        totalTokens: 100,
        costUsd: 0,
        latencyMs: 0,
        status: "error",
      },
    ],
  );
});

test("parseUsageJsonl accepts native ACP usage_update notifications", () => {
  const usage = parseUsageJsonl(`
{"jsonrpc":"2.0","method":"session/update","timestamp":"2026-06-18T10:00:00.000Z","params":{"sessionId":"sess-codex","update":{"sessionUpdate":"usage_update","used":42000,"size":200000,"cost":{"amount":0.12,"currency":"USD"}}}}
{"jsonrpc":"2.0","method":"session/update","timestamp":"2026-06-18T10:02:00.000Z","params":{"sessionId":"sess-codex","update":{"sessionUpdate":"usage_update","used":64000,"size":200000,"cost":{"amount":0.19,"currency":"USD"}}}}
{"jsonrpc":"2.0","method":"session/update","timestamp":"2026-06-18T10:03:00.000Z","params":{"sessionId":"sess-claude","update":{"sessionUpdate":"usage_update","used":91000,"size":200000}}}
`);

  assert.equal(usage.records.length, 0);
  assert.equal(usage.acpUsageUpdates.length, 3);
  assert.deepEqual(
    usage.acpUsageUpdates.map((update) => ({
      sessionId: update.sessionId,
      usedTokens: update.usedTokens,
      contextWindowTokens: update.contextWindowTokens,
      contextPercent: update.contextPercent,
      remainingTokens: update.remainingTokens,
      costAmount: update.costAmount,
      costCurrency: update.costCurrency,
    })),
    [
      {
        sessionId: "sess-codex",
        usedTokens: 42000,
        contextWindowTokens: 200000,
        contextPercent: 21,
        remainingTokens: 158000,
        costAmount: 0.12,
        costCurrency: "USD",
      },
      {
        sessionId: "sess-codex",
        usedTokens: 64000,
        contextWindowTokens: 200000,
        contextPercent: 32,
        remainingTokens: 136000,
        costAmount: 0.19,
        costCurrency: "USD",
      },
      {
        sessionId: "sess-claude",
        usedTokens: 91000,
        contextWindowTokens: 200000,
        contextPercent: 45.5,
        remainingTokens: 109000,
        costAmount: 0,
        costCurrency: "",
      },
    ],
  );
});

test("summarizeUsage groups LLM usage by provider, model, and day", () => {
  const { records } = parseUsageJsonl(`
{"timestamp":"2026-06-16T10:00:00Z","provider":"openai","model":"gpt-5","input_tokens":1000,"output_tokens":250,"cost_usd":0.30,"latency_ms":1500}
{"timestamp":"2026-06-16T11:00:00Z","provider":"openai","model":"gpt-5","input_tokens":500,"output_tokens":125,"cost_usd":0.15,"latency_ms":900}
{"timestamp":"2026-06-17T10:00:00Z","provider":"anthropic","model":"claude-sonnet","input_tokens":800,"output_tokens":200,"cost_usd":0.22,"latency_ms":2000,"status":"error"}
`);

  const summary = summarizeUsage(records);

  assert.equal(summary.totalCalls, 3);
  assert.equal(summary.totalTokens, 2875);
  assert.equal(summary.inputTokens, 2300);
  assert.equal(summary.outputTokens, 575);
  assert.equal(summary.costUsd, 0.67);
  assert.equal(summary.errorCount, 1);
  assert.equal(summary.averageLatencyMs, 1467);
  assert.deepEqual(
    summary.byModel.map((model) => ({
      key: model.key,
      provider: model.provider,
      model: model.model,
      calls: model.calls,
      tokens: model.tokens,
      costUsd: model.costUsd,
      errors: model.errors,
    })),
    [
    {
      key: "openai / gpt-5",
      provider: "openai",
      model: "gpt-5",
      calls: 2,
      tokens: 1875,
      costUsd: 0.45,
      errors: 0,
    },
    {
      key: "anthropic / claude-sonnet",
      provider: "anthropic",
      model: "claude-sonnet",
      calls: 1,
      tokens: 1000,
      costUsd: 0.22,
      errors: 1,
    },
  ]);
  assert.deepEqual(summary.byDay, [
    { day: "2026-06-16", calls: 2, tokens: 1875, costUsd: 0.45 },
    { day: "2026-06-17", calls: 1, tokens: 1000, costUsd: 0.22 },
  ]);
});

test("parseUsageJsonl derives request trace metrics for streaming LLM calls", () => {
  const { records } = parseUsageJsonl(`
{"schema":"llm-trace.v1","request_id":"req-1","timestamp":"2026-06-18T10:00:00.000Z","provider":"openai","model":"gpt-5","operation":"responses.create","stream":true,"input_tokens":1000,"output_tokens":101,"cost_usd":0.25,"started_at":"2026-06-18T10:00:00.000Z","first_token_at":"2026-06-18T10:00:01.200Z","ended_at":"2026-06-18T10:00:06.200Z","status":"ok"}
{"schema":"llm-trace.v1","request_id":"req-2","timestamp":"2026-06-18T10:00:10.000Z","provider":"openai","model":"gpt-5-mini","operation":"chat.completions","stream":false,"input_tokens":500,"output_tokens":50,"ttft_ms":900,"latency_ms":3400,"status":"ok"}
`);

  assert.deepEqual(
    records.map((record) => ({
      requestId: record.requestId,
      operation: record.operation,
      stream: record.stream,
      ttftMs: record.ttftMs,
      e2eLatencyMs: record.e2eLatencyMs,
      generationMs: record.generationMs,
      itlMs: record.itlMs,
      decodeTps: record.decodeTps,
      requestTps: record.requestTps,
    })),
    [
      {
        requestId: "req-1",
        operation: "responses.create",
        stream: true,
        ttftMs: 1200,
        e2eLatencyMs: 6200,
        generationMs: 5000,
        itlMs: 50,
        decodeTps: 20,
        requestTps: 16.29,
      },
      {
        requestId: "req-2",
        operation: "chat.completions",
        stream: false,
        ttftMs: 900,
        e2eLatencyMs: 3400,
        generationMs: 2500,
        itlMs: 51,
        decodeTps: 19.6,
        requestTps: 14.71,
      },
    ],
  );
});

test("summarizeUsage reports latency percentiles, throughput, RPS, and slow requests", () => {
  const { records } = parseUsageJsonl(`
{"schema":"llm-trace.v1","request_id":"req-1","timestamp":"2026-06-18T10:00:00.000Z","provider":"openai","model":"gpt-5","input_tokens":1000,"output_tokens":101,"cost_usd":0.25,"started_at":"2026-06-18T10:00:00.000Z","first_token_at":"2026-06-18T10:00:01.200Z","ended_at":"2026-06-18T10:00:06.200Z","status":"ok"}
{"schema":"llm-trace.v1","request_id":"req-2","timestamp":"2026-06-18T10:00:10.000Z","provider":"openai","model":"gpt-5-mini","input_tokens":500,"output_tokens":50,"cost_usd":0.05,"ttft_ms":900,"latency_ms":3400,"status":"ok"}
{"schema":"llm-trace.v1","request_id":"req-3","timestamp":"2026-06-18T10:00:20.000Z","provider":"anthropic","model":"claude-sonnet","input_tokens":700,"output_tokens":0,"cost_usd":0.04,"ttft_ms":0,"latency_ms":1200,"status":"error","error":"rate_limit"}
`);

  const summary = summarizeUsage(records);

  assert.equal(summary.averageTtftMs, 1050);
  assert.equal(summary.p50TtftMs, 1050);
  assert.equal(summary.p95TtftMs, 1185);
  assert.equal(summary.averageE2eLatencyMs, 3600);
  assert.equal(summary.averageDecodeTps, 19.8);
  assert.equal(summary.averageRequestTps, 15.5);
  assert.equal(summary.rps, 0.15);
  assert.deepEqual(summary.slowestRequests.map((request) => request.requestId), [
    "req-1",
    "req-2",
    "req-3",
  ]);
  assert.deepEqual(
    summary.byModel.map((model) => ({
      key: model.key,
      avgTtftMs: model.avgTtftMs,
      avgDecodeTps: model.avgDecodeTps,
    })),
    [
      { key: "openai / gpt-5", avgTtftMs: 1200, avgDecodeTps: 20 },
      { key: "anthropic / claude-sonnet", avgTtftMs: 0, avgDecodeTps: 0 },
      { key: "openai / gpt-5-mini", avgTtftMs: 900, avgDecodeTps: 19.6 },
    ],
  );
});

test("summarizeUsage reports ACP session usage separately from request tokens", () => {
  const usage = parseUsageJsonl(`
{"timestamp":"2026-06-18T10:00:00Z","provider":"openai","model":"gpt-5","input_tokens":1000,"output_tokens":100}
{"jsonrpc":"2.0","method":"session/update","timestamp":"2026-06-18T10:01:00.000Z","params":{"sessionId":"sess-codex","update":{"sessionUpdate":"usage_update","used":40000,"size":200000,"cost":{"amount":0.10,"currency":"USD"}}}}
{"jsonrpc":"2.0","method":"session/update","timestamp":"2026-06-18T10:05:00.000Z","params":{"sessionId":"sess-codex","update":{"sessionUpdate":"usage_update","used":82000,"size":200000,"cost":{"amount":0.24,"currency":"USD"}}}}
{"jsonrpc":"2.0","method":"session/update","timestamp":"2026-06-18T10:06:00.000Z","params":{"sessionId":"sess-claude","update":{"sessionUpdate":"usage_update","used":120000,"size":200000,"cost":{"amount":0.40,"currency":"USD"}}}}
`);

  const summary = summarizeUsage(usage.records, usage.acpUsageUpdates);

  assert.equal(summary.totalCalls, 1);
  assert.equal(summary.totalTokens, 1100);
  assert.equal(summary.acp.updates, 3);
  assert.equal(summary.acp.sessions, 2);
  assert.equal(summary.acp.latest.sessionId, "sess-claude");
  assert.equal(summary.acp.latest.contextPercent, 60);
  assert.equal(summary.acp.maxContextPercent, 60);
  assert.deepEqual(
    summary.acp.bySession.map((session) => ({
      sessionId: session.sessionId,
      updates: session.updates,
      usedTokens: session.usedTokens,
      contextPercent: session.contextPercent,
      costAmount: session.costAmount,
      costCurrency: session.costCurrency,
    })),
    [
      {
        sessionId: "sess-claude",
        updates: 1,
        usedTokens: 120000,
        contextPercent: 60,
        costAmount: 0.4,
        costCurrency: "USD",
      },
      {
        sessionId: "sess-codex",
        updates: 2,
        usedTokens: 82000,
        contextPercent: 41,
        costAmount: 0.24,
        costCurrency: "USD",
      },
    ],
  );
});
