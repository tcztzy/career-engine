import assert from "node:assert/strict";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";

import { readDashboardData } from "../src/data/repository.mjs";

test("readDashboardData reads repo markdown and optional usage JSONL without mutating files", async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), "career-engine-dashboard-"));
  try {
    await mkdir(path.join(root, "targets"));
    await writeFile(
      path.join(root, "targets.md"),
      `# targets

| target | type | current hypothesis | next evidence needed | status |
| --- | --- | --- | --- | --- |
| Apollo | company / team | Eval infra fit | sponsorship path | opened 2026-06-11 / primary target |
| Alpaca | company | Brokerage infra | manager quality | explore carefully |
`,
    );
    await writeFile(
      path.join(root, "targets", "apollo.md"),
      "# Apollo\n- evidence: Evals team owns trace tooling.\n- confidence: high\n- next check: ask about backend ownership.\n",
    );
    await writeFile(
      path.join(root, "usage.jsonl"),
      [
        '{"timestamp":"2026-06-17T01:00:00Z","provider":"openai","model":"gpt-5","input_tokens":100,"output_tokens":20,"cost_usd":0.03,"latency_ms":800}',
        '{"jsonrpc":"2.0","method":"session/update","timestamp":"2026-06-17T01:02:00Z","params":{"sessionId":"sess-codex","update":{"sessionUpdate":"usage_update","used":50000,"size":200000,"cost":{"amount":0.2,"currency":"USD"}}}}',
        "",
      ].join("\n"),
    );

    const dashboardData = await readDashboardData({
      repoRoot: root,
      usagePath: path.join(root, "usage.jsonl"),
    });

    assert.equal(dashboardData.repoRoot, root);
    assert.equal(dashboardData.career.totalTargets, 2);
    assert.equal(dashboardData.career.statusCounts.pursue, 1);
    assert.equal(dashboardData.career.noteMetrics.evidenceCount, 1);
    assert.equal(dashboardData.usage.summary.totalCalls, 1);
    assert.equal(dashboardData.usage.summary.totalTokens, 120);
    assert.equal(dashboardData.usage.summary.acp.sessions, 1);
    assert.equal(dashboardData.usage.summary.acp.latest.contextPercent, 25);
    assert.equal(dashboardData.usage.acpUsageUpdates.length, 1);
    assert.equal(dashboardData.usage.skipped.length, 0);
    assert.equal(dashboardData.sources.targetsMarkdown, path.join(root, "targets.md"));
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("readDashboardData tolerates missing workspace files with explicit empty metrics", async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), "career-engine-dashboard-empty-"));
  try {
    const dashboardData = await readDashboardData({ repoRoot: root });

    assert.equal(dashboardData.career.totalTargets, 0);
    assert.equal(dashboardData.career.noteMetrics.evidenceCount, 0);
    assert.equal(dashboardData.usage.summary.totalCalls, 0);
    assert.equal(dashboardData.warnings.length, 1);
    assert.match(dashboardData.warnings[0], /targets\.md/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("readDashboardData loads default ACP event log and merges optional legacy trace import", async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), "career-engine-dashboard-acp-"));
  try {
    await mkdir(path.join(root, "logs"));
    await writeFile(path.join(root, "targets.md"), "# targets\n");
    await writeFile(
      path.join(root, "logs", "acp-events.jsonl"),
      '{"jsonrpc":"2.0","method":"session/update","timestamp":"2026-06-18T10:00:00.000Z","params":{"sessionId":"sess-codex","update":{"sessionUpdate":"usage_update","used":42000,"size":200000,"cost":{"amount":0.12,"currency":"USD"}}},"_meta":{"provider":"codex","source":"career-engine"}}\n',
    );
    await writeFile(
      path.join(root, "legacy-trace.jsonl"),
      '{"timestamp":"2026-06-18T10:03:00Z","provider":"openai","model":"gpt-5","input_tokens":100,"output_tokens":25,"cost_usd":0.05}\n',
    );

    const dashboardData = await readDashboardData({
      repoRoot: root,
      usagePath: path.join(root, "legacy-trace.jsonl"),
    });

    assert.equal(dashboardData.usage.summary.totalCalls, 1);
    assert.equal(dashboardData.usage.summary.totalTokens, 125);
    assert.equal(dashboardData.usage.summary.acp.sessions, 1);
    assert.equal(dashboardData.usage.summary.acp.latest.sessionId, "sess-codex");
    assert.equal(dashboardData.usage.summary.acp.latest.contextPercent, 21);
    assert.equal(dashboardData.usage.acpUsageUpdates.length, 1);
    assert.deepEqual(dashboardData.usage.sourcePaths, [
      path.join(root, "logs", "acp-events.jsonl"),
      path.join(root, "legacy-trace.jsonl"),
    ]);
    assert.equal(dashboardData.sources.acpEventsJsonl, path.join(root, "logs", "acp-events.jsonl"));
    assert.equal(dashboardData.sources.llmTraceJsonl, path.join(root, "legacy-trace.jsonl"));
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
