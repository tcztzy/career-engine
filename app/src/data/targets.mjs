const STATUS_BUCKETS = [
  "pursue",
  "explore",
  "pause",
  "blocked",
  "closed",
  "avoid",
  "unknown",
];

const TARGET_ALLOWED_VALUES = {
  schema: ["target.v1"],
  kind: ["company", "team", "role", "cluster"],
  source: [
    "official_job_board",
    "internal_referral",
    "recruiter",
    "inbound",
    "public_research",
    "shortlist",
    "user_provided",
  ],
  stage: ["watchlist", "research", "applied", "screening", "interview", "offer", "closed"],
  outcome: [
    "active",
    "rejected",
    "interview_failed",
    "declined_by_user",
    "withdrawn",
    "blocked",
    "expired",
    "org_closed",
    "no_response",
  ],
  decision: STATUS_BUCKETS.filter((bucket) => bucket !== "unknown"),
  last_event: [
    "target_opened",
    "strategy_updated",
    "applied",
    "user_confirmed_submitted",
    "recruiter_contact",
    "referral_update",
    "resume_rejected",
    "screening_stalled",
    "interview",
    "interview_failed",
    "technical_screen",
    "system_decline",
    "user_declined",
    "role_expired",
    "org_change",
    "closed",
  ],
  fit_level: ["strong", "medium", "weak", "unknown"],
  priority: ["high", "medium", "low", "none"],
  privacy: ["public_safe", "private_stub"],
};

const TARGET_REQUIRED_FIELDS = [
  "schema",
  "id",
  "title",
  "kind",
  "source",
  "stage",
  "outcome",
  "decision",
  "reason_code",
  "status_updated",
  "last_event_date",
  "last_event",
  "last_event_note",
  "fit_level",
  "priority",
  "work_surfaces",
  "risk_flags",
  "next_action",
  "privacy",
];

const TARGET_LIST_FIELDS = ["work_surfaces", "risk_flags"];
const TARGET_DATE_FIELDS = ["status_updated", "last_event_date"];
const TARGET_TAG_FIELDS = ["reason_code", "work_surfaces", "risk_flags", "next_action"];
const TARGET_TAG_PATTERN = /^[a-z][a-z0-9]*(?:_[a-z0-9]+)*$/;
const TARGET_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const GEO_LOCATIONS = {
  global_remote: { name: "Global remote", region: "Remote", lat: 12, lon: 8 },
  apac_remote: { name: "APAC remote", region: "Remote", lat: 15, lon: 110 },
  emea_remote: { name: "EMEA remote", region: "Remote", lat: 45, lon: 20 },
  us_remote: { name: "US remote", region: "Remote", lat: 39, lon: -98 },
  china_remote: { name: "China remote", region: "China", lat: 35, lon: 104 },
  china: { name: "China", region: "China", lat: 35, lon: 104 },
  shanghai_china: { name: "Shanghai", region: "China", lat: 31.23, lon: 121.47 },
  beijing_china: { name: "Beijing", region: "China", lat: 39.9, lon: 116.4 },
  hefei_china: { name: "Hefei", region: "China", lat: 31.82, lon: 117.23 },
  hong_kong: { name: "Hong Kong", region: "Greater China", lat: 22.32, lon: 114.17 },
  singapore: { name: "Singapore", region: "APAC", lat: 1.35, lon: 103.82 },
  kuala_lumpur_malaysia: { name: "Kuala Lumpur", region: "APAC", lat: 3.14, lon: 101.69 },
  germany: { name: "Germany", region: "Europe", lat: 51.17, lon: 10.45 },
  berlin_germany: { name: "Berlin", region: "Europe", lat: 52.52, lon: 13.4 },
  france: { name: "France", region: "Europe", lat: 46.23, lon: 2.21 },
  paris_france: { name: "Paris", region: "Europe", lat: 48.86, lon: 2.35 },
  uk: { name: "United Kingdom", region: "Europe", lat: 54.7, lon: -3.3 },
  ireland: { name: "Ireland", region: "Europe", lat: 53.14, lon: -7.69 },
  united_states: { name: "United States", region: "North America", lat: 39.5, lon: -98.35 },
  san_francisco_us: { name: "San Francisco", region: "North America", lat: 37.77, lon: -122.42 },
  chicago_us: { name: "Chicago", region: "North America", lat: 41.88, lon: -87.63 },
};

