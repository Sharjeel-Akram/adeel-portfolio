"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  Download,
  FileText,
  Globe2,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  TrendingUp,
  X,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import BrandLogo from "@/components/BrandLogo";
import papersData from "@/data/research-papers.json";

interface PaperStat {
  label: string;
  value: string;
  note: string;
}

interface PaperPreview {
  number: string;
  slug: string;
  track: string;
  trackLabel: string;
  title: string;
  subtitle: string;
  category: string;
  pageCount: number;
  wordCount: number;
  docxFile: string;
  pdfFile: string;
  summary: string;
  question: string;
  finding: string;
  keyStats: PaperStat[];
  source: string;
  charts: { imagePath: string; title: string }[];
  tables: { id: string }[];
}

const papers = papersData as unknown as PaperPreview[];

const navItems: [string, string][] = [
  ["Overview", "about"],
  ["Research & Projects", "projects"],
  ["Analytics", "analytics"],
  ["Experience", "experience"],
  ["Education", "education"],
  ["Capabilities", "skills"],
];

const salesData = [
  { day: "Day 1", orders: 140, salesGbp: 310 },
  { day: "Day 15", orders: 1280, salesGbp: 940 },
  { day: "Day 30", orders: 2840, salesGbp: 1890 },
  { day: "Day 45", orders: 4620, salesGbp: 2980 },
  { day: "Day 60", orders: 6490, salesGbp: 4190 },
  { day: "Day 75", orders: 8350, salesGbp: 5460 },
  { day: "Day 90", orders: 10240, salesGbp: 6673 },
];

const marketData = [
  { market: "UK", readiness: 86 },
  { market: "USA", readiness: 78 },
  { market: "EU", readiness: 68 },
  { market: "GCC", readiness: 62 },
];

type TrackFilter = "all" | "business" | "education";

