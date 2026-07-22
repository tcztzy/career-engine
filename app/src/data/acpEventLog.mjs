import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

export const ACP_EVENTS_RELATIVE_PATH = path.join("logs", "acp-events.jsonl");

export function defaultAcpEventsPath(repoRoot) {
  return path.join(path.resolve(repoRoot ?? process.cwd()), ACP_EVENTS_RELATIVE_PATH);
}

export function createAcpSessionUpdateEvent({
  provider,
  params,
  timestamp = new Date().toISOString(),
} = {}) {
  if (!isPlainObject(params)) throw new TypeError("ACP session/update params are required");

  return {
    jsonrpc: "2.0",
    method: "session/update",
    timestamp,
    params,
    _meta: {
      provider: String(provider || "unknown"),
      source: "career-engine",
    },
  };
}

export async function appendAcpEvent(filePath, event) {
  await mkdir(path.dirname(filePath), { recursive: true });
  await appendFile(filePath, `${JSON.stringify(event)}\n`, "utf8");
}

export function isUsageSessionUpdate(params) {
  return isPlainObject(params) && isPlainObject(params.update) && params.update.sessionUpdate === "usage_update";
}

function isPlainObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}
