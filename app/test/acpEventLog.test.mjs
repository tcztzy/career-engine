import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";

import {
  appendAcpEvent,
  createAcpSessionUpdateEvent,
  defaultAcpEventsPath,
} from "../src/data/acpEventLog.mjs";

test("createAcpSessionUpdateEvent keeps ACP session/update params as native JSON-RPC", () => {
  const event = createAcpSessionUpdateEvent({
    provider: "codex",
    timestamp: "2026-06-18T10:00:00.000Z",
    params: {
      sessionId: "sess-codex",
      update: {
        sessionUpdate: "usage_update",
        used: 53000,
        size: 200000,
        cost: { amount: 0.045, currency: "USD" },
      },
    },
  });

  assert.deepEqual(event, {
    jsonrpc: "2.0",
    method: "session/update",
    timestamp: "2026-06-18T10:00:00.000Z",
    params: {
      sessionId: "sess-codex",
      update: {
        sessionUpdate: "usage_update",
        used: 53000,
        size: 200000,
        cost: { amount: 0.045, currency: "USD" },
      },
    },
    _meta: {
      provider: "codex",
      source: "career-engine",
    },
  });
});

test("appendAcpEvent creates the default JSONL log and appends one event per line", async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), "career-engine-acp-log-"));
  try {
    const logPath = defaultAcpEventsPath(root);
    await appendAcpEvent(
      logPath,
      createAcpSessionUpdateEvent({
        provider: "claude",
        timestamp: "2026-06-18T10:01:00.000Z",
        params: {
          sessionId: "sess-claude",
          update: { sessionUpdate: "usage_update", used: 1000, size: 200000 },
        },
      }),
    );
    await appendAcpEvent(
      logPath,
      createAcpSessionUpdateEvent({
        provider: "codex",
        timestamp: "2026-06-18T10:02:00.000Z",
        params: {
          sessionId: "sess-codex",
          update: { sessionUpdate: "usage_update", used: 2000, size: 200000 },
        },
      }),
    );

    const lines = (await readFile(logPath, "utf8")).trimEnd().split("\n").map((line) => JSON.parse(line));

    assert.equal(logPath, path.join(root, "logs", "acp-events.jsonl"));
    assert.equal(lines.length, 2);
    assert.equal(lines[0].method, "session/update");
    assert.equal(lines[0].params.sessionId, "sess-claude");
    assert.equal(lines[1]._meta.provider, "codex");
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
