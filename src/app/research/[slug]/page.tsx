import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Download,
  ExternalLink,
  FileText,
} from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import PaperCharts, { type PaperChartSpec } from "@/components/PaperCharts";
import papers from "@/data/research-papers.json";
import PaperActions from "./paper-actions";

interface PaperStat {
  label: string;
  value: string;
  note: string;
}

interface PaperTable {
  id: string;
  title: string;
  caption: string;
  headers: string[];
  rows: string[][];
  source: string;
}

interface PaperSubsection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

interface PaperSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  subsections?: PaperSubsection[];
}

interface PaperRecord {
  number: string;
  slug: string;
  track: string;
  trackLabel: string;
  title: string;
  subtitle: string;
  category: string;
  date: string;
  pageCount: number;
  wordCount: number;
  docxFile: string;
  pdfFile: string;
  summary: string;
  question: string;
  method: string;
  finding: string;
  keyStats: PaperStat[];
  source: string;
  sourceUrl: string;
  charts: PaperChartSpec[];
  tables: PaperTable[];
  sections: PaperSection[];
}

const allPapers = papers as unknown as PaperRecord[];

function getPaper(slug: string): PaperRecord | undefined {
  return allPapers.find((p) => p.slug === slug);
}

function toId(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function FormattedText({ text }: { text: string }) {
  const tokenPattern = /(https?:\/\/[^\s]+|\*[^*]+\*)/g;
  const parts = text.split(tokenPattern);
  return (
    <>
      {parts.map((part, idx) => {
        if (/^https?:\/\//.test(part)) {
          return (
            <a
              href={part}
              key={`${part}-${idx}`}
              target="_blank"
              rel="noreferrer"
            >
              {part}
            </a>
          );
        }
        if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
          return <em key={`${part}-${idx}`}>{part.slice(1, -1)}</em>;
        }
        return part;
      })}
    </>
  );
}

