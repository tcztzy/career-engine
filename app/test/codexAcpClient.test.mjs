import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { PassThrough } from "node:stream";
import { test } from "node:test";

import {
  CODEX_ACP_PACKAGE,
  createCodexAcpClient,
  resolveCodexAcpAgentCommand,
} from "../src/acp/codexAcpClient.mjs";

test("resolveCodexAcpAgentCommand launches the installed Codex ACP adapter with Node", () => {
  const command = resolveCodexAcpAgentCommand();

  assert.equal(command.command, process.execPath);
  assert.match(command.args[0], /@agentclientprotocol[/\\]codex-acp[/\\]dist[/\\]index\.js$/);
  assert.equal(command.packageName, CODEX_ACP_PACKAGE);
});

test("Codex ACP client initializes, creates a session, sends prompts, and disconnects", async () => {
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
  const fakeConnection = {
    initializeCalls: [],
    newSessionCalls: [],
    promptCalls: [],
    async initialize(params) {
      this.initializeCalls.push(params);
      return { protocolVersion: params.protocolVersion, agentCapabilities: {} };
    },
    async newSession(params) {
      this.newSessionCalls.push(params);
      return { sessionId: "codex-session" };
    },
    async prompt(params) {
      this.promptCalls.push(params);
      return { stopReason: "end_turn" };
    },
  };

  const client = createCodexAcpClient({
    cwd: "/tmp/career-engine",
    spawnImpl() {
      return child;
    },
    connectionFactory() {
      return fakeConnection;
    },
  });

  const connected = await client.connect();
  const session = await client.newSession();
  const prompt = await client.prompt("summarize targets");
  client.disconnect();

  assert.equal(connected.provider, "codex");
  assert.equal(connected.connected, true);
  assert.equal(session.sessionId, "codex-session");
  assert.equal(prompt.stopReason, "end_turn");
  assert.equal(fakeConnection.initializeCalls[0].clientInfo.name, "career-engine");
  assert.equal(fakeConnection.newSessionCalls[0].cwd, "/tmp/career-engine");
  assert.deepEqual(fakeConnection.promptCalls[0], {
    sessionId: "codex-session",
    prompt: [{ type: "text", text: "summarize targets" }],
  });
  assert.deepEqual(child.killCalls, ["SIGTERM"]);
});
