import { app, BrowserWindow, dialog, ipcMain } from "electron";
import { watch } from "node:fs";
import { stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

import { CLAUDE_ACP_PACKAGE, createClaudeAcpClient } from "../acp/claudeAcpClient.mjs";
import { CODEX_ACP_PACKAGE, createCodexAcpClient } from "../acp/codexAcpClient.mjs";
import {
  appendAcpEvent,
  createAcpSessionUpdateEvent,
  defaultAcpEventsPath,
  isUsageSessionUpdate,
} from "../data/acpEventLog.mjs";
import { readDashboardData } from "../data/repository.mjs";

const currentFile = fileURLToPath(import.meta.url);
const currentDir = path.dirname(currentFile);
const defaultRepoRoot = path.resolve(currentDir, "../../..");

let mainWindow;
let claudeAcpClient;
let codexAcpClient;
let activeRepoRoot = defaultRepoRoot;
let activeUsagePath = "";
let dashboardWatchers = [];
let dashboardWatcherSignature = "";
let dashboardChangeTimer;

app.whenReady().then(() => {
  registerIpcHandlers();
  createMainWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createMainWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1360,
    height: 900,
    minWidth: 1040,
    minHeight: 720,
    title: "career-engine dashboard",
    backgroundColor: "#f7f8f7",
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      preload: path.join(currentDir, "preload.cjs"),
    },
  });

  mainWindow.loadFile(path.resolve(currentDir, "../../dist/index.html"));
  mainWindow.on("closed", () => {
    mainWindow = undefined;
    closeDashboardWatchers();
  });
}

function registerIpcHandlers() {
  ipcMain.handle("dashboard:load", async (_event, options = {}) => {
    const repoRoot = setActiveRepoRoot(options.repoRoot || defaultRepoRoot);
    activeUsagePath = options.usagePath ? path.resolve(options.usagePath) : "";
    await configureDashboardWatchers();
    return readDashboardData({
      repoRoot,
      usagePath: activeUsagePath,
    });
  });

  ipcMain.handle("dialog:selectRepoRoot", async () => {
    const result = await dialog.showOpenDialog(mainWindow, {
      title: "Select career-engine repository",
      defaultPath: defaultRepoRoot,
      properties: ["openDirectory"],
    });
    return result.canceled ? "" : result.filePaths[0];
  });

  ipcMain.handle("dialog:selectUsageFile", async () => {
    const result = await dialog.showOpenDialog(mainWindow, {
      title: "Select LLM trace JSONL",
      defaultPath: defaultRepoRoot,
      properties: ["openFile"],
      filters: [
        { name: "Usage logs", extensions: ["jsonl", "json", "log", "txt"] },
        { name: "All files", extensions: ["*"] },
      ],
    });
    return result.canceled ? "" : result.filePaths[0];
  });

  ipcMain.handle("acp:claudeStatus", async () => {
    return claudeAcpClient?.status() ?? {
      provider: "claude",
      protocol: "ACP",
      adapterPackage: CLAUDE_ACP_PACKAGE,
      connected: false,
      sessionId: "",
      cwd: activeRepoRoot,
    };
  });

  ipcMain.handle("acp:connectClaude", async (_event, options = {}) => {
    setActiveRepoRoot(options.cwd || options.repoRoot || activeRepoRoot);
    return getClaudeAcpClient(options).connect();
  });

  ipcMain.handle("acp:newClaudeSession", async (_event, options = {}) => {
    const cwd = setActiveRepoRoot(options.cwd || activeRepoRoot);
    return getClaudeAcpClient(options).newSession({
      cwd,
      additionalDirectories: options.additionalDirectories,
      mcpServers: options.mcpServers ?? [],
    });
  });

  ipcMain.handle("acp:promptClaude", async (_event, options = {}) => {
    return getClaudeAcpClient(options).prompt(options.prompt, {
      sessionId: options.sessionId,
    });
  });

  ipcMain.handle("acp:disconnectClaude", async () => {
    if (!claudeAcpClient) return { connected: false };
    claudeAcpClient.disconnect();
    return claudeAcpClient.status();
  });

  ipcMain.handle("acp:codexStatus", async () => {
    return codexAcpClient?.status() ?? {
      provider: "codex",
      protocol: "ACP",
      adapterPackage: CODEX_ACP_PACKAGE,
      connected: false,
      sessionId: "",
      cwd: activeRepoRoot,
    };
  });

  ipcMain.handle("acp:connectCodex", async (_event, options = {}) => {
    setActiveRepoRoot(options.cwd || options.repoRoot || activeRepoRoot);
    return getCodexAcpClient(options).connect();
  });

  ipcMain.handle("acp:newCodexSession", async (_event, options = {}) => {
    const cwd = setActiveRepoRoot(options.cwd || activeRepoRoot);
    return getCodexAcpClient(options).newSession({
      cwd,
      additionalDirectories: options.additionalDirectories,
      mcpServers: options.mcpServers ?? [],
    });
  });

  ipcMain.handle("acp:promptCodex", async (_event, options = {}) => {
    return getCodexAcpClient(options).prompt(options.prompt, {
      sessionId: options.sessionId,
    });
  });

  ipcMain.handle("acp:disconnectCodex", async () => {
    if (!codexAcpClient) return { connected: false };
    codexAcpClient.disconnect();
    return codexAcpClient.status();
  });
}