function DataTableBlock({ table }: { table: PaperTable }) {
  return (
    <div className="paper-table-card">
      <div className="paper-table-head">
        <span>DATA TABLE</span>
        <h4>{table.title}</h4>
        <p>{table.caption}</p>
      </div>
      <div className="paper-table-scroll">
        <table className="paper-data-table">
          <thead>
            <tr>
              {table.headers.map((header) => (
                <th key={header}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rIdx) => (
              <tr key={rIdx}>
                {row.map((cell, cIdx) => (
                  <td key={cIdx}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="paper-table-source">Source: {table.source}</div>
    </div>
  );
}

export function generateStaticParams() {
  return allPapers.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const paper = getPaper(slug);
  if (!paper) return {};
  return {
    title: `${paper.title} | Adeel Akram`,
    description: paper.subtitle,
  };
}

export default async function ResearchPaperPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const paper = getPaper(slug);
  if (!paper) notFound();

  const paperIndex = allPapers.findIndex((p) => p.slug === slug);
  const prevPaper = paperIndex > 0 ? allPapers[paperIndex - 1] : null;
  const nextPaper =
    paperIndex < allPapers.length - 1 ? allPapers[paperIndex + 1] : null;

  const nonRefSections = paper.sections.filter(
    (s) => s.heading !== "References" && s.heading !== "Abstract"
  );

  const tableByHeading = new Map<string, PaperTable>();
  if (nonRefSections.length >= 2 && paper.tables.length > 0) {
    tableByHeading.set(nonRefSections[1].heading, paper.tables[0]);
    if (paper.tables.length > 1) {
      tableByHeading.set(
        nonRefSections[Math.min(nonRefSections.length - 1, 3)].heading,
        paper.tables[1]
      );
    }
    if (paper.tables.length > 2) {
      tableByHeading.set(
        nonRefSections[nonRefSections.length - 1].heading,
        paper.tables[2]
      );
    }
  }

  return (
    <main className="paper-page">
      <header className="paper-topbar">
        <Link href="/#projects" className="paper-brand-link">
          <BrandLogo compact subtitle="Research Archive" />
        </Link>
        <div className="paper-topbar-meta">
          <span>
            Paper {paper.number} · {paper.trackLabel}
          </span>
          <span>{paper.pageCount} Pages</span>
        </div>
      </header>

      <div className="paper-shell">
        <PaperActions pdfFile={paper.pdfFile} docxFile={paper.docxFile} />

        <section className="paper-cover">
          <div className="paper-cover-badges">
            <span className="paper-track-pill">{paper.trackLabel}</span>
            <span className="paper-meta-pill">
              <FileText size={13} /> {paper.pageCount} Pages ·{" "}
              {paper.wordCount.toLocaleString()} Words
            </span>
          </div>
          <p className="paper-eyebrow">{paper.category}</p>
          <h1>{paper.title}</h1>
          <p className="paper-subtitle">{paper.subtitle}</p>
          <div className="paper-cover-grid">
            <div>
              <span>Author</span>
              <strong>Adeel Akram</strong>
            </div>
            <div>
              <span>Academic &amp; Professional Profile</span>
              <strong>BS International Relations (GIFT) · Manager, Hanzcrew</strong>
            </div>
            <div>
              <span>Primary Sources</span>
              <strong>
                <a href={paper.sourceUrl} target="_blank" rel="noreferrer">
                  {paper.source} <ExternalLink size={12} />
                </a>
              </strong>
            </div>
          </div>
        </section>

        <section className="paper-key-stats" aria-label="Key indicators">
          {paper.keyStats.map((stat) => (
            <div className="paper-stat-box" key={stat.label}>
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
              <small>{stat.note}</small>
            </div>
          ))}
        </section>

        <section className="paper-overview">
          <div className="paper-visuals-panel">
            <div className="paper-brief-grid">
              <div>
                <span>Research Question</span>
                <p>{paper.question}</p>
              </div>
              <div>
                <span>Methodology</span>
                <p>{paper.method}</p>
              </div>
              <div>
                <span>Core Conclusion</span>
                <p>{paper.finding}</p>
              </div>
            </div>
            <PaperCharts charts={paper.charts} />
          </div>
        </section>

        <div className="paper-reading-layout">
          <aside className="paper-toc" aria-label="Research paper contents">
            <p>
              <BookOpen size={13} /> CONTENTS
            </p>
            {paper.sections.map((section) => (
              <a key={section.heading} href={`#${toId(section.heading)}`}>
                {section.heading}
              </a>
            ))}
          </aside>

          <article className="research-paper" id="full-paper">
            {paper.sections.map((section) => {
              const tableForSection = tableByHeading.get(section.heading);

              return (
                <section
                  key={section.heading}
                  className={
                    section.heading === "References"
                      ? "paper-section references-section"
                      : "paper-section"
                  }
                >
                  <h2 className="paper-heading" id={toId(section.heading)}>
                    {section.heading}
                  </h2>
                  {section.paragraphs?.map((para, pIdx) => (
                    <p className="paper-paragraph" key={pIdx}>
                      <FormattedText text={para} />
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="paper-bullet-list">
                      {section.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>
                          <FormattedText text={bullet} />
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.subsections?.map((sub) => (
                    <div key={sub.heading} className="paper-subsection">
                      <h3 className="paper-subheading" id={toId(sub.heading)}>
                        {sub.heading}
                      </h3>
                      {sub.paragraphs?.map((para, pIdx) => (
                        <p className="paper-paragraph" key={pIdx}>
                          <FormattedText text={para} />
                        </p>
                      ))}
                      {sub.bullets && (
                        <ul className="paper-bullet-list">
                          {sub.bullets.map((bullet, bIdx) => (
                            <li key={bIdx}>
                              <FormattedText text={bullet} />
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                  {tableForSection && <DataTableBlock table={tableForSection} />}
                </section>
              );
            })}
          </article>
        </div>

        <section className="paper-download-banner">
          <div>
            <span>COMPLETE {paper.pageCount}-PAGE RESEARCH MONOGRAPH</span>
            <h3>Download this study for offline reading or academic review</h3>
          </div>
          <div className="paper-banner-links">
            <a
              className="paper-download-pdf"
              href={`/research-papers/pdf/${encodeURIComponent(paper.pdfFile)}`}
              download
            >
              <Download size={16} /> Download PDF ({paper.pageCount} pp.)
            </a>
            <a
              className="paper-download-docx"
              href={`/research-papers/${encodeURIComponent(paper.docxFile)}`}
              download
            >
              <FileText size={16} /> Download Word (.docx)
            </a>
          </div>
        </section>

        <nav className="paper-pager" aria-label="Adjacent research papers">
          {prevPaper ? (
            <Link href={`/research/${prevPaper.slug}`} className="pager-card">
              <span>
                <ArrowLeft size={14} /> Previous Paper ({prevPaper.number})
              </span>
              <strong>{prevPaper.title}</strong>
            </Link>
          ) : (
            <Link href="/#projects" className="pager-card">
              <span>
                <ArrowLeft size={14} /> Portfolio Index
              </span>
              <strong>View all 7 research papers</strong>
            </Link>
          )}

          {nextPaper ? (
            <Link
              href={`/research/${nextPaper.slug}`}
              className="pager-card next"
            >
              <span>
                Next Paper ({nextPaper.number}) <ArrowRight size={14} />
              </span>
              <strong>{nextPaper.title}</strong>
            </Link>
          ) : (
            <Link href="/#projects" className="pager-card next">
              <span>
                Back to Top <ArrowUpRight size={14} />
              </span>
              <strong>Return to Adeel Akram Portfolio</strong>
            </Link>
          )}
        </nav>
      </div>
    </main>
  );
}
