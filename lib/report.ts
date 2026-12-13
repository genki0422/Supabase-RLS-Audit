export type Severity = "Critical" | "High" | "Medium" | "Low";

export type Verdict = "PASS" | "PASS WITH CONDITIONS" | "HOLD";

export type Finding = {
  id: string;
  severity: Severity;
  title: string;
  impact: string;
  proof: string;
  fix: string;
};

export const severities: { level: Severity; meaning: string }[] = [
  {
    level: "Critical",
    meaning: "Tenant rows are readable across accounts.",
  },
  {
    level: "High",
    meaning: "A privileged path can be abused.",
  },
  {
    level: "Medium",
    meaning: "Isolation is missing on a newer object.",
  },
  {
    level: "Low",
    meaning: "A leftover privilege does not currently return rows.",
  },
];

type Report = {
  title: string;
  preparedBy: string;
  note: string;
  target: string;
  reviewDate: string;
  scope: string;
  verdict: Verdict;
  disclaimer: string;
  footerName: string;
  footerHref: string;
  footerLink: string;
  footerLine: string;
  findings: Finding[];
};

export const report: Report = {
  title: "Supabase RLS Audit — Sample Report",
  preparedBy: "Prepared by Cenk AI Studios",
  note: "Anonymised sample. Client name and identifiers removed.",
  target: "B2B SaaS, Supabase + Next.js",
  reviewDate: "2 December 2026",
  scope: "Tenant policies, grants, and SECURITY DEFINER functions.",
  verdict: "PASS WITH CONDITIONS" satisfies Verdict,
  disclaimer:
    "Findings are reproduced with read-only queries. No data was modified.",
  footerName: "Cenk Kurtoglu",
  footerHref: "https://cenkkurtoglu.com",
  footerLink: "cenkkurtoglu.com",
  footerLine: "Full audit: fixed scope, fixed price, written report.",
  findings: [
    {
      id: "projects-using-true",
      severity: "Critical",
      title: "",
      impact:
        " ",
      proof: ` 
`.trim(),
      fix: " ",
    },
    {
      id: "current-tenant-search-path",
      severity: "High",
      title: "",
      impact:
        " ",
      proof: ` 
`.trim(),
      fix: " ",
    },
    {
      id: "service-role-in-client",
      severity: "High",
      title: "",
      impact:
        " ",
      proof: ` 
`.trim(),
      fix: " ",
    },
    {
      id: "export-jobs-rls-off",
      severity: "Medium",
      title: "",
      impact:
        " ",
      proof: ` 
`.trim(),
      fix: " ",
    },
  ] satisfies Finding[],
};