const LOCATION_ALIASES = {
  remote: "global_remote",
  worldwide_remote: "global_remote",
  germany_remote: "germany",
  china_mainland: "china",
  prc: "china",
  shanghai: "shanghai_china",
  beijing: "beijing_china",
  hefei: "hefei_china",
  hk: "hong_kong",
  singapore_remote: "singapore",
  paris: "paris_france",
  berlin: "berlin_germany",
  us: "united_states",
  usa: "united_states",
  sf: "san_francisco_us",
};

const LOCATION_PATTERNS = [
  ["shanghai_china", /\bChina,\s*Shanghai\b|\bShanghai\b|上海/i],
  ["beijing_china", /\bBeijing\b|北京/i],
  ["hefei_china", /\bHefei\b|合肥/i],
  ["china_remote", /\bChina,\s*Remote\b|\bChina Remote\b|remote from China|mainland China|中国.*远程/i],
  ["hong_kong", /\bHong Kong\b|\bHK\b|香港/i],
  ["singapore", /\bSingapore\b|新加坡/i],
  ["kuala_lumpur_malaysia", /\bKuala Lumpur\b|\bMalaysia\b|吉隆坡|马来西亚/i],
  ["berlin_germany", /\bBerlin,\s*Germany\b|\bBerlin\b/i],
  ["germany", /\bGermany\b|德国/i],
  ["paris_france", /\bParis,\s*France\b|\bParis\b/i],
  ["france", /\bFrance\b|法国/i],
  ["uk", /\bUnited Kingdom\b|\bUK\b/i],
  ["ireland", /\bIreland\b/i],
  ["san_francisco_us", /\bSan Francisco\b|\bSF\b/i],
  ["chicago_us", /\bChicago\b/i],
  ["us_remote", /\bRemote US\b|\bremote U\.?S\.?\b|\bU\.?S\.?-only remote\b/i],
  ["apac_remote", /\bAPAC remote\b|\bAsia remote\b|\bAsia \/ remote\b/i],
  ["emea_remote", /\bEMEA remote\b|\bRemote EMEA\b/i],
  ["global_remote", /\bremote worldwide\b|\bglobal remote\b|\bfully remote worldwide\b|\bremote everywhere\b/i],
];

export function normalizeTargetStatus(status) {
  const text = String(status ?? "")
    .trim()
    .toLowerCase();

  if (!text) return "unknown";
  if (/\bavoid\b/.test(text)) return "avoid";
  if (/\bblocked\b|eligibility/.test(text)) return "blocked";
  if (/closed|declined|failed|permanently/.test(text)) return "closed";
  if (/\bhold\b|\bpause\b|expired|maintain weak tie/.test(text)) return "pause";
  if (/pursue|apply today|primary target|interview stage|applied|reopened/.test(text)) {
    return "pursue";
  }
  if (/explore|opened/.test(text)) return "explore";
  return "unknown";
}

export function parseTargetsTable(markdown) {
  const lines = String(markdown ?? "").split(/\r?\n/);
  const rows = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed.startsWith("|") || !trimmed.endsWith("|")) continue;
    if (/^\|\s*-+/.test(trimmed)) continue;

    const cells = splitMarkdownTableRow(trimmed);
    if (cells.length < 5) continue;
    if (cells[0].toLowerCase() === "target") continue;

    const [name, type, hypothesis, nextEvidence, status] = cells;
    rows.push({
      name,
      type,
      hypothesis,
      nextEvidence,
      status,
      statusKind: normalizeTargetStatus(status),
    });
  }

  return rows;
}

