import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { CircleMarker, MapContainer, Popup, TileLayer, ZoomControl } from "react-leaflet";
import {
  Activity,
  BarChart3,
  Bot,
  Database,
  FileJson,
  MapPinned,
  Plug,
  Power,
  RefreshCw,
  RotateCw,
  Send,
  Target,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { labeledCountEntries, labelTargetValue } from "../data/targetLabels.mjs";
import "leaflet/dist/leaflet.css";
import "./styles.css";

const statusColors = {
  pursue: "#21845f",
  explore: "#0f766e",
  pause: "#b7791f",
  blocked: "#b45309",
  closed: "#6b7280",
  avoid: "#b91c1c",
  unknown: "#94a3b8",
};

const chartColors = ["#0f766e", "#2563eb", "#b7791f", "#7c3aed", "#475569", "#b91c1c"];

function App() {
  const [repoRoot, setRepoRoot] = useState(localStorage.getItem("careerEngine.repoRoot") || "");
  const [usagePath, setUsagePath] = useState(localStorage.getItem("careerEngine.usagePath") || "");
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [liveUpdate, setLiveUpdate] = useState(null);
  const [recordingWarning, setRecordingWarning] = useState("");
  const [claudeStatus, setClaudeStatus] = useState({ connected: false, sessionId: "" });
  const [claudePrompt, setClaudePrompt] = useState("");
  const [claudeLog, setClaudeLog] = useState([]);
  const [claudeBusy, setClaudeBusy] = useState(false);
  const [claudeError, setClaudeError] = useState("");
  const [codexStatus, setCodexStatus] = useState({ connected: false, sessionId: "" });
  const [codexPrompt, setCodexPrompt] = useState("");
  const [codexLog, setCodexLog] = useState([]);
  const [codexBusy, setCodexBusy] = useState(false);
  const [codexError, setCodexError] = useState("");

  async function loadDashboard(next = {}) {
    setLoading(true);
    setError("");
    try {
      const data = await window.careerEngine.loadData({
        repoRoot: next.repoRoot ?? repoRoot,
        usagePath: next.usagePath ?? usagePath,
      });
      setDashboardData(data);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : String(loadError));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  useEffect(() => {
    if (!window.careerEngine.onDashboardDataChanged) return () => {};
    const offDataChanged = window.careerEngine.onDashboardDataChanged((update) => {
      setLiveUpdate(update);
      loadDashboard({ repoRoot: update.repoRoot || repoRoot, usagePath });
    });
    return () => offDataChanged();
  }, [repoRoot, usagePath]);

  useEffect(() => {
    window.careerEngine.claudeAcpStatus().then(setClaudeStatus).catch(() => {});
    const offUpdate = window.careerEngine.onClaudeAcpUpdate((update) => {
      setClaudeLog((current) => [...current, formatAcpUpdate(update)].slice(-120));
    });
    const offStderr = window.careerEngine.onClaudeAcpStderr((message) => {
      const trimmed = String(message).trim();
      if (!trimmed) return;
      setClaudeLog((current) => [...current, `[stderr] ${trimmed}`].slice(-120));
    });
    const offExit = window.careerEngine.onClaudeAcpExit((status) => {
      setClaudeStatus((current) => ({ ...current, connected: false }));
      setClaudeLog((current) => [...current, `[exit] ${status.code ?? "signal"} ${status.signal ?? ""}`].slice(-120));
    });
    return () => {
      offUpdate();
      offStderr();
      offExit();
    };
  }, []);

  useEffect(() => {
    const offWarning = window.careerEngine.onAcpRecordingWarning((warning) => {
      const message = `[usage-log] ${warning.provider}: ${warning.message}`;
      setRecordingWarning(message);
      if (warning.provider === "claude") {
        setClaudeLog((current) => [...current, message].slice(-120));
      } else if (warning.provider === "codex") {
        setCodexLog((current) => [...current, message].slice(-120));
      }
    });
    return () => offWarning();
  }, []);

  useEffect(() => {
    window.careerEngine.codexAcpStatus().then(setCodexStatus).catch(() => {});
    const offUpdate = window.careerEngine.onCodexAcpUpdate((update) => {
      setCodexLog((current) => [...current, formatAcpUpdate(update)].slice(-120));
    });
    const offStderr = window.careerEngine.onCodexAcpStderr((message) => {
      const trimmed = String(message).trim();
      if (!trimmed) return;
      setCodexLog((current) => [...current, `[stderr] ${trimmed}`].slice(-120));
    });
    const offExit = window.careerEngine.onCodexAcpExit((status) => {
      setCodexStatus((current) => ({ ...current, connected: false }));
      setCodexLog((current) => [...current, `[exit] ${status.code ?? "signal"} ${status.signal ?? ""}`].slice(-120));
    });
    return () => {
      offUpdate();
      offStderr();
      offExit();
    };
  }, []);

  async function chooseRepo() {
    const selected = await window.careerEngine.selectRepoRoot();
    if (!selected) return;
    setRepoRoot(selected);
    localStorage.setItem("careerEngine.repoRoot", selected);
    await loadDashboard({ repoRoot: selected });
  }

  async function chooseUsage() {
    const selected = await window.careerEngine.selectUsageFile();
    if (!selected) return;
    setUsagePath(selected);
    localStorage.setItem("careerEngine.usagePath", selected);
    await loadDashboard({ usagePath: selected });
  }

  async function connectClaude() {
    setClaudeBusy(true);
    setClaudeError("");
    try {
      const status = await window.careerEngine.connectClaudeAcp({
        cwd: dashboardData?.repoRoot || repoRoot || undefined,
      });
      setClaudeStatus(status);
      setClaudeLog((current) => [...current, "[connected] Claude ACP agent ready"].slice(-120));
    } catch (connectError) {
      setClaudeError(connectError instanceof Error ? connectError.message : String(connectError));
    } finally {
      setClaudeBusy(false);
    }
  }

  async function ensureClaudeSession() {
    if (claudeStatus.sessionId) return claudeStatus.sessionId;
    const session = await window.careerEngine.newClaudeAcpSession({
      cwd: dashboardData?.repoRoot || repoRoot || undefined,
      mcpServers: [],
    });
    setClaudeStatus((current) => ({ ...current, connected: true, sessionId: session.sessionId }));
    setClaudeLog((current) => [...current, `[session] ${session.sessionId}`].slice(-120));
    return session.sessionId;
  }

  async function sendClaudePrompt() {
    const text = claudePrompt.trim();
    if (!text) return;
    setClaudeBusy(true);
    setClaudeError("");
    try {
      const sessionId = await ensureClaudeSession();
      setClaudeLog((current) => [...current, `[user] ${text}`].slice(-120));
      const response = await window.careerEngine.promptClaudeAcp({ sessionId, prompt: text });
      setClaudeLog((current) => [...current, `[done] ${response.stopReason}`].slice(-120));
      setClaudePrompt("");
      const status = await window.careerEngine.claudeAcpStatus();
      setClaudeStatus(status);
      await loadDashboard();
    } catch (promptError) {
      setClaudeError(promptError instanceof Error ? promptError.message : String(promptError));
    } finally {
      setClaudeBusy(false);
    }
  }

  async function disconnectClaude() {
    setClaudeBusy(true);
    setClaudeError("");
    try {
      const status = await window.careerEngine.disconnectClaudeAcp();
      setClaudeStatus(status);
      setClaudeLog((current) => [...current, "[disconnected] Claude ACP agent stopped"].slice(-120));
    } catch (disconnectError) {
      setClaudeError(disconnectError instanceof Error ? disconnectError.message : String(disconnectError));
    } finally {
      setClaudeBusy(false);
    }
  }

  async function connectCodex() {
    setCodexBusy(true);
    setCodexError("");
    try {
      const status = await window.careerEngine.connectCodexAcp({
        cwd: dashboardData?.repoRoot || repoRoot || undefined,
      });
      setCodexStatus(status);
      setCodexLog((current) => [...current, "[connected] Codex ACP agent ready"].slice(-120));
    } catch (connectError) {
      setCodexError(connectError instanceof Error ? connectError.message : String(connectError));
    } finally {
      setCodexBusy(false);
    }
  }

  async function ensureCodexSession() {
    if (codexStatus.sessionId) return codexStatus.sessionId;
    const session = await window.careerEngine.newCodexAcpSession({
      cwd: dashboardData?.repoRoot || repoRoot || undefined,
      mcpServers: [],
    });
    setCodexStatus((current) => ({ ...current, connected: true, sessionId: session.sessionId }));
    setCodexLog((current) => [...current, `[session] ${session.sessionId}`].slice(-120));
    return session.sessionId;
  }

  async function sendCodexPrompt() {
    const text = codexPrompt.trim();
    if (!text) return;
    setCodexBusy(true);
    setCodexError("");
    try {
      const sessionId = await ensureCodexSession();
      setCodexLog((current) => [...current, `[user] ${text}`].slice(-120));
      const response = await window.careerEngine.promptCodexAcp({ sessionId, prompt: text });
      setCodexLog((current) => [...current, `[done] ${response.stopReason}`].slice(-120));
      setCodexPrompt("");
      const status = await window.careerEngine.codexAcpStatus();
      setCodexStatus(status);
      await loadDashboard();
    } catch (promptError) {
      setCodexError(promptError instanceof Error ? promptError.message : String(promptError));
    } finally {
      setCodexBusy(false);
    }
  }

  async function disconnectCodex() {
    setCodexBusy(true);
    setCodexError("");
    try {
      const status = await window.careerEngine.disconnectCodexAcp();
      setCodexStatus(status);
      setCodexLog((current) => [...current, "[disconnected] Codex ACP agent stopped"].slice(-120));
    } catch (disconnectError) {
      setCodexError(disconnectError instanceof Error ? disconnectError.message : String(disconnectError));
    } finally {
      setCodexBusy(false);
    }
  }

  const view = useMemo(() => buildViewModel(dashboardData), [dashboardData]);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">ce</div>
          <div>
            <div className="brand-title">career-engine</div>
            <div className="brand-subtitle">fieldwork observability</div>
          </div>
        </div>
        <nav className="nav-list">
          <a className="nav-link active" href="#overview">
            <BarChart3 aria-hidden />
            Overview
          </a>
          <a className="nav-link" href="#targets">
            <Target aria-hidden />
            Targets
          </a>
          <a className="nav-link" href="#map">
            <MapPinned aria-hidden />
            Map
          </a>
          <a className="nav-link" href="#llm">
            <Activity aria-hidden />
            Usage
          </a>
          <a className="nav-link" href="#harness">
            <Bot aria-hidden />
            Harness
          </a>
          <a className="nav-link" href="#protocols">
            <FileJson aria-hidden />
            Protocols
          </a>
        </nav>
        <div className="sidebar-note">
          <div className="note-label">Local sources</div>
          <p>markdown frontmatter + ACP usage events</p>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h1>Fieldwork Cockpit</h1>
            <div className="repo-root">
              <span className="repo-path">{dashboardData?.repoRoot || "Loading repository..."}</span>
              <span className="live-pill">Live</span>
              {dashboardData?.generatedAt ? <span>{formatDateTime(dashboardData.generatedAt)}</span> : null}
              {liveUpdate ? <span>{liveUpdate.reason}</span> : null}
            </div>
          </div>
          <div className="topbar-actions">
            <button className="button secondary" type="button" onClick={chooseRepo}>
              <Database aria-hidden />
              Repository
            </button>
            <button className="button secondary" type="button" onClick={chooseUsage}>
              <FileJson aria-hidden />
              Trace Import
            </button>
            <button className="button primary" type="button" onClick={() => loadDashboard()} disabled={loading}>
              <RefreshCw aria-hidden className={loading ? "spin" : ""} />
              {loading ? "Loading" : "Refresh"}
            </button>
          </div>
        </header>

        {error ? <div className="warning-strip">{error}</div> : null}
        {recordingWarning ? <div className="warning-strip">{recordingWarning}</div> : null}
        {dashboardData?.warnings?.length ? (
          <div className="warning-strip">{dashboardData.warnings.join(" | ")}</div>
        ) : null}

        <section id="overview" className="overview-grid">
          <MetricCard
            label="Target Metadata"
            value={`${view.metadataQuality.targetMetadataCount}/${view.metadataQuality.targetNoteCount}`}
            detail={`${formatPercent(view.metadataQuality.coveragePercent)} target.v1 coverage`}
          />
          <MetricCard label="Open / Paused" value={view.openOrPaused} detail={`${view.closedTargets} blocked / closed / avoid`} />
          <MetricCard
            label="Front Matter Issues"
            value={view.metadataQuality.issueCounts.error}
            detail={`${view.metadataQuality.issueCounts.warning} warnings in ${view.metadataQuality.issueCounts.files} files`}
          />
          <MetricCard label="ACP Sessions" value={formatInteger(view.usage.acp.sessions)} detail={`${formatInteger(view.usage.acp.updates)} usage updates`} />
        </section>

        <section className="chart-grid">
          <Panel title="Target Decisions" subtitle="Current action state from target.v1 decision">
            <EmptyAware empty={view.statusData.length === 0} message="No target decisions yet.">
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={view.statusData} dataKey="value" nameKey="name" innerRadius={58} outerRadius={88} paddingAngle={3}>
                    {view.statusData.map((entry, index) => (
                      <Cell key={entry.key} fill={statusColors[entry.key] || chartColors[index % chartColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip content={<ChartTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <Legend data={view.statusData} colors={statusColors} />
            </EmptyAware>
          </Panel>

          <Panel title="Pipeline Stage" subtitle="Where each structured target sits now">
            <EmptyAware empty={view.stageData.length === 0} message="No pipeline stages yet.">
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={view.stageData} layout="vertical" margin={{ top: 4, right: 18, left: 18, bottom: 4 }}>
                  <CartesianGrid horizontal={false} stroke="#e7ece7" />
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="name" width={120} tickLine={false} axisLine={false} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="value" radius={[0, 6, 6, 0]} fill="#2563eb" />
                </BarChart>
              </ResponsiveContainer>
            </EmptyAware>
          </Panel>

          <Panel title="Process Outcomes" subtitle="Separates what happened from what to do next">
            <EmptyAware empty={view.outcomeData.length === 0} message="No process outcomes yet.">
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={view.outcomeData} layout="vertical" margin={{ top: 4, right: 18, left: 18, bottom: 4 }}>
                  <CartesianGrid horizontal={false} stroke="#e7ece7" />
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="name" width={120} tickLine={false} axisLine={false} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="value" radius={[0, 6, 6, 0]} fill="#0f766e" />
                </BarChart>
              </ResponsiveContainer>
            </EmptyAware>
          </Panel>

          <Panel title="Primary Reasons" subtitle="Single reason_code per target for comparable counts">
            <EmptyAware empty={view.reasonData.length === 0} message="No reason codes yet.">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={view.reasonData} layout="vertical" margin={{ top: 4, right: 18, left: 18, bottom: 4 }}>
                  <CartesianGrid horizontal={false} stroke="#e7ece7" />
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="name" width={150} tickLine={false} axisLine={false} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="value" fill="#b7791f" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </EmptyAware>
          </Panel>
        </section>

        <section id="targets" className="content-grid wide-left">
          <Panel title="Active Targets" subtitle="Pursue, explore, and pause records only">
            <DataTable
              columns={["Target", "Decision", "Outcome", "Next"]}
              rows={view.activeTargets.map((target) => [
                target.name,
                target.statusLabel,
                target.outcomeLabel,
                target.nextEvidence,
              ])}
            />
          </Panel>

          <Panel title="Front Matter Health" subtitle="Structured metadata coverage and field-level drift">
            <div className="quality-grid">
              <TraceStat label="Coverage" value={formatPercent(view.metadataQuality.coveragePercent)} />
              <TraceStat label="Clean" value={formatPercent(view.metadataQuality.cleanPercent)} />
              <TraceStat label="Errors" value={view.metadataQuality.issueCounts.error} />
              <TraceStat label="Warnings" value={view.metadataQuality.issueCounts.warning} />
            </div>
            <div className="section-gap">
              <DataTable
                columns={["File", "Level", "Field", "Problem", "Value"]}
                rows={view.frontmatterIssues.map((issue) => [
                  issue.file,
                  issue.severity,
                  issue.field,
                  issue.message,
                  issue.value || "n/a",
                ])}
              />
            </div>
          </Panel>

          <Panel title="Work Surfaces" subtitle="What kind of work the current target set represents">
            <EmptyAware empty={view.workSurfaceData.length === 0} message="No work-surface tags yet.">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={view.workSurfaceData} layout="vertical" margin={{ top: 6, right: 16, left: 28, bottom: 6 }}>
                  <CartesianGrid horizontal={false} stroke="#e7ece7" />
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="name" width={150} tickLine={false} axisLine={false} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="value" fill="#2563eb" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </EmptyAware>
          </Panel>

          <Panel title="Risk Flags" subtitle="Why current targets may fail or stall">
            <EmptyAware empty={view.riskFlagData.length === 0} message="No risk flags yet.">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={view.riskFlagData} layout="vertical" margin={{ top: 6, right: 16, left: 28, bottom: 6 }}>
                  <CartesianGrid horizontal={false} stroke="#e7ece7" />
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="name" width={150} tickLine={false} axisLine={false} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="value" fill="#b91c1c" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </EmptyAware>
          </Panel>
        </section>

        <section id="map" className="content-grid wide-left">
          <Panel title="Target Map" subtitle="Structured locations first, conservative note-text inference second">
            <TargetMap
              points={view.locationPoints}
              mappedCount={view.locationSummary.mappedTargetCount}
              unmappedCount={view.locationSummary.unmappedTargetCount}
            />
          </Panel>

          <Panel title="Location Counts" subtitle="Counts by mapped place and source quality">
            <DataTable
              columns={["Place", "Region", "Targets", "Active", "Blocked / Closed", "Inferred"]}
              rows={view.locationPoints.map((point) => [
                point.name,
                point.region,
                point.value,
                point.active,
                point.blockedOrClosed,
                point.inferred,
              ])}
            />
          </Panel>
        </section>

        <section id="llm" className="content-grid wide-left">
          <Panel title="Slowest LLM Requests" subtitle="Request-level trace rows sorted by e2e latency">
            <DataTable
              columns={["Request", "Model", "TTFT", "E2E", "TPS", "Status"]}
              rows={view.usage.slowestRequests.map((request) => [
                request.requestId || "(no id)",
                `${request.provider} / ${request.model}`,
                `${request.ttftMs}ms`,
                `${request.e2eLatencyMs}ms`,
                request.decodeTps,
                request.status,
              ])}
            />
          </Panel>

          <Panel title="Trace Summary" subtitle="Core LLM-call observability">
            <div className="trace-summary">
              <TraceStat label="Error rate" value={`${view.errorRate}%`} />
              <TraceStat label="RPS" value={view.usage.rps || 0} />
              <TraceStat label="p95 TTFT" value={`${view.usage.p95TtftMs || 0}ms`} />
              <TraceStat label="Avg E2E" value={`${view.usage.averageE2eLatencyMs || 0}ms`} />
              <TraceStat label="Cost" value={formatCurrency(view.usage.costUsd)} />
            </div>
          </Panel>

          <Panel title="ACP Session Usage" subtitle="Native session/update usage_update context and cost state">
            <EmptyAware empty={view.usage.acp.updates === 0} message="No ACP usage updates yet.">
              <div className="acp-usage-grid">
                <div className="trace-summary">
                  <TraceStat label="Sessions" value={view.usage.acp.sessions} />
                  <TraceStat label="Updates" value={view.usage.acp.updates} />
                  <TraceStat label="Latest Context" value={formatPercent(view.usage.acp.latest.contextPercent)} />
                  <TraceStat label="Remaining" value={formatInteger(view.usage.acp.latest.remainingTokens)} />
                  <TraceStat
                    label="Session Cost"
                    value={formatCurrencyAmount(view.usage.acp.latest.costAmount, view.usage.acp.latest.costCurrency)}
                  />
                </div>
                <DataTable
                  columns={["Session", "Context", "Remaining", "Max", "Cost", "Updates"]}
                  rows={view.usage.acp.bySession.map((session) => [
                    session.sessionId,
                    `${formatInteger(session.usedTokens)} / ${formatInteger(session.contextWindowTokens)} (${formatPercent(session.contextPercent)})`,
                    formatInteger(session.remainingTokens),
                    formatPercent(session.maxContextPercent),
                    formatCurrencyAmount(session.costAmount, session.costCurrency),
                    session.updates,
                  ])}
                />
              </div>
            </EmptyAware>
          </Panel>
        </section>

        <section id="harness" className="content-grid wide-left">
          <Panel title="Claude Code via ACP" subtitle="Claude Code adapter">
            <div className="harness-controls">
              <div className="harness-status">
                <TraceStat label="Connection" value={claudeStatus.connected ? "connected" : "stopped"} />
                <TraceStat label="Session" value={claudeStatus.sessionId || "none"} />
              </div>
              {claudeError ? <div className="warning-strip">{claudeError}</div> : null}
              <textarea
                className="prompt-box"
                value={claudePrompt}
                onChange={(event) => setClaudePrompt(event.target.value)}
                placeholder="Ask about this workspace"
              />
              <div className="harness-actions">
                <button className="button secondary" type="button" onClick={connectClaude} disabled={claudeBusy}>
                  <Plug aria-hidden />
                  Connect
                </button>
                <button className="button secondary" type="button" onClick={disconnectClaude} disabled={claudeBusy || !claudeStatus.connected}>
                  <Power aria-hidden />
                  Stop
                </button>
                <button className="button primary" type="button" onClick={sendClaudePrompt} disabled={claudeBusy || !claudePrompt.trim()}>
                  <Send aria-hidden />
                  Send
                </button>
              </div>
            </div>
          </Panel>

          <Panel title="ACP Updates" subtitle="Live session/update messages from the Claude harness">
            <EmptyAware empty={claudeLog.length === 0} message="No ACP updates yet.">
              <pre className="harness-log">{claudeLog.join("\n")}</pre>
            </EmptyAware>
          </Panel>

          <Panel title="Codex via ACP" subtitle="Codex adapter">
            <div className="harness-controls">
              <div className="harness-status">
                <TraceStat label="Connection" value={codexStatus.connected ? "connected" : "stopped"} />
                <TraceStat label="Session" value={codexStatus.sessionId || "none"} />
              </div>
              {codexError ? <div className="warning-strip">{codexError}</div> : null}
              <textarea
                className="prompt-box"
                value={codexPrompt}
                onChange={(event) => setCodexPrompt(event.target.value)}
                placeholder="Ask about this workspace"
              />
              <div className="harness-actions">
                <button className="button secondary" type="button" onClick={connectCodex} disabled={codexBusy}>
                  <Plug aria-hidden />
                  Connect
                </button>
                <button className="button secondary" type="button" onClick={disconnectCodex} disabled={codexBusy || !codexStatus.connected}>
                  <Power aria-hidden />
                  Stop
                </button>
                <button className="button primary" type="button" onClick={sendCodexPrompt} disabled={codexBusy || !codexPrompt.trim()}>
                  <Send aria-hidden />
                  Send
                </button>
              </div>
            </div>
          </Panel>

          <Panel title="Codex ACP Updates" subtitle="Live session/update messages from the Codex harness">
            <EmptyAware empty={codexLog.length === 0} message="No ACP updates yet.">
              <pre className="harness-log">{codexLog.join("\n")}</pre>
            </EmptyAware>
          </Panel>
        </section>

        <section id="protocols" className="protocol-panel">
          <Panel title="Data Protocols" subtitle="Markdown files now follow Agent Skills-style metadata + body sections">
            <div className="protocol-grid">
              {[
                "profile.v1",
                "target.v1",
                "target-dossier.v1",
                "market-report.v1",
                "signal-ledger.v1",
                "conversation-note.v1",
                "decision-log.v1",
                "weekly-synthesis.v1",
                "work-model.v1",
                "public-surface.v1",
                "llm-trace.v1",
                "ACP usage",
                "Claude ACP harness",
                "Codex ACP harness",
              ].map((schema) => (
                <span className="protocol-chip" key={schema}>
                  {schema}
                </span>
              ))}
            </div>
          </Panel>
        </section>
      </main>
    </div>
  );
}

function MetricCard({ label, value, detail }) {
  return (
    <article className="metric-card">
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
      <div className="metric-detail">{detail}</div>
    </article>
  );
}

function Panel({ title, subtitle, children }) {
  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
      </div>
      <div className="panel-body">{children}</div>
    </section>
  );
}

function EmptyAware({ empty, message, children }) {
  if (empty) return <div className="empty-state">{message}</div>;
  return children;
}

function Legend({ data, colors }) {
  return (
    <div className="legend">
      {data.map((entry, index) => (
        <div className="legend-item" key={entry.key}>
          <span style={{ background: colors[entry.key] || chartColors[index % chartColors.length] }} />
          {entry.name}: {entry.value}
        </div>
      ))}
    </div>
  );
}

function TargetMap({ points, mappedCount, unmappedCount }) {
  const [tileState, setTileState] = useState("loading");
  const [tileLayerKey, setTileLayerKey] = useState(0);
  const maxValue = Math.max(1, ...points.map((point) => point.value));

  function retryTiles() {
    setTileState("loading");
    setTileLayerKey((current) => current + 1);
  }

  if (points.length === 0) {
    return (
      <div className="empty-state compact-empty">
        No mapped targets yet. Add `locations: [shanghai_china]` to target frontmatter.
      </div>
    );
  }

  return (
    <div className="map-wrap">
      <div className="leaflet-map-shell">
        <MapContainer
          center={mapCenter(points)}
          zoom={2}
          minZoom={1}
          maxZoom={7}
          scrollWheelZoom={false}
          zoomControl={false}
          className="leaflet-target-map"
          worldCopyJump
        >
          <TileLayer
            key={tileLayerKey}
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            eventHandlers={{
              load: () => setTileState("ready"),
              tileerror: () => setTileState("error"),
            }}
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <ZoomControl position="bottomright" />
          {points.map((point) => {
            const radius = 8 + (point.value / maxValue) * 16;
            const color = point.active > 0 ? "#0f766e" : "#475569";
            return (
              <CircleMarker
                key={point.key}
                center={[point.lat, point.lon]}
                radius={radius}
                pathOptions={{
                  color: "#ffffff",
                  weight: 3,
                  fillColor: color,
                  fillOpacity: 0.86,
                }}
              >
                <Popup>
                  <div className="map-popup">
                    <strong>{point.name}</strong>
                    <span>{point.region}</span>
                    <span>
                      {point.value} targets, {point.active} active
                    </span>
                    {point.inferred ? <span>{point.inferred} inferred from note text</span> : null}
                  </div>
                </Popup>
              </CircleMarker>
            );
          })}
        </MapContainer>
        {tileState === "loading" ? <div className="map-status">Loading basemap...</div> : null}
        {tileState === "error" ? (
          <div className="map-status map-status-error" role="status">
            <span>Basemap unavailable</span>
            <button type="button" onClick={retryTiles} aria-label="Retry basemap loading" title="Retry basemap loading">
              <RotateCw aria-hidden />
            </button>
          </div>
        ) : null}
      </div>
      <div className="map-footer">
        <TraceStat label="Mapped targets" value={mappedCount} />
        <TraceStat label="Unmapped targets" value={unmappedCount} />
      </div>
    </div>
  );
}

function DataTable({ columns, rows }) {
  if (rows.length === 0) return <div className="empty-state compact-empty">No rows yet.</div>;
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={`${row[0]}-${rowIndex}`}>
              {row.map((cell, cellIndex) => (
                <td key={`${cell}-${cellIndex}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function mapCenter(points) {
  if (!points.length) return [30, 20];
  const activePoints = points.filter((point) => point.active > 0);
  const focusPoints = activePoints.length ? activePoints : points;
  const lat = focusPoints.reduce((sum, point) => sum + point.lat, 0) / focusPoints.length;
  const lon = focusPoints.reduce((sum, point) => sum + point.lon, 0) / focusPoints.length;
  return [roundTo(lat, 2), roundTo(lon, 2)];
}

function TraceStat({ label, value }) {
  return (
    <div className="trace-stat">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      {label ? <div className="tooltip-label">{label}</div> : null}
      {payload.map((item) => (
        <div className="tooltip-row" key={item.dataKey || item.name}>
          <span style={{ background: item.color }} />
          {item.name || item.dataKey}: {item.value}
        </div>
      ))}
    </div>
  );
}

function formatAcpUpdate(params) {
  const update = params?.update ?? {};
  switch (update.sessionUpdate) {
    case "agent_message_chunk":
      return `[assistant] ${update.content?.text ?? `[${update.content?.type ?? "content"}]`}`;
    case "agent_thought_chunk":
      return `[thought] ${update.content?.text ?? ""}`;
    case "tool_call":
      return `[tool] ${update.title ?? update.toolCallId ?? "tool call"} ${update.status ?? ""}`.trim();
    case "tool_call_update":
      return `[tool] ${update.toolCallId ?? "tool call"} ${update.status ?? "updated"}`;
    case "usage_update":
      return `[usage] ${formatInteger(update.used)} / ${formatInteger(update.size)} tokens${update.cost ? ` ${formatCurrencyAmount(update.cost.amount, update.cost.currency)}` : ""}`;
    case "plan":
    case "plan_update":
    case "plan_removed":
    case "current_mode_update":
    case "available_commands_update":
    case "config_option_update":
    case "session_info_update":
      return `[${update.sessionUpdate}]`;
    default:
      return `[update] ${JSON.stringify(params)}`;
  }
}

function buildViewModel(data) {
  const career = data?.career ?? {};
  const usageSummary = data?.usage?.summary ?? {
    totalCalls: 0,
    totalTokens: 0,
    errorCount: 0,
    costUsd: 0,
    p50TtftMs: 0,
    p95TtftMs: 0,
    averageDecodeTps: 0,
    averageE2eLatencyMs: 0,
    rps: 0,
    byDay: [],
    byModel: [],
    slowestRequests: [],
  };
  const usage = { ...usageSummary, acp: usageSummary.acp ?? emptyAcpUsage() };

  const statusCounts = career.statusCounts ?? {};
  const statusData = labeledCountEntries(statusCounts, "decision").filter((item) => item.value > 0);
  const stageData = labeledCountEntries(career.stageCounts ?? {}, "stage").slice(0, 8);
  const outcomeData = labeledCountEntries(career.outcomeCounts ?? {}, "outcome").slice(0, 8);
  const reasonData = labeledCountEntries(career.reasonCounts ?? {}, "reason").slice(0, 8);
  const workSurfaceData = objectEntries(career.workSurfaceCounts ?? {}).slice(0, 10);
  const riskFlagData = objectEntries(career.riskFlagCounts ?? {}).slice(0, 10);
  const metadataQuality = career.metadataQuality ?? emptyMetadataQuality();
  const frontmatterIssues = (metadataQuality.issues ?? []).slice(0, 16);
  const locationSummary = career.locationSummary ?? emptyLocationSummary();
  const locationPoints = locationSummary.locationPoints ?? [];
  const activeTargets = (career.activeTargets ?? []).map((target) => ({
    ...target,
    statusLabel: labelTargetValue("decision", target.statusKind),
    outcomeLabel: labelTargetValue("outcome", target.outcome || "unknown"),
    stageLabel: labelTargetValue("stage", target.stage || "unknown"),
    reasonLabel: labelTargetValue("reason", target.reasonCode || "unknown"),
  }));
  const openOrPaused = (statusCounts.pursue ?? 0) + (statusCounts.explore ?? 0) + (statusCounts.pause ?? 0);
  const closedTargets = (statusCounts.closed ?? 0) + (statusCounts.blocked ?? 0) + (statusCounts.avoid ?? 0);
  const errorRate = usage.totalCalls ? Math.round((usage.errorCount / usage.totalCalls) * 1000) / 10 : 0;

  return {
    usage,
    statusData,
    stageData,
    outcomeData,
    reasonData,
    workSurfaceData,
    riskFlagData,
    metadataQuality,
    frontmatterIssues,
    locationSummary,
    locationPoints,
    activeTargets,
    openOrPaused,
    closedTargets,
    interviewFailed: career.outcomeCounts?.interview_failed ?? 0,
    errorRate,
  };
}

function emptyLocationSummary() {
  return {
    locationPoints: [],
    regionCounts: {},
    mappedTargetCount: 0,
    unmappedTargetCount: 0,
    unmappedTargets: [],
  };
}

function emptyMetadataQuality() {
  return {
    targetNoteCount: 0,
    targetMetadataCount: 0,
    validTargetMetadataCount: 0,
    coveragePercent: 0,
    cleanPercent: 0,
    issueCounts: {
      error: 0,
      warning: 0,
      files: 0,
    },
    issues: [],
  };
}

function emptyAcpUsage() {
  return {
    updates: 0,
    sessions: 0,
    maxContextPercent: 0,
    latest: {
      sessionId: "",
      timestamp: "",
      usedTokens: 0,
      contextWindowTokens: 0,
      remainingTokens: 0,
      contextPercent: 0,
      costAmount: 0,
      costCurrency: "",
    },
    bySession: [],
  };
}

function objectEntries(record) {
  return Object.entries(record ?? {})
    .map(([name, value]) => ({ key: name, name, value }))
    .sort((a, b) => b.value - a.value || a.name.localeCompare(b.name));
}

function formatInteger(value) {
  return new Intl.NumberFormat("en-US").format(value ?? 0);
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value ?? 0);
}

function formatCurrencyAmount(value, currency) {
  if (!currency) return value ? String(value) : "n/a";
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(value ?? 0);
  } catch {
    return `${value ?? 0} ${currency}`;
  }
}

function formatPercent(value) {
  return `${value ?? 0}%`;
}

function roundTo(value, digits) {
  const multiplier = 10 ** digits;
  return Math.round((value + Number.EPSILON) * multiplier) / multiplier;
}

function formatDateTime(value) {
  if (!value) return "";
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(value));
  } catch {
    return String(value);
  }
}

createRoot(document.querySelector("#root")).render(<App />);