function SectionHeading({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {copy && <p className="section-copy">{copy}</p>}
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTrack, setActiveTrack] = useState<TrackFilter>("all");

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const filteredPapers =
    activeTrack === "all"
      ? papers
      : papers.filter((p) => p.track === activeTrack);

  const businessCount = papers.filter((p) => p.track === "business").length;
  const educationCount = papers.filter((p) => p.track === "education").length;

  return (
    <main>
      <nav className="navbar" aria-label="Main navigation">
        <button
          type="button"
          className="brand"
          onClick={() => scrollTo("home")}
          aria-label="Go to top"
        >
          <BrandLogo subtitle="IR · International Business" />
        </button>

        <div className="nav-links">
          {navItems.map(([label, id]) => (
            <button type="button" key={id} onClick={() => scrollTo(id)}>
              {label}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="nav-contact"
          onClick={() => scrollTo("contact")}
        >
          Contact <ArrowUpRight size={15} />
        </button>

        <button
          type="button"
          className="menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {menuOpen && (
          <div className="mobile-menu">
            {navItems.map(([label, id]) => (
              <button type="button" key={id} onClick={() => scrollTo(id)}>
                {label}
              </button>
            ))}
            <button type="button" onClick={() => scrollTo("contact")}>
              Contact
            </button>
          </div>
        )}
      </nav>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="hero-badge">
            BS International Relations (GIFT University) · Manager, Hanzcrew
          </div>
          <h1>
            Academic rigour. <span>Measured commercial execution.</span>
          </h1>
          <p className="hero-description">
            I&apos;m Adeel Akram, an International Relations graduate applying
            trade policy, globalisation and political-economy frameworks to
            cross-border e-commerce, marketplace advertising and market-entry
            research.
          </p>
          <div className="hero-actions">
            <button
              type="button"
              className="primary-button"
              onClick={() => scrollTo("projects")}
            >
              Explore 7 Research Studies <ArrowDown size={16} />
            </button>
            <a
              className="secondary-button"
              href="mailto:adeelsays1234@gmail.com"
            >
              <Mail size={16} /> Email Adeel
            </a>
          </div>
          <div className="hero-meta">
            <span>
              <MapPin size={14} /> Gujranwala, Pakistan
            </span>
            <span>
              <Globe2 size={14} /> UK, US &amp; International Markets
            </span>
          </div>
        </div>

        <aside className="hero-dossier" aria-label="Portfolio summary">
          <div className="dossier-header">
            <BrandLogo compact subtitle="Student & Practitioner Dossier" />
            <span className="dossier-status">Portfolio 2026</span>
          </div>

          <div className="dossier-grid">
            <div>
              <strong>{papers.length}</strong>
              <span>Full Research Papers</span>
            </div>
            <div>
              <strong>15–18 pp.</strong>
              <span>PDF &amp; Word Monographs</span>
            </div>
            <div>
              <strong>10,000+</strong>
              <span>Orders in 90 Days</span>
            </div>
            <div>
              <strong>4.28x</strong>
              <span>UK PPC Campaign ROAS</span>
            </div>
          </div>

          <div className="dossier-tracks">
            <button
              type="button"
              onClick={() => {
                setActiveTrack("business");
                scrollTo("projects");
              }}
            >
              <span>Business &amp; E-Commerce</span>
              <strong>{businessCount} Studies →</strong>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTrack("education");
                scrollTo("projects");
              }}
            >
              <span>International Relations &amp; Field</span>
              <strong>{educationCount} Papers →</strong>
            </button>
          </div>
        </aside>
      </section>

      <section className="stats-strip" aria-label="Career and academic highlights">
        <div>
          <strong>7 Papers</strong>
          <span>3 Business · 4 International Relations</span>
        </div>
        <div>
          <strong>10K+ Orders</strong>
          <span>Delivered within 90-day window</span>
        </div>
        <div>
          <strong>£6,673 / 4.28x</strong>
          <span>Attributed PPC sales &amp; ROAS</span>
        </div>
        <div>
          <strong>3.34 / 4.00</strong>
          <span>BS International Relations CGPA</span>
        </div>
      </section>

      <section className="section about" id="about">
        <SectionHeading
          eyebrow="01 · Profile"
          title="Bridging international political economy with practical digital trade."
        />
        <div className="about-grid">
          <div className="about-lead">
            <p>
              My undergraduate training in International Relations at GIFT
              University provided the analytical tools to examine bilateral
              trade diplomacy, global value chains, foreign direct investment and
              geoeconomic shifts. In parallel, my commercial work managing
              marketplace and Shopify operations translates those macro concepts
              into SKU-level unit economics, paid-search efficiency and export
              readiness.
            </p>
            <a className="text-link" href="mailto:adeelsays1234@gmail.com">
              Discuss an academic or commercial role <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="principles-grid">
            {[
              [
                Globe2,
                "International Trade Lens",
                "Globalisation, UK–Pakistan trade policy, GVC upgrading and regional corridors.",
              ],
              [
                Search,
                "Evidence-Based Research",
                "Synthesising WTO, UNCTAD, ADB, World Bank and UK DBT data into clear briefs.",
              ],
              [
                TrendingUp,
                "Marketplace Execution",
                "Amazon Seller Central, Shopify management, PPC architecture and SEO.",
              ],
              [
                BriefcaseBusiness,
                "Commercial Discipline",
                "Landed-cost modelling, supplier coordination and KPI-driven operations.",
              ],
            ].map(([Icon, title, copy]) => {
              const IconComponent = Icon as typeof Globe2;
              return (
                <div className="principle-card" key={title as string}>
                  <IconComponent size={20} />
                  <h3>{title as string}</h3>
                  <p>{copy as string}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section projects" id="projects">
        <div className="projects-header-row">
          <SectionHeading
            eyebrow="02 · Research Papers & Projects (7 Monographs)"
            title="Full-length research across business execution and international relations."
            copy="Each study spans 15–18 formatted pages complete with original analytical figures, statistical tables, interactive web charts, and direct PDF and Word (.docx) downloads."
          />

          <div className="track-tabs" role="tablist" aria-label="Filter research tracks">
            <button
              type="button"
              role="tab"
              aria-selected={activeTrack === "all"}
              className={activeTrack === "all" ? "active" : ""}
              onClick={() => setActiveTrack("all")}
            >
              All Papers ({papers.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTrack === "business"}
              className={activeTrack === "business" ? "active" : ""}
              onClick={() => setActiveTrack("business")}
            >
              Business &amp; E-Commerce ({businessCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTrack === "education"}
              className={activeTrack === "education" ? "active" : ""}
              onClick={() => setActiveTrack("education")}
            >
              IR &amp; Education ({educationCount})
            </button>
          </div>
        </div>

        <div className="research-project-grid">
          {filteredPapers.map((paper) => (
            <article className="research-project-card" key={paper.slug}>
              <div className="card-top-bar">
                <span className="card-index">Study {paper.number}</span>
                <span className="card-track-badge">{paper.trackLabel}</span>
                <span className="card-length-badge">
                  {paper.pageCount} Pages · {paper.charts.length} Figures ·{" "}
                  {paper.tables.length} Tables
                </span>
              </div>

              <div className="card-chart-preview">
                {paper.charts[0] && (
                  <Image
                    src={paper.charts[0].imagePath}
                    alt={paper.charts[0].title || paper.title}
                    width={902}
                    height={451}
                    style={{ width: "100%", height: "195px", objectFit: "contain" }}
                  />
                )}
              </div>

              <div className="research-project-copy">
                <p className="project-type">{paper.category}</p>
                <h3>{paper.title}</h3>
                <p className="research-summary">{paper.summary}</p>

                <div className="card-stats-row">
                  {paper.keyStats.map((stat) => (
                    <div key={stat.label}>
                      <span>{stat.label}</span>
                      <strong>{stat.value}</strong>
                    </div>
                  ))}
                </div>

                <div className="research-detail">
                  <b>Research Question</b>
                  <p>{paper.question}</p>
                </div>

                <div className="research-detail finding">
                  <b>Key Conclusion</b>
                  <p>{paper.finding}</p>
                </div>

                <div className="card-actions-bar">
                  <Link
                    href={`/research/${paper.slug}`}
                    className="btn-read-paper"
                  >
                    <BookOpen size={15} /> Read Full Study
                  </Link>
                  <a
                    href={`/research-papers/pdf/${encodeURIComponent(paper.pdfFile)}`}
                    download
                    className="btn-download-pdf"
                  >
                    <Download size={14} /> PDF ({paper.pageCount}p)
                  </a>
                  <a
                    href={`/research-papers/${encodeURIComponent(paper.docxFile)}`}
                    download
                    className="btn-download-docx"
                  >
                    <FileText size={14} /> Word
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section analytics" id="analytics">
        <SectionHeading
          eyebrow="03 · Operational & Market Analytics"
          title="Quantitative snapshots behind the commercial portfolio."
          copy="Interactive performance metrics from UK e-commerce scaling alongside target-market readiness assessments."
        />

        <div className="analytics-grid">
          <div className="analytics-card">
            <div className="chart-header">
              <div>
                <span>90-Day Marketplace Scaling</span>
                <b>Cumulative Orders Delivered (10,240 Units)</b>
              </div>
              <BarChart3 size={18} />
            </div>
            <div className="chart-box">
              <ResponsiveContainer width="100%" height={270}>
                <AreaChart
                  data={salesData}
                  margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                >
                  <CartesianGrid stroke="#E6E8EC" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="day"
                    stroke="#7A7E78"
                    tick={{ fontSize: 11 }}
                    tickLine={false}
                    axisLine={{ stroke: "#DCE0E6" }}
                  />
                  <YAxis
                    stroke="#7A7E78"
                    tick={{ fontSize: 11 }}
                    tickLine={false}
                    axisLine={{ stroke: "#DCE0E6" }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #DCE0E6",
                      borderRadius: 6,
                      fontSize: 12,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="orders"
                    name="Cumulative Orders"
                    stroke="#1B365D"
                    strokeWidth={2.4}
                    fill="#1B365D"
                    fillOpacity={0.1}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="chart-note">
              Operational scaling across 90 days paired with £6,673 attributed PPC
              sales at 4.28x ROAS (detailed in Study 01).
            </p>
          </div>

          <div className="analytics-card">
            <div className="chart-header">
              <div>
                <span>Market-Entry Research Focus</span>
                <b>Target Market Commercial Readiness Index</b>
              </div>
              <Globe2 size={18} />
            </div>
            <div className="chart-box">
              <ResponsiveContainer width="100%" height={270}>
                <BarChart
                  data={marketData}
                  layout="vertical"
                  margin={{ top: 10, right: 20, left: 4, bottom: 0 }}
                >
                  <CartesianGrid stroke="#E6E8EC" horizontal={false} />
                  <XAxis type="number" domain={[0, 100]} hide />
                  <YAxis
                    dataKey="market"
                    type="category"
                    width={46}
                    tick={{ fontSize: 12, fill: "#181A18" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: "#F2F4F7" }}
                    contentStyle={{
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #DCE0E6",
                      borderRadius: 6,
                      fontSize: 12,
                    }}
                  />
                  <Bar
                    dataKey="readiness"
                    name="Readiness Score"
                    fill="#1B365D"
                    radius={[0, 4, 4, 0]}
                    barSize={20}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="chart-note">
              Directional readiness index reflecting UK/US e-commerce focus and
              DCTS/bilateral trade diagnostics (Studies 02 &amp; 03).
            </p>
          </div>
        </div>
      </section>

      <section className="section experience" id="experience">
        <SectionHeading
          eyebrow="04 · Experience"
          title="Practical marketplace leadership and market analysis."
        />
        <div className="timeline">
          <article className="timeline-item">
            <div className="timeline-dot">
              <Building2 size={18} />
            </div>
            <div className="timeline-date">Nov 2025 — Present</div>
            <div className="timeline-content">
              <p className="job-label">Management · International E-Commerce</p>
              <h3>Manager</h3>
              <h4>Hanzcrew · Gujranwala, Pakistan</h4>
              <p>
                Leading marketplace operations, international product selection
                and paid-search growth across UK and cross-border digital
                channels.
              </p>
              <ul>
                <li>Conduct international market, demand and pricing research</li>
                <li>Manage Amazon Seller Central &amp; Shopify storefronts</li>
                <li>Architect multi-tier PPC campaigns and negative-keyword pruning</li>
                <li>Optimise product listings, SEO copy and catalogue health</li>
              </ul>
              <div className="tag-row">
                <span>Amazon Seller Central</span>
                <span>Shopify</span>
                <span>PPC &amp; ROAS</span>
                <span>Market Research</span>
                <span>SEO</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="section education" id="education">
        <div className="education-card">
          <div className="education-main">
            <div className="education-icon">
              <GraduationCap size={26} />
            </div>
            <div>
              <p className="eyebrow">05 · Academic Education</p>
              <h2>BS International Relations</h2>
              <h3>GIFT University, Gujranwala, Pakistan</h3>
              <div className="education-meta">
                <span>March 2021 — October 2025</span>
                <span>CGPA: 3.34 / 4.00</span>
              </div>
            </div>
            <a
              href="https://gift.edu.pk/"
              target="_blank"
              rel="noreferrer"
              aria-label="Visit GIFT University"
              className="edu-link"
            >
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="subject-list">
            {[
              "International Trade & Economic Relations",
              "International Political Economy",
              "Globalisation & Global Value Chains",
              "Foreign Direct Investment & Development",
              "Geoeconomics & Regional Connectivity",
              "International Business & Global Strategy",
            ].map((subject) => (
              <span key={subject}>{subject}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section skills" id="skills">
        <SectionHeading
          eyebrow="06 · Capabilities"
          title="Research precision paired with operational execution."
        />
        <div className="skills-grid">
          {[
            [
              "Market & Policy Research",
              [
                "International market research",
                "Trade & tariff analysis",
                "Competitor & pricing mapping",
                "Academic report writing",
              ],
            ],
            [
              "Digital Commerce",
              [
                "Amazon Seller Central",
                "Shopify store management",
                "Listing & conversion optimisation",
                "Cross-border fulfilment planning",
              ],
            ],
            [
              "Performance & Growth",
              [
                "Amazon PPC & ROAS scaling",
                "Keyword isolation & SEO",
                "Catalogue merchandising",
                "Unit-economics modelling",
              ],
            ],
            [
              "Operations & Languages",
              [
                "Account & supplier coordination",
                "Structured KPI reporting",
                "English — Professional fluency",
                "Urdu — Native proficiency",
              ],
            ],
          ].map(([title, items]) => (
            <div className="skill-card" key={title as string}>
              <h3>{title as string}</h3>
              <div>
                {(items as string[]).map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <div>
          <p className="eyebrow">07 · Contact</p>
          <h2>Open to graduate roles, research collaborations and e-commerce projects.</h2>
        </div>
        <div className="contact-details">
          <a href="mailto:adeelsays1234@gmail.com">
            <Mail size={17} /> adeelsays1234@gmail.com
          </a>
          <a href="tel:+923477643595">
            <Phone size={17} /> +92 347 7643595
          </a>
          <span>
            <MapPin size={17} /> Kot Addu &amp; Gujranwala, Pakistan
          </span>
        </div>
        <a
          className="download-button"
          href="mailto:adeelsays1234@gmail.com?subject=Portfolio%20%26%20CV%20Inquiry"
        >
          <Mail size={16} /> Request CV / Connect
        </a>
      </section>

      <footer>
        <button
          type="button"
          className="footer-brand"
          onClick={() => scrollTo("home")}
        >
          <BrandLogo compact />
        </button>
        <p>International Relations · International Business · E-Commerce Research</p>
        <button
          type="button"
          className="back-to-top"
          onClick={() => scrollTo("home")}
          aria-label="Back to top"
        >
          <ArrowUpRight size={17} />
        </button>
      </footer>
    </main>
  );
}