export function parseTargetFrontmatter(path, content) {
  const frontmatter = extractFrontmatter(content);
  if (!frontmatter || frontmatter.schema !== "target.v1") return null;

  return {
    path,
    schema: frontmatter.schema,
    id: frontmatter.id ?? "",
    title: frontmatter.title ?? "",
    kind: frontmatter.kind ?? "",
    company: frontmatter.company ?? "",
    team: frontmatter.team ?? "",
    role: frontmatter.role ?? "",
    source: frontmatter.source ?? "",
    stage: frontmatter.stage ?? "",
    outcome: frontmatter.outcome ?? "",
    decision: frontmatter.decision ?? "unknown",
    reasonCode: frontmatter.reason_code ?? "",
    statusUpdated: frontmatter.status_updated ?? "",
    lastEventDate: frontmatter.last_event_date ?? "",
    lastEvent: frontmatter.last_event ?? "",
    lastEventNote: frontmatter.last_event_note ?? "",
    fitLevel: frontmatter.fit_level ?? "",
    priority: frontmatter.priority ?? "",
    workSurfaces: frontmatter.work_surfaces ?? [],
    riskFlags: frontmatter.risk_flags ?? [],
    locations: normalizeLocationKeys(frontmatter.locations ?? []),
    locationSource: Array.isArray(frontmatter.locations) && frontmatter.locations.length > 0 ? "frontmatter" : "",
    nextAction: frontmatter.next_action ?? "",
    privacy: frontmatter.privacy ?? "",
  };
}

export function validateTargetFrontmatter(path, content) {
  const frontmatter = extractFrontmatter(content);
  if (!frontmatter || frontmatter.schema !== "target.v1") {
    return {
      path,
      schema: frontmatter?.schema ?? "",
      isTargetMetadata: false,
      issues: [],
      warnings: [],
    };
  }

  const issues = [];
  const warnings = [];

  for (const field of TARGET_REQUIRED_FIELDS) {
    const value = frontmatter[field];
    if (value === undefined || value === "" || (Array.isArray(value) && value.length === 0)) {
      issues.push(createFrontmatterMessage(path, "error", field, "required field is missing"));
    }
  }

  for (const [field, allowedValues] of Object.entries(TARGET_ALLOWED_VALUES)) {
    const value = frontmatter[field];
    if (value === undefined || value === "") continue;
    if (!allowedValues.includes(value)) {
      issues.push(
        createFrontmatterMessage(
          path,
          "error",
          field,
          `must be one of: ${allowedValues.join(", ")}`,
          value,
        ),
      );
    }
  }

  for (const field of TARGET_LIST_FIELDS) {
    const value = frontmatter[field];
    if (value === undefined || value === "") continue;
    if (!Array.isArray(value)) {
      issues.push(createFrontmatterMessage(path, "error", field, "must be an inline YAML list", value));
    }
  }

  if (frontmatter.locations !== undefined && !Array.isArray(frontmatter.locations)) {
    issues.push(
      createFrontmatterMessage(path, "error", "locations", "must be an inline YAML list", frontmatter.locations),
    );
  }

  for (const field of TARGET_DATE_FIELDS) {
    const value = frontmatter[field];
    if (!value) continue;
    if (!TARGET_DATE_PATTERN.test(String(value))) {
      issues.push(createFrontmatterMessage(path, "error", field, "must use YYYY-MM-DD", value));
    }
  }

  for (const field of TARGET_TAG_FIELDS) {
    const value = frontmatter[field];
    const values = Array.isArray(value) ? value : [value];
    for (const tag of values.filter(Boolean)) {
      if (!TARGET_TAG_PATTERN.test(String(tag))) {
        warnings.push(
          createFrontmatterMessage(path, "warning", field, "should use stable snake_case", tag),
        );
      }
    }
  }

  const locationsForValidation = Array.isArray(frontmatter.locations) ? frontmatter.locations : [];
  for (const location of locationsForValidation) {
    if (!TARGET_TAG_PATTERN.test(String(location))) {
      warnings.push(
        createFrontmatterMessage(path, "warning", "locations", "should use stable snake_case", location),
      );
    } else if (!GEO_LOCATIONS[normalizeLocationKey(location)]) {
      warnings.push(
        createFrontmatterMessage(path, "warning", "locations", "is not in the dashboard location dictionary", location),
      );
    }
  }

  if (frontmatter.kind === "role" && !frontmatter.role) {
    issues.push(createFrontmatterMessage(path, "error", "role", "role targets need role"));
  }
  if (frontmatter.kind === "team" && !frontmatter.team) {
    issues.push(createFrontmatterMessage(path, "error", "team", "team targets need team"));
  }
  if (frontmatter.kind === "company" && !frontmatter.company) {
    issues.push(createFrontmatterMessage(path, "error", "company", "company targets need company"));
  }

  return {
    path,
    schema: frontmatter.schema,
    isTargetMetadata: true,
    issues,
    warnings,
  };
}

