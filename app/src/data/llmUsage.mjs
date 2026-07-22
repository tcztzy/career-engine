export function parseUsageJsonl(jsonl) {
  const records = [];
  const acpUsageUpdates = [];
  const skipped = [];
  const lines = String(jsonl ?? "").split(/\r?\n/);

  lines.forEach((line, index) => {
    const trimmed = line.trim();
    if (!trimmed) return;

    try {
      const parsed = JSON.parse(trimmed);
      if (isAcpUsageUpdate(parsed)) {
        acpUsageUpdates.push(normalizeAcpUsageUpdate(parsed, index + 1));
      } else {
        records.push(normalizeUsageRecord(parsed));
      }
    } catch (error) {
      skipped.push({
        line: index + 1,
        content: trimmed,
        error: error instanceof Error ? error.message : String(error),
      });
    }
  });

  return { records, acpUsageUpdates, skipped };
}

export function summarizeUsage(records, acpUsageUpdates = []) {
  const summary = {
    totalCalls: records.length,
    totalTokens: 0,
    inputTokens: 0,
    outputTokens: 0,
    costUsd: 0,
    errorCount: 0,
    averageLatencyMs: 0,
    averageTtftMs: 0,
    p50TtftMs: 0,
    p95TtftMs: 0,
    averageE2eLatencyMs: 0,
    averageDecodeTps: 0,
    averageRequestTps: 0,
    rps: 0,
    byModel: [],
    byDay: [],
    slowestRequests: [],
    acp: summarizeAcpUsage(acpUsageUpdates),
  };

  const byModel = new Map();
  const byDay = new Map();
  let latencyTotal = 0;
  let latencyCount = 0;
  const ttftValues = [];
  const e2eValues = [];
  const decodeTpsValues = [];
  const requestTpsValues = [];

  for (const record of records) {
    summary.inputTokens += record.inputTokens;
    summary.outputTokens += record.outputTokens;
    summary.totalTokens += record.totalTokens;
    summary.costUsd += record.costUsd;
    if (record.status === "error") summary.errorCount += 1;
    if (record.latencyMs > 0) {
      latencyTotal += record.latencyMs;
      latencyCount += 1;
    }
    if (record.ttftMs > 0) ttftValues.push(record.ttftMs);
    if (record.e2eLatencyMs > 0) e2eValues.push(record.e2eLatencyMs);
    if (record.decodeTps > 0) decodeTpsValues.push(record.decodeTps);
    if (record.requestTps > 0) requestTpsValues.push(record.requestTps);

    const modelKey = `${record.provider} / ${record.model}`;
    const modelGroup =
      byModel.get(modelKey) ??
      {
        key: modelKey,
        provider: record.provider,
        model: record.model,
        calls: 0,
        tokens: 0,
        costUsd: 0,
        errors: 0,
        ttftValues: [],
        decodeTpsValues: [],
      };
    modelGroup.calls += 1;
    modelGroup.tokens += record.totalTokens;
    modelGroup.costUsd = roundCurrency(modelGroup.costUsd + record.costUsd);
    if (record.status === "error") modelGroup.errors += 1;
    if (record.ttftMs > 0) modelGroup.ttftValues.push(record.ttftMs);
    if (record.decodeTps > 0) modelGroup.decodeTpsValues.push(record.decodeTps);
    byModel.set(modelKey, modelGroup);

    const day = record.timestamp.slice(0, 10) || "unknown";
    const dayGroup = byDay.get(day) ?? { day, calls: 0, tokens: 0, costUsd: 0 };
    dayGroup.calls += 1;
    dayGroup.tokens += record.totalTokens;
    dayGroup.costUsd = roundCurrency(dayGroup.costUsd + record.costUsd);
    byDay.set(day, dayGroup);
  }

  summary.costUsd = roundCurrency(summary.costUsd);
  summary.averageLatencyMs = latencyCount > 0 ? Math.round(latencyTotal / latencyCount) : 0;
  summary.averageTtftMs = Math.round(average(ttftValues));
  summary.p50TtftMs = Math.round(percentile(ttftValues, 0.5));
  summary.p95TtftMs = Math.round(percentile(ttftValues, 0.95));
  summary.averageE2eLatencyMs = Math.round(average(e2eValues));
  summary.averageDecodeTps = roundMetric(average(decodeTpsValues));
  summary.averageRequestTps = roundMetric(average(requestTpsValues));
  summary.rps = roundMetric(calculateRps(records));
  summary.byModel = [...byModel.values()]
    .map((model) => ({
      key: model.key,
      provider: model.provider,
      model: model.model,
      calls: model.calls,
      tokens: model.tokens,
      costUsd: model.costUsd,
      errors: model.errors,
      avgTtftMs: Math.round(average(model.ttftValues)),
      avgDecodeTps: roundMetric(average(model.decodeTpsValues)),
    }))
    .sort((a, b) => b.tokens - a.tokens);
  summary.byDay = [...byDay.values()].sort((a, b) => a.day.localeCompare(b.day));
  summary.slowestRequests = [...records]
    .sort((a, b) => b.e2eLatencyMs - a.e2eLatencyMs)
    .slice(0, 8)
    .map((record) => ({
      requestId: record.requestId,
      timestamp: record.timestamp,
      provider: record.provider,
      model: record.model,
      operation: record.operation,
      e2eLatencyMs: record.e2eLatencyMs,
      ttftMs: record.ttftMs,
      outputTokens: record.outputTokens,
      decodeTps: record.decodeTps,
      status: record.status,
    }));
  return summary;
}

