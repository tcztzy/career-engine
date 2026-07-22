const TARGET_LABELS = {
  decision: {
    pursue: "Pursue",
    explore: "Explore",
    pause: "Paused",
    blocked: "Blocked",
    closed: "Closed",
    avoid: "Avoid",
    unknown: "Unknown",
  },
  outcome: {
    active: "Active",
    rejected: "Rejected",
    interview_failed: "Interview failed",
    declined_by_user: "Declined by user",
    withdrawn: "Withdrawn",
    blocked: "Blocked",
    expired: "Expired",
    org_closed: "Organization closed",
    no_response: "No response",
    unknown: "Unknown",
  },
  stage: {
    watchlist: "Watchlist",
    research: "Research",
    applied: "Applied",
    screening: "Screening",
    interview: "Interview",
    offer: "Offer",
    closed: "Closed",
    unknown: "Unknown",
  },
  reason: {
    fit_strong: "Strong fit",
    needs_evidence: "Needs evidence",
    needs_response: "Needs response",
    needs_manager_signal: "Needs manager signal",
    route_cluster: "Route cluster",
    screening_stalled: "Screening stalled",
    interview_failed: "Interview failed",
    technical_screen_failed: "Technical screen failed",
    application_rejected: "Application rejected",
    declined_by_user: "Declined by user",
    location_mismatch: "Location mismatch",
    residence_eligibility: "Residence eligibility",
    role_expired: "Role expired",
    org_closed: "Organization closed",
  },
  source: {
    official_job_board: "Official job board",
    internal_referral: "Internal referral",
    recruiter: "Recruiter",
    inbound: "Inbound",
    public_research: "Public research",
    shortlist: "Shortlist",
    user_provided: "User provided",
  },
  fit: {
    strong: "Strong",
    medium: "Medium",
    weak: "Weak",
    unknown: "Unknown",
  },
  priority: {
    high: "High",
    medium: "Medium",
    low: "Low",
    none: "None",
  },
};

export function labelTargetValue(group, value) {
  const rawValue = String(value ?? "").trim();
  if (!rawValue) return "Unknown";
  return TARGET_LABELS[group]?.[rawValue] ?? titleCase(rawValue);
}

export function labeledCountEntries(record, group) {
  return Object.entries(record ?? {})
    .map(([key, value]) => ({
      key,
      name: labelTargetValue(group, key),
      value,
    }))
    .sort((a, b) => b.value - a.value || a.name.localeCompare(b.name));
}

function titleCase(value) {
  return value
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}
