import type { Metadata } from "next";
import { report, severities, type Severity, type Verdict } from "@/lib/report";

export const metadata: Metadata = {
  title: report.title,
  description: report.note,
};

const severityClass: Record<Severity, string> = {
  Critical: "bg-[#7f1d1d] text-white",
  High: "bg-[#9a3412] text-white",
  Medium: "bg-[#713f12] text-white",
  Low: "bg-[#334155] text-white",
};

const verdictClass: Record<Verdict, string> = {
  PASS: "bg-[#dcfce7] text-[#14532d]",
  "PASS WITH CONDITIONS": "bg-[#ffedd5] text-[#7c2d12]",
  HOLD: "bg-[#fee2e2] text-[#7f1d1d]",
};

function Chip({
  label,
  className,
}: {
  label: string;
  className: string;
}) {
  return (
    <span
      className={`inline-block rounded px-2 py-0.5 text-sm font-semibold leading-5 ${className}`}
    >
      {label}
    </span>
  );
}

export default function SampleReportPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <header className="border-b border-[#d6d3d1] pb-6">
        <h1 className="text-2xl font-semibold leading-snug tracking-tight text-[#1c1917] sm:text-3xl">
          {report.title}
        </h1>
        <p className="mt-3 text-base leading-6 text-[#1c1917]">
          {report.preparedBy}
        </p>
        <p className="mt-2 text-base leading-6 text-[#44403c]">{report.note}</p>
      </header>

      <section
        aria-label="Summary"
        className="mt-6 rounded-lg border border-[#d6d3d1] bg-white p-4 sm:p-6"
      >
        <dl className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm font-medium leading-5 text-[#44403c]">
              Target
            </dt>
            <dd className="mt-1 text-base leading-6 text-[#1c1917]">
              {report.target}
            </dd>
          </div>
          <div>
            <dt className="text-sm font-medium leading-5 text-[#44403c]">
              Review date
            </dt>
            <dd className="mt-1 text-base leading-6 text-[#1c1917]">
              {report.reviewDate}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-sm font-medium leading-5 text-[#44403c]">
              Scope
            </dt>
            <dd className="mt-1 text-base leading-6 text-[#1c1917]">
              {report.scope}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-sm font-medium leading-5 text-[#44403c]">
              Verdict
            </dt>
            <dd className="mt-2">
              <span
                className={`inline-block rounded px-2.5 py-1 text-sm font-semibold leading-5 ${verdictClass[report.verdict]}`}
              >
                {report.verdict}
              </span>
            </dd>
          </div>
        </dl>
      </section>

      <section aria-label="Findings" className="mt-6">
        <ul className="flex flex-col gap-3">
          {report.findings.map((finding) => (
            <li key={finding.id}>
              <details className="rounded-lg border border-[#d6d3d1] bg-white">
                <summary className="cursor-pointer px-4 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e3a8a]">
                  <Chip
                    label={finding.severity}
                    className={`align-middle ${severityClass[finding.severity]}`}
                  />{" "}
                  <span className="align-middle text-base font-medium leading-6 text-[#1c1917]">
                    {finding.title}
                  </span>
                </summary>
                <div className="border-t border-[#d6d3d1] px-4 py-3">
                  <p className="text-base leading-6 text-[#1c1917]">
                    {finding.impact}
                  </p>
                  <p className="mt-3 text-sm font-semibold leading-5 text-[#1c1917]">
                    Proof
                  </p>
                  <pre className="mt-2 max-w-full whitespace-pre-wrap break-words rounded-md bg-[#f6f4f1] p-3 text-sm leading-6 text-[#1c1917]">
                    <code>{finding.proof}</code>
                  </pre>
                  <p className="mt-3 text-base leading-6 text-[#1c1917]">
                    <span className="font-semibold">Fix. </span>
                    {finding.fix}
                  </p>
                </div>
              </details>
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Severity legend" className="mt-6">
        <ul className="flex flex-col gap-2">
          {severities.map((item) => (
            <li key={item.level} className="flex flex-wrap items-center gap-2">
              <Chip label={item.level} className={severityClass[item.level]} />
              <span className="text-base leading-6 text-[#1c1917]">
                {item.meaning}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-base leading-6 text-[#1c1917]">
          {report.disclaimer}
        </p>
      </section>

      <footer className="mt-10 border-t border-[#d6d3d1] pt-6">
        <p className="text-base leading-6 text-[#1c1917]">{report.footerName}</p>
        <p className="mt-1 text-base leading-6">
          <a
            href={report.footerHref}
            className="text-[#1e3a8a] underline"
          >
            {report.footerLink}
          </a>
        </p>
        <p className="mt-3 text-base leading-6 text-[#1c1917]">
          {report.footerLine}
        </p>
      </footer>
    </article>
  );
}