function isAcpUsageUpdate(record) {
  return (
    isPlainObject(record) &&
    record.method === "session/update" &&
    isPlainObject(record.params) &&
    isPlainObject(record.params.update) &&
    record.params.update.sessionUpdate === "usage_update"
  );
}

function normalizeAcpUsageUpdate(record, line) {
  const params = record.params;
  const update = params.update;
  const cost = isPlainObject(update.cost) ? update.cost : {};
  const usedTokens = integerFrom(update.used, 0);
  const contextWindowTokens = integerFrom(update.size, 0);
  const remainingTokens = Math.max(0, contextWindowTokens - usedTokens);
  const contextPercent =
    contextWindowTokens > 0 ? roundMetric((usedTokens / contextWindowTokens) * 100) : 0;

  return {
    schema: "acp.usage_update.v1",
    line,
    sessionId: String(params.sessionId ?? params.session_id ?? "").trim(),
    timestamp: normalizeTimestamp(record.timestamp ?? record.ts ?? update.timestamp ?? params.timestamp),
    usedTokens,
    contextWindowTokens,
    remainingTokens,
    contextPercent,
    costAmount: numberFrom(cost.amount, 0),
    costCurrency: String(cost.currency ?? "").trim().toUpperCase(),
  };
}

function summarizeAcpUsage(updates) {
  const emptyLatest = {
    sessionId: "",
    timestamp: "",
    usedTokens: 0,
    contextWindowTokens: 0,
    remainingTokens: 0,
    contextPercent: 0,
    costAmount: 0,
    costCurrency: "",
  };
  const summary = {
    updates: updates.length,
    sessions: 0,
    latest: emptyLatest,
    maxContextPercent: 0,
    bySession: [],
  };

  if (updates.length === 0) return summary;

  const bySession = new Map();

  for (const update of updates) {
    summary.maxContextPercent = Math.max(summary.maxContextPercent, update.contextPercent);
    const sessionId = update.sessionId || "(unknown session)";
    const session =
      bySession.get(sessionId) ??
      {
        sessionId,
        updates: 0,
        maxContextPercent: 0,
        latest: emptyLatest,
      };

    session.updates += 1;
    session.maxContextPercent = Math.max(session.maxContextPercent, update.contextPercent);
    session.latest = update;
    bySession.set(sessionId, session);
  }

  const latest = updates[updates.length - 1];
  summary.sessions = bySession.size;
  summary.latest = {
    sessionId: latest.sessionId,
    timestamp: latest.timestamp,
    usedTokens: latest.usedTokens,
    contextWindowTokens: latest.contextWindowTokens,
    remainingTokens: latest.remainingTokens,
    contextPercent: latest.contextPercent,
    costAmount: latest.costAmount,
    costCurrency: latest.costCurrency,
  };
  summary.maxContextPercent = roundMetric(summary.maxContextPercent);
  summary.bySession = [...bySession.values()]
    .map((session) => ({
      sessionId: session.sessionId,
      updates: session.updates,
      timestamp: session.latest.timestamp,
      usedTokens: session.latest.usedTokens,
      contextWindowTokens: session.latest.contextWindowTokens,
      remainingTokens: session.latest.remainingTokens,
      contextPercent: session.latest.contextPercent,
      maxContextPercent: roundMetric(session.maxContextPercent),
      costAmount: session.latest.costAmount,
      costCurrency: session.latest.costCurrency,
    }))
    .sort((a, b) => b.contextPercent - a.contextPercent || a.sessionId.localeCompare(b.sessionId));

  return summary;
}

