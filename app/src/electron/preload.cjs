const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("careerEngine", {
  loadData(options) {
    return ipcRenderer.invoke("dashboard:load", options ?? {});
  },
  onDashboardDataChanged(callback) {
    const listener = (_event, update) => callback(update);
    ipcRenderer.on("dashboard:dataChanged", listener);
    return () => ipcRenderer.removeListener("dashboard:dataChanged", listener);
  },
  selectRepoRoot() {
    return ipcRenderer.invoke("dialog:selectRepoRoot");
  },
  selectUsageFile() {
    return ipcRenderer.invoke("dialog:selectUsageFile");
  },
  claudeAcpStatus() {
    return ipcRenderer.invoke("acp:claudeStatus");
  },
  connectClaudeAcp(options) {
    return ipcRenderer.invoke("acp:connectClaude", options ?? {});
  },
  newClaudeAcpSession(options) {
    return ipcRenderer.invoke("acp:newClaudeSession", options ?? {});
  },
  promptClaudeAcp(options) {
    return ipcRenderer.invoke("acp:promptClaude", options ?? {});
  },
  disconnectClaudeAcp() {
    return ipcRenderer.invoke("acp:disconnectClaude");
  },
  onClaudeAcpUpdate(callback) {
    const listener = (_event, update) => callback(update);
    ipcRenderer.on("acp:claudeUpdate", listener);
    return () => ipcRenderer.removeListener("acp:claudeUpdate", listener);
  },
  onClaudeAcpStderr(callback) {
    const listener = (_event, message) => callback(message);
    ipcRenderer.on("acp:claudeStderr", listener);
    return () => ipcRenderer.removeListener("acp:claudeStderr", listener);
  },
  onClaudeAcpExit(callback) {
    const listener = (_event, status) => callback(status);
    ipcRenderer.on("acp:claudeExit", listener);
    return () => ipcRenderer.removeListener("acp:claudeExit", listener);
  },
  onAcpRecordingWarning(callback) {
    const listener = (_event, warning) => callback(warning);
    ipcRenderer.on("acp:recordingWarning", listener);
    return () => ipcRenderer.removeListener("acp:recordingWarning", listener);
  },
  codexAcpStatus() {
    return ipcRenderer.invoke("acp:codexStatus");
  },
  connectCodexAcp(options) {
    return ipcRenderer.invoke("acp:connectCodex", options ?? {});
  },
  newCodexAcpSession(options) {
    return ipcRenderer.invoke("acp:newCodexSession", options ?? {});
  },
  promptCodexAcp(options) {
    return ipcRenderer.invoke("acp:promptCodex", options ?? {});
  },
  disconnectCodexAcp() {
    return ipcRenderer.invoke("acp:disconnectCodex");
  },
  onCodexAcpUpdate(callback) {
    const listener = (_event, update) => callback(update);
    ipcRenderer.on("acp:codexUpdate", listener);
    return () => ipcRenderer.removeListener("acp:codexUpdate", listener);
  },
  onCodexAcpStderr(callback) {
    const listener = (_event, message) => callback(message);
    ipcRenderer.on("acp:codexStderr", listener);
    return () => ipcRenderer.removeListener("acp:codexStderr", listener);
  },
  onCodexAcpExit(callback) {
    const listener = (_event, status) => callback(status);
    ipcRenderer.on("acp:codexExit", listener);
    return () => ipcRenderer.removeListener("acp:codexExit", listener);
  },
});