export function summarizeTargetNote(path, content) {
  const text = String(content ?? "");
  const title = extractTitle(text) || path.split("/").pop()?.replace(/\.md$/, "") || path;
  const confidence = {
    high: countPattern(text, /confidence:\s*high\b/gi),
    medium: countPattern(text, /confidence:\s*medium\b/gi),
    low: countPattern(text, /confidence:\s*low\b/gi),
    unknown: countPattern(text, /confidence:\s*unknown\b/gi),
  };

  return {
    path,
    title,
    evidenceCount: countPattern(text, /(^|\n)\s*[-*]?\s*evidence:/gi),
    conversationCount: countConversationEntries(text),
    nextCheckCount: countPattern(text, /(^|\n)\s*[-*]?\s*next check:/gi),
    confidence,
  };
}

export function createCareerSnapshot({ targetsMarkdown = "", targetNotes = [] } = {}) {
  const metadataRecords = targetNotes
    .map((note) => attachTargetLocations(parseTargetFrontmatter(note.path, note.content), note.content))
    .filter(Boolean);
  const metadataValidations = targetNotes.map((note) => validateTargetFrontmatter(note.path, note.content));
  const targets =
    metadataRecords.length > 0 ? metadataRecords.map(metadataToTargetRow) : parseTargetsTable(targetsMarkdown);
  const noteSummaries = targetNotes.map((note) => summarizeTargetNote(note.path, note.content));
  const statusCounts = Object.fromEntries(STATUS_BUCKETS.map((bucket) => [bucket, 0]));

  for (const target of targets) {
    statusCounts[target.statusKind] += 1;
  }

  const noteMetrics = noteSummaries.reduce(
    (accumulator, note) => {
      accumulator.evidenceCount += note.evidenceCount;
      accumulator.conversationCount += note.conversationCount;
      accumulator.nextCheckCount += note.nextCheckCount;
      for (const key of Object.keys(accumulator.confidence)) {
        accumulator.confidence[key] += note.confidence[key] ?? 0;
      }
      return accumulator;
    },
    {
      evidenceCount: 0,
      conversationCount: 0,
      nextCheckCount: 0,
      confidence: { high: 0, medium: 0, low: 0, unknown: 0 },
    },
  );

  return {
    totalTargets: targets.length,
    targets,
    metadataRecords,
    metadataQuality: summarizeMetadataQuality(metadataValidations, targetNotes.length),
    statusCounts,
    stageCounts: countBy(targets, "stage"),
    outcomeCounts: countBy(targets, "outcome"),
    reasonCounts: countBy(targets, "reasonCode"),
    sourceCounts: countBy(targets, "source"),
    fitLevelCounts: countBy(targets, "fitLevel"),
    priorityCounts: countBy(targets, "priority"),
    workSurfaceCounts: countListValues(targets, "workSurfaces"),
    riskFlagCounts: countListValues(targets, "riskFlags"),
    locationSummary: summarizeTargetLocations(targets),
    activeTargets: targets.filter((target) =>
      ["pursue", "explore", "pause"].includes(target.statusKind),
    ),
    noteSummaries,
    noteMetrics,
  };
}