function normalizeUsageRecord(record) {
  const usage = isPlainObject(record.usage) ? record.usage : {};
  const inputTokens = integerFrom(
    usage.input_tokens,
    usage.prompt_tokens,
    record.input_tokens,
    record.prompt_tokens,
    record.inputTokens,
    record.promptTokens,
  );
  const outputTokens = integerFrom(
    usage.output_tokens,
    usage.completion_tokens,
    record.output_tokens,
    record.completion_tokens,
    record.outputTokens,
    record.completionTokens,
  );
  const totalTokens = integerFrom(
    usage.total_tokens,
    record.total_tokens,
    record.totalTokens,
    inputTokens + outputTokens,
  );
  const status = String(record.status ?? record.outcome ?? (record.error ? "error" : "ok")).toLowerCase();
  const timestamp = normalizeTimestamp(record.timestamp ?? record.ts ?? record.created_at);
  const startedAt = normalizeOptionalTimestamp(record.started_at ?? record.startedAt ?? record.start_time);
  const firstTokenAt = normalizeOptionalTimestamp(
    record.first_token_at ?? record.firstTokenAt ?? record.first_token_time,
  );
  const endedAt = normalizeOptionalTimestamp(record.ended_at ?? record.endedAt ?? record.end_time);
  const explicitTtftMs = integerFrom(record.ttft_ms, record.ttftMs, record.time_to_first_token_ms, 0);
  const explicitLatencyMs = integerFrom(
    record.e2e_latency_ms,
    record.e2eLatencyMs,
    record.latency_ms,
    record.duration_ms,
    record.latencyMs,
    record.durationMs,
    0,
  );
  const ttftMs = explicitTtftMs || durationMs(startedAt, firstTokenAt);
  const e2eLatencyMs = explicitLatencyMs || durationMs(startedAt, endedAt);
  const generationMs = Math.max(0, e2eLatencyMs - ttftMs);
  const itlMs =
    outputTokens > 1 && generationMs > 0 ? Math.round(generationMs / (outputTokens - 1)) : 0;
  const decodeTps =
    outputTokens > 1 && generationMs > 0
      ? roundMetric((outputTokens - 1) / (generationMs / 1000))
      : 0;
  const requestTps =
    outputTokens > 0 && e2eLatencyMs > 0 ? roundMetric(outputTokens / (e2eLatencyMs / 1000)) : 0;

  return {
    schema: String(record.schema ?? "llm-trace.v1"),
    requestId: String(record.request_id ?? record.requestId ?? record.id ?? "").trim(),
    timestamp,
    provider: String(record.provider ?? "unknown").trim() || "unknown",
    model: String(record.model ?? "unknown").trim() || "unknown",
    operation: String(record.operation ?? record.method ?? record.endpoint ?? "unknown").trim() || "unknown",
    stream: Boolean(record.stream ?? record.streaming ?? false),
    inputTokens,
    outputTokens,
    totalTokens,
    costUsd: numberFrom(record.cost_usd, record.costUsd, record.cost, 0),
    latencyMs: e2eLatencyMs,
    e2eLatencyMs,
    ttftMs,
    generationMs,
    itlMs,
    decodeTps,
    requestTps,
    status: status === "error" || status === "failed" ? "error" : "ok",
    error: record.error ? String(record.error) : "",
  };
}

function normalizeTimestamp(value) {
  if (!value) return new Date(0).toISOString();
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return new Date(0).toISOString();
  return date.toISOString();
}

function normalizeOptionalTimestamp(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString();
}

function durationMs(startIso, endIso) {
  if (!startIso || !endIso) return 0;
  return Math.max(0, new Date(endIso).getTime() - new Date(startIso).getTime());
}

function integerFrom(...values) {
  for (const value of values) {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return Math.max(0, Math.round(parsed));
  }
  return 0;
}

function average(values) {
  if (values.length === 0) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function percentile(values, rank) {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const index = (sorted.length - 1) * rank;
  const lower = Math.floor(index);
  const upper = Math.ceil(index);
  if (lower === upper) return sorted[lower];
  return sorted[lower] + (sorted[upper] - sorted[lower]) * (index - lower);
}

function calculateRps(records) {
  if (records.length === 0) return 0;
  const times = records.map((record) => new Date(record.timestamp).getTime()).filter(Number.isFinite);
  if (times.length === 0) return 0;
  const spanSeconds = (Math.max(...times) - Math.min(...times)) / 1000;
  if (spanSeconds <= 0) return records.length;
  return records.length / spanSeconds;
}

function numberFrom(...values) {
  for (const value of values) {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return 0;
}

function roundMetric(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function roundCurrency(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function isPlainObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}
