import { spawn } from "node:child_process";
import { Readable, Writable } from "node:stream";
import { fileURLToPath } from "node:url";

import {
  ClientSideConnection,
  PROTOCOL_VERSION,
  ndJsonStream,
} from "@agentclientprotocol/sdk";

export function resolveAcpAgentCommand(packageName, entrypoint = "dist/index.js") {
  return {
    packageName,
    command: process.execPath,
    args: [fileURLToPath(import.meta.resolve(`${packageName}/${entrypoint}`))],
  };
}

export class CareerEngineAcpClient {
  constructor({ onSessionUpdate = () => {}, onPermissionRequest = null } = {}) {
    this.onSessionUpdate = onSessionUpdate;
    this.onPermissionRequest = onPermissionRequest;
  }

  async sessionUpdate(params) {
    this.onSessionUpdate(params);
  }

  async requestPermission(params) {
    if (this.onPermissionRequest) return this.onPermissionRequest(params);
    const rejectOption =
      params.options?.find((option) => option.kind?.startsWith("reject")) ??
      params.options?.find((option) => option.optionId === "reject");
    if (!rejectOption) return { outcome: { outcome: "cancelled" } };
    return { outcome: { outcome: "selected", optionId: rejectOption.optionId } };
  }

  async readTextFile() {
    throw new Error("ACP fs/read_text_file is not enabled in career-engine");
  }

  async writeTextFile() {
    throw new Error("ACP fs/write_text_file is not enabled in career-engine");
  }
}

export function createAcpHarnessClient(options = {}) {
  return new AcpHarnessClient(options);
}

class AcpHarnessClient {
  constructor({
    provider,
    command,
    cwd = process.cwd(),
    env = process.env,
    spawnImpl = spawn,
    connectionFactory = createConnection,
    onSessionUpdate = () => {},
    onPermissionRequest = null,
    onStderr = () => {},
    onExit = () => {},
  } = {}) {
    if (!provider) throw new Error("ACP harness provider is required");
    if (!command) throw new Error("ACP harness command is required");
    this.provider = provider;
    this.cwd = cwd;
    this.env = env;
    this.spawnImpl = spawnImpl;
    this.command = command;
    this.connectionFactory = connectionFactory;
    this.onSessionUpdate = onSessionUpdate;
    this.onPermissionRequest = onPermissionRequest;
    this.onStderr = onStderr;
    this.onExit = onExit;
    this.child = null;
    this.connection = null;
    this.sessionId = "";
    this.connected = false;
  }

  status() {
    return {
      provider: this.provider,
      protocol: "ACP",
      adapterPackage: this.command.packageName,
      connected: this.connected,
      sessionId: this.sessionId,
      cwd: this.cwd,
    };
  }

  async connect() {
    if (this.connection) return this.status();

    this.child = this.spawnImpl(this.command.command, this.command.args, {
      cwd: this.cwd,
      env: this.env,
      stdio: ["pipe", "pipe", "pipe"],
    });

    this.child.stderr?.on("data", (chunk) => this.onStderr(String(chunk)));
    this.child.on?.("exit", (code, signal) => {
      this.connected = false;
      this.onExit({ code, signal });
    });

    const acpClient = new CareerEngineAcpClient({
      onSessionUpdate: this.onSessionUpdate,
      onPermissionRequest: this.onPermissionRequest,
    });
    this.connection = this.connectionFactory({ child: this.child, acpClient });

    const initialized = await this.connection.initialize({
      protocolVersion: PROTOCOL_VERSION,
      clientInfo: {
        name: "career-engine",
        version: "0.1.0",
      },
      clientCapabilities: {
        fs: {
          readTextFile: false,
          writeTextFile: false,
        },
      },
    });
    this.connected = true;
    return { ...this.status(), initialized };
  }

  async newSession({ cwd = this.cwd, additionalDirectories, mcpServers = [] } = {}) {
    await this.ensureConnected();
    const request = { cwd, mcpServers };
    if (additionalDirectories?.length) request.additionalDirectories = additionalDirectories;
    const session = await this.connection.newSession(request);
    this.sessionId = session.sessionId;
    return session;
  }

  async prompt(prompt, { sessionId = this.sessionId } = {}) {
    await this.ensureConnected();
    if (!sessionId) throw new Error(`Create or load an ACP session before prompting ${this.provider}`);
    return this.connection.prompt({
      sessionId,
      prompt: normalizePrompt(prompt),
    });
  }

  disconnect(signal = "SIGTERM") {
    if (this.child && !this.child.killed) this.child.kill(signal);
    this.child = null;
    this.connection = null;
    this.connected = false;
  }

  async ensureConnected() {
    if (!this.connection) await this.connect();
  }
}

function createConnection({ child, acpClient }) {
  const stream = ndJsonStream(Writable.toWeb(child.stdin), Readable.toWeb(child.stdout));
  return new ClientSideConnection(() => acpClient, stream);
}

function normalizePrompt(prompt) {
  if (Array.isArray(prompt)) return prompt;
  return [{ type: "text", text: String(prompt ?? "") }];
}