function attachTargetLocations(metadata, content) {
  if (!metadata) return null;
  if (metadata.locations.length > 0) return metadata;

  const inferredLocations = inferTargetLocations(content);
  return {
    ...metadata,
    locations: inferredLocations,
    locationSource: inferredLocations.length > 0 ? "inferred" : "",
  };
}

function inferTargetLocations(content) {
  const text = String(content ?? "");
  const keys = new Set();
  for (const [key, pattern] of LOCATION_PATTERNS) {
    if (pattern.test(text)) keys.add(key);
  }
  return [...keys];
}

function summarizeTargetLocations(targets) {
  const points = new Map();
  const unmappedTargets = [];

  for (const target of targets) {
    if (!target.locations?.length) {
      unmappedTargets.push({ id: target.id, name: target.name });
      continue;
    }

    const uniqueLocations = [...new Set(target.locations.map(normalizeLocationKey).filter(Boolean))];
    for (const key of uniqueLocations) {
      const location = GEO_LOCATIONS[key];
      if (!location) continue;
      if (!points.has(key)) {
        points.set(key, {
          key,
          ...location,
          value: 0,
          active: 0,
          blockedOrClosed: 0,
          inferred: 0,
          targets: [],
        });
      }
      const point = points.get(key);
      point.value += 1;
      if (["pursue", "explore", "pause"].includes(target.statusKind)) point.active += 1;
      if (["blocked", "closed", "avoid"].includes(target.statusKind)) point.blockedOrClosed += 1;
      if (target.locationSource === "inferred") point.inferred += 1;
      point.targets.push({
        id: target.id,
        name: target.name,
        decision: target.statusKind,
        stage: target.stage,
        outcome: target.outcome,
        source: target.locationSource || "frontmatter",
      });
    }
  }

  const locationPoints = [...points.values()].sort((a, b) => b.value - a.value || a.name.localeCompare(b.name));
  return {
    locationPoints,
    regionCounts: countLocationRegions(locationPoints),
    mappedTargetCount: new Set(locationPoints.flatMap((point) => point.targets.map((target) => target.id))).size,
    unmappedTargetCount: unmappedTargets.length,
    unmappedTargets,
  };
}

function countLocationRegions(points) {
  const counts = {};
  for (const point of points) {
    counts[point.region] = (counts[point.region] ?? 0) + point.value;
  }
  return counts;
}

function summarizeMetadataQuality(validations, targetNoteCount) {
  const targetValidations = validations.filter((validation) => validation.isTargetMetadata);
  const issues = targetValidations.flatMap((validation) => validation.issues);
  const warnings = targetValidations.flatMap((validation) => validation.warnings);
  const filesWithIssues = new Set([...issues, ...warnings].map((message) => message.path));
  const validTargetMetadataCount = targetValidations.filter(
    (validation) => validation.issues.length === 0 && validation.warnings.length === 0,
  ).length;

  return {
    targetNoteCount,
    targetMetadataCount: targetValidations.length,
    validTargetMetadataCount,
    coveragePercent: targetNoteCount ? roundTo((targetValidations.length / targetNoteCount) * 100, 1) : 0,
    cleanPercent: targetValidations.length
      ? roundTo((validTargetMetadataCount / targetValidations.length) * 100, 1)
      : 0,
    issueCounts: {
      error: issues.length,
      warning: warnings.length,
      files: filesWithIssues.size,
    },
    issues: [...issues, ...warnings].sort((a, b) => {
      if (a.severity !== b.severity) return a.severity === "error" ? -1 : 1;
      return a.path.localeCompare(b.path) || a.field.localeCompare(b.field);
    }),
  };
}

