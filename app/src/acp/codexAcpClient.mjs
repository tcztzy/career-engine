import {
  createAcpHarnessClient,
  resolveAcpAgentCommand,
} from "./acpHarnessClient.mjs";

export const CODEX_ACP_PACKAGE = "@agentclientprotocol/codex-acp";

export function resolveCodexAcpAgentCommand() {
  return resolveAcpAgentCommand(CODEX_ACP_PACKAGE);
}

export function createCodexAcpClient(options = {}) {
  return createAcpHarnessClient({
    ...options,
    provider: "codex",
    command: options.command ?? resolveCodexAcpAgentCommand(),
  });
}