function getClaudeAcpClient(options = {}) {
  if (claudeAcpClient) return claudeAcpClient;
  claudeAcpClient = createClaudeAcpClient({
    cwd: options.cwd || activeRepoRoot,
    onSessionUpdate(update) {
      recordAcpUsageUpdate("claude", update);
      mainWindow?.webContents.send("acp:claudeUpdate", update);
    },
    onStderr(message) {
      mainWindow?.webContents.send("acp:claudeStderr", message);
    },
    onExit(status) {
      mainWindow?.webContents.send("acp:claudeExit", status);
    },
  });
  return claudeAcpClient;
}

function getCodexAcpClient(options = {}) {
  if (codexAcpClient) return codexAcpClient;
  codexAcpClient = createCodexAcpClient({
    cwd: options.cwd || activeRepoRoot,
    onSessionUpdate(update) {
      recordAcpUsageUpdate("codex", update);
      mainWindow?.webContents.send("acp:codexUpdate", update);
    },
    onStderr(message) {
      mainWindow?.webContents.send("acp:codexStderr", message);
    },
    onExit(status) {
      mainWindow?.webContents.send("acp:codexExit", status);
    },
  });
  return codexAcpClient;
}

function setActiveRepoRoot(candidate) {
  activeRepoRoot = path.resolve(candidate || defaultRepoRoot);
  return activeRepoRoot;
}

function recordAcpUsageUpdate(provider, params) {
  if (!isUsageSessionUpdate(params)) return;

  const event = createAcpSessionUpdateEvent({ provider, params });
  const logPath = defaultAcpEventsPath(activeRepoRoot);
  appendAcpEvent(logPath, event)
    .then(() => scheduleDashboardDataChanged("ACP usage log"))
    .catch((error) => {
      mainWindow?.webContents.send("acp:recordingWarning", {
        provider,
        path: logPath,
        message: error instanceof Error ? error.message : String(error),
      });
    });
}

async function configureDashboardWatchers() {
  const specs = await findWatchableDashboardSpecs(buildDashboardWatchSpecs());
  const nextSignature = specs.map((spec) => `${spec.scope}:${spec.watchPath}:${spec.fileName ?? ""}`).join("|");
  if (nextSignature === dashboardWatcherSignature) return;

  closeDashboardWatchers();
  dashboardWatcherSignature = nextSignature;

  for (const spec of specs) {
    startDashboardWatcher(spec);
  }
}

function buildDashboardWatchSpecs() {
  const specs = [
    {
      scope: "root",
      watchPath: activeRepoRoot,
      reason: "repository metadata",
    },
    {
      scope: "targets",
      watchPath: path.join(activeRepoRoot, "targets"),
      reason: "target notes",
    },
    {
      scope: "logs",
      watchPath: path.join(activeRepoRoot, "logs"),
      reason: "ACP usage log",
    },
  ];

  if (activeUsagePath) {
    specs.push({
      scope: "usage",
      watchPath: path.dirname(activeUsagePath),
      fileName: path.basename(activeUsagePath),
      reason: "trace import",
    });
  }

  const seen = new Set();
  return specs.filter((spec) => {
    const key = `${spec.scope}:${spec.watchPath}:${spec.fileName ?? ""}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

async function findWatchableDashboardSpecs(specs) {
  const watchableSpecs = [];
  for (const spec of specs) {
    try {
      const watcherTarget = await stat(spec.watchPath);
      if (watcherTarget.isDirectory()) watchableSpecs.push(spec);
    } catch {
      // Missing targets/logs directories are valid in a markdown-first workspace.
    }
  }
  return watchableSpecs;
}

function startDashboardWatcher(spec) {
  try {
    const watcher = watch(spec.watchPath, { persistent: false }, (_eventType, filename) => {
      if (!shouldNotifyDashboardChange(spec, filename)) return;
      scheduleDashboardDataChanged(spec.reason);
    });
    watcher.on("error", () => {});
    dashboardWatchers.push(watcher);
  } catch {
    // Watching is best-effort; manual refresh still reloads the same data.
  }
}

function shouldNotifyDashboardChange(spec, filename) {
  const changedName = filename ? String(filename) : "";
  if (!changedName) return true;
  if (spec.scope === "root") return changedName === "targets.md" || changedName === "targets" || changedName === "logs";
  if (spec.scope === "targets") return changedName.endsWith(".md");
  if (spec.scope === "logs") return changedName === path.basename(defaultAcpEventsPath(activeRepoRoot));
  if (spec.scope === "usage") return changedName === spec.fileName;
  return true;
}

function scheduleDashboardDataChanged(reason) {
  clearTimeout(dashboardChangeTimer);
  dashboardChangeTimer = setTimeout(() => {
    mainWindow?.webContents.send("dashboard:dataChanged", {
      reason,
      repoRoot: activeRepoRoot,
      timestamp: new Date().toISOString(),
    });
  }, 250);
}

function closeDashboardWatchers() {
  clearTimeout(dashboardChangeTimer);
  for (const watcher of dashboardWatchers) {
    watcher.close();
  }
  dashboardWatchers = [];
  dashboardWatcherSignature = "";
}