function countBy(items, key) {
  const counts = {};
  for (const item of items) {
    const value = item[key];
    if (!value) continue;
    counts[value] = (counts[value] ?? 0) + 1;
  }
  return counts;
}

function countListValues(items, key) {
  const counts = {};
  for (const item of items) {
    for (const value of item[key] ?? []) {
      if (!value) continue;
      counts[value] = (counts[value] ?? 0) + 1;
    }
  }
  return counts;
}

function createFrontmatterMessage(path, severity, field, message, value = "") {
  return {
    path,
    file: path.split("/").pop() ?? path,
    severity,
    field,
    message,
    value: Array.isArray(value) ? value.join(", ") : String(value ?? ""),
  };
}

function normalizeLocationKeys(value) {
  const values = Array.isArray(value) ? value : [value];
  return values.map(normalizeLocationKey).filter(Boolean);
}

function normalizeLocationKey(value) {
  const key = String(value ?? "").trim();
  if (!key) return "";
  return LOCATION_ALIASES[key] ?? key;
}

function metadataToTargetRow(metadata) {
  return {
    ...metadata,
    name: metadata.title || metadata.company || metadata.id,
    type: describeMetadataType(metadata),
    hypothesis: metadata.lastEventNote,
    nextEvidence: metadata.nextAction || "No next action recorded",
    status: uniqueNonEmpty([metadata.stage, metadata.outcome, metadata.reasonCode]).join(" / "),
    statusKind: normalizeDecision(metadata.decision),
  };
}

function uniqueNonEmpty(values) {
  return [...new Set(values.filter(Boolean))];
}

function describeMetadataType(metadata) {
  if (metadata.kind === "role" && metadata.role) return `${metadata.kind} / ${metadata.role}`;
  if (metadata.kind === "team" && metadata.team) return `${metadata.kind} / ${metadata.team}`;
  return metadata.kind || "target";
}

function normalizeDecision(decision) {
  const value = String(decision ?? "").trim();
  return STATUS_BUCKETS.includes(value) ? value : normalizeTargetStatus(value);
}

function extractFrontmatter(content) {
  const match = String(content ?? "").match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) return null;

  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const separatorIndex = line.indexOf(":");
    if (separatorIndex === -1) continue;
    const key = line.slice(0, separatorIndex).trim();
    const rawValue = line.slice(separatorIndex + 1).trim();
    data[key] = parseYamlScalar(rawValue);
  }

  return data;
}

function parseYamlScalar(value) {
  if (value.startsWith("[") && value.endsWith("]")) {
    const inner = value.slice(1, -1).trim();
    if (!inner) return [];
    return inner.split(",").map((item) => stripYamlQuotes(item.trim()));
  }
  if (value === "null") return "";
  return stripYamlQuotes(value);
}

function stripYamlQuotes(value) {
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }
  return value;
}

function splitMarkdownTableRow(row) {
  return row
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split(/(?<!\\)\|/)
    .map((cell) => cell.replace(/\\\|/g, "|").trim());
}

function extractTitle(markdown) {
  const match = String(markdown).match(/^#\s+(.+)$/m);
  return match?.[1]?.trim() ?? "";
}

function countPattern(text, pattern) {
  return [...String(text).matchAll(pattern)].length;
}

function countConversationEntries(text) {
  const conversationSection = String(text).match(/## conversations([\s\S]*?)(\n## |$)/i)?.[1] ?? "";
  const explicitPeople = countPattern(conversationSection, /(^|\n)\s*[-*]?\s*who:/gi);
  if (explicitPeople > 0) return explicitPeople;
  return countPattern(conversationSection, /(^|\n)\s*[-*]\s+/g);
}

function roundTo(value, digits) {
  const multiplier = 10 ** digits;
  return Math.round((value + Number.EPSILON) * multiplier) / multiplier;
}
