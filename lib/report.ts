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
      title: "Tenant-scoped table with a USING (true) SELECT policy",
      impact:
        "Any signed-in user reads every tenant's rows. Invisible while the database holds one tenant; a data leak the day a second one exists.",
      proof: `
select tablename, policyname, cmd, qual
from pg_policies
where schemaname = 'public'
  and cmd = 'SELECT'
  and (qual is null or qual = 'true');
`.trim(),
      fix: "Scope the policy to tenant membership and re-test with two accounts: using (tenant_id = (select tenant_id from public.memberships where user_id = auth.uid()))",
    },
    {
      id: "current-tenant-search-path",
      severity: "High",
      title: "SECURITY DEFINER function without a fixed search_path",
      impact:
        "The function can resolve objects from a schema the caller controls — a privilege-escalation path, not just a style issue.",
      proof: `
select n.nspname, p.proname, p.prosecdef,
       coalesce(array_to_string(p.proconfig, ','), '(none)') as config
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where p.prosecdef = true
  and n.nspname not in ('pg_catalog', 'information_schema');
`.trim(),
      fix: "Pin it and qualify every reference: alter function public.get_tenant_stats(uuid) set search_path = '';",
    },
    {
      id: "new-table-no-rls",
      severity: "Medium",
      title: "Migration drift: a table added after the policy pass has RLS disabled",
      impact:
        "New tables are open by default, so both anon and authenticated read them directly. Nothing in the app surfaces this.",
      proof: `
select c.relname
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relkind = 'r' and c.relrowsecurity = false;
`.trim(),
      fix: "Enable RLS on it and add the tenant policy in the same migration that creates the table, not afterwards.",
    },
    {
      id: "key-in-bundle",
      severity: "Low",
      title: "Service-role style key reachable from the client bundle",
      impact:
        "The key travels to the browser. service_role bypasses RLS entirely, so the policies above stop mattering.",
      proof: `
select current_setting('role'), current_user;  -- run once as anon, once as authenticated

(and in the build output: any eyJ… JWT string inside .next/static/chunks/*.js)
`.trim(),
      fix: "Move the call into a route handler, drop the NEXT_PUBLIC_ prefix, then rotate the key in the Supabase dashboard.",
    },
  ] satisfies Finding[],
};
