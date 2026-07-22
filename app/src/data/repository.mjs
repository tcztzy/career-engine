import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

import { defaultAcpEventsPath } from "./acpEventLog.mjs";
import { parseUsageJsonl, summarizeUsage } from "./llmUsage.mjs";
import { createCareerSnapshot } from "./targets.mjs";

export async function readDashboardData({ repoRoot, usagePath } = {}) {
  const root = path.resolve(repoRoot ?? process.cwd());
  const warnings = [];
  const targetsPath = path.join(root, "targets.md");
  const acpEventsPath = defaultAcpEventsPath(root);
  const resolvedUsagePath = usagePath ? path.resolve(usagePath) : "";
  const targetsMarkdown = await readTextIfExists(targetsPath, warnings, "targets.md not found");
  const targetNotes = await readTargetNotes(path.join(root, "targets"), warnings);
  const usageSources = [];
  const acpEventsText = await readTextIfExists(acpEventsPath, warnings, "ACP event log not found", {
    warnMissing: false,
  });
  if (acpEventsText) usageSources.push({ path: acpEventsPath, content: acpEventsText });
  if (resolvedUsagePath && resolvedUsagePath !== acpEventsPath) {
    const importedUsageText = await readTextIfExists(
      resolvedUsagePath,
      warnings,
      "LLM trace file not found",
    );
    if (importedUsageText) usageSources.push({ path: resolvedUsagePath, content: importedUsageText });
  }
  const usageText = usageSources.map((source) => source.content).join("\n");
  const usage = parseUsageJsonl(usageText);

  return {
    repoRoot: root,
    generatedAt: new Date().toISOString(),
    career: createCareerSnapshot({ targetsMarkdown, targetNotes }),
    usage: {
      summary: summarizeUsage(usage.records, usage.acpUsageUpdates),
      records: usage.records,
      acpUsageUpdates: usage.acpUsageUpdates,
      skipped: usage.skipped,
      sourcePath: resolvedUsagePath || acpEventsPath,
      sourcePaths: usageSources.map((source) => source.path),
    },
    sources: {
      targetsMarkdown: targetsPath,
      targetNotes: targetNotes.map((note) => note.path),
      acpEventsJsonl: acpEventsPath,
      llmTraceJsonl: resolvedUsagePath,
    },
    warnings,
  };
}

async function readTargetNotes(targetsDir, warnings) {
  const entries = await listMarkdownFilesIfExists(targetsDir, warnings);
  const notes = [];

  for (const entry of entries) {
    const filePath = path.join(targetsDir, entry);
    notes.push({
      path: filePath,
      content: await readTextIfExists(filePath, warnings, `Could not read ${entry}`),
    });
  }

  return notes;
}

async function listMarkdownFilesIfExists(directory, warnings) {
  try {
    const directoryStat = await stat(directory);
    if (!directoryStat.isDirectory()) return [];
    const entries = await readdir(directory, { withFileTypes: true });
    return entries
      .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b));
  } catch (error) {
    if (error?.code !== "ENOENT") warnings.push(`Could not inspect targets directory: ${error.message}`);
    return [];
  }
}

async function readTextIfExists(filePath, warnings, missingMessage, { warnMissing = true } = {}) {
  try {
    return await readFile(filePath, "utf8");
  } catch (error) {
    if (error?.code === "ENOENT") {
      if (warnMissing) warnings.push(missingMessage);
      return "";
    }
    warnings.push(`${missingMessage}: ${error.message}`);
    return "";
  }
}
