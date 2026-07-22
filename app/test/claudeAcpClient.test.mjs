import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { PassThrough } from "node:stream";
import { test } from "node:test";

import {
  CareerEngineAcpClient,
  createClaudeAcpClient,
  resolveClaudeAcpAgentCommand,
} from "../src/acp/claudeAcpClient.mjs";

test("resolveClaudeAcpAgentCommand launches the installed Claude ACP adapter with Node", () => {
  const command = resolveClaudeAcpAgentCommand();

  assert.equal(command.command, process.execPath);
  assert.match(command.args[0], /@agentclientprotocol[/\\]claude-agent-acp[/\\]dist[/\\]index\.js$/);
  assert.equal(command.packageName, "@agentclientprotocol/claude-agent-acp");
});

test("CareerEngineAcpClient records session updates and denies permissions by default", async () => {
  const updates = [];
  const client = new CareerEngineAcpClient({
    onSessionUpdate(update) {
      updates.push(update);
    },
  });

  await client.sessionUpdate({
    sessionId: "sess-1",
    update: {
      sessionUpdate: "usage_update",
      used: 12500,
      size: 200000,
      cost: { amount: 0.12, currency: "USD" },
    },
  });
  const permission = await client.requestPermission({
    sessionId: "sess-1",
    toolCall: { toolCallId: "tool-1", title: "Edit file" },
    options: [
      { optionId: "allow", name: "Allow", kind: "allow_once" },
      { optionId: "reject", name: "Reject", kind: "reject_once" },
    ],
  });

  assert.equal(updates.length, 1);
  assert.equal(updates[0].update.sessionUpdate, "usage_update");
  assert.deepEqual(permission, { outcome: { outcome: "selected", optionId: "reject" } });
});

test("Claude ACP client initializes, creates a session, sends prompts, and disconnects", async () => {
  const child = new EventEmitter();
  child.stdin = new PassThrough();
  child.stdout = new PassThrough();
  child.stderr = new PassThrough();
  child.killCalls = [];
  child.kill = (signal) => {
    child.killCalls.push(signal);
    child.emit("exit", 0, null);
    return true;
  };
  const spawnCalls = [];
  const fakeConnection = {
    initializeCalls: [],
    newSessionCalls: [],
    promptCalls: [],
    closed: Promise.resolve(),
    async initialize(params) {
      this.initializeCalls.push(params);
      return { protocolVersion: params.protocolVersion, agentCapabilities: {} };
    },
    async newSession(params) {
      this.newSessionCalls.push(params);
      return { sessionId: "sess-created" };
    },
    async prompt(params) {
      this.promptCalls.push(params);
      return { stopReason: "end_turn" };
    },
  };

  const client = createClaudeAcpClient({
    cwd: "/tmp/career-engine",
    spawnImpl(command, args, options) {
      spawnCalls.push({ command, args, options });
      return child;
    },
    connectionFactory({ acpClient }) {
      assert.ok(acpClient instanceof CareerEngineAcpClient);
      return fakeConnection;
    },
  });

  const connected = await client.connect();
  const session = await client.newSession();
  const prompt = await client.prompt("inspect this workspace");
  client.disconnect();

  assert.equal(connected.connected, true);
  assert.equal(session.sessionId, "sess-created");
  assert.equal(prompt.stopReason, "end_turn");
  assert.equal(spawnCalls.length, 1);
  assert.equal(spawnCalls[0].options.cwd, "/tmp/career-engine");
  assert.equal(spawnCalls[0].options.stdio[0], "pipe");
  assert.equal(fakeConnection.initializeCalls[0].clientInfo.name, "career-engine");
  assert.equal(fakeConnection.newSessionCalls[0].cwd, "/tmp/career-engine");
  assert.deepEqual(fakeConnection.newSessionCalls[0].mcpServers, []);
  assert.deepEqual(fakeConnection.promptCalls[0], {
    sessionId: "sess-created",
    prompt: [{ type: "text", text: "inspect this workspace" }],
  });
  assert.deepEqual(child.killCalls, ["SIGTERM"]);
});
