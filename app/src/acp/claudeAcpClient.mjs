import {
  CareerEngineAcpClient,
  createAcpHarnessClient,
  resolveAcpAgentCommand,
} from "./acpHarnessClient.mjs";

export { CareerEngineAcpClient };

export const CLAUDE_ACP_PACKAGE = "@agentclientprotocol/claude-agent-acp";

export function resolveClaudeAcpAgentCommand() {
  return resolveAcpAgentCommand(CLAUDE_ACP_PACKAGE);
}

export function createClaudeAcpClient(options = {}) {
  return createAcpHarnessClient({
    ...options,
    provider: "claude",
    command: options.command ?? resolveClaudeAcpAgentCommand(),
  });
}
