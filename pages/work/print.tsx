import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Head from "next/head";
import type { GetServerSideProps } from "next";
import {
  Milestone,
  MilestoneImage,
  Project,
  getProject,
  projects,
} from "@/data/projects";
import { Locale, getProjectTranslation } from "@/data/project-translations";

interface PrintPageProps {
  slug: string | null;
  locale: Locale;
  auto: boolean;
}

interface PrintCopy {
  docTitleAll: string;
  eyebrowAll: string;
  titleAll: string;
  leadAll: string;
  contents: string;
  tocCount: (count: number) => string;
  singleKicker: string;
  projectKicker: (index: number) => string;
  milestoneKicker: string;
  role: string;
  platform: string;
  year: string;
  team: string;
  status: string;
  productLink: string;
  notPublished: string;
  problem: string;
  solution: string;
  result: string;
  note: string;
  saveAsPdf: string;
  backAll: string;
  backSingle: string;
  printHint: string;
  preparing: string;
  ready: string;
  contact: string;
  contactHeading: string;
  contactLine: string;
  location: string;
  language: string;
}

const PRINT_COPY: Record<Locale, PrintCopy> = {
  en: {
    docTitleAll: "Selected Works — M Alfath Aditya",
    eyebrowAll: "Portfolio · 2026",
    titleAll: "Selected Works",
    leadAll:
      "Product design case studies from my work on Storeberry's web builder and online store. Each case covers the context, the problem, the design decisions, and the final screens.",
    contents: "Contents",
    tocCount: (count) => `${count} case studies`,
    singleKicker: "Case Study",
    projectKicker: (index) => `Project ${String(index + 1).padStart(2, "0")}`,
    milestoneKicker: "Milestone",
    role: "Role",
    platform: "Platform",
    year: "Year",
    team: "Team",
    status: "Status",
    productLink: "Product Link",
    notPublished: "Not published yet",
    problem: "Problem",
    solution: "Solution",
    result: "Result",
    note: "Note",
    saveAsPdf: "Save as PDF",
    backAll: "Back to portfolio",
    backSingle: "Back to case study",
    printHint:
      "In the print dialog, choose “Save as PDF” as the destination.",
    preparing: "Preparing screens…",
    ready: "Ready to print",
    contact: "Contact",
    contactHeading: "Let's work together",
    contactLine:
      "Open to Product Designer roles and freelance projects. Reach me by email or LinkedIn.",
    location: "Kemayoran, Jakarta Pusat",
    language: "Language",
  },
  id: {
    docTitleAll: "Karya Terpilih — M Alfath Aditya",
    eyebrowAll: "Portofolio · 2026",
    titleAll: "Karya Terpilih",
    leadAll:
      "Kumpulan studi kasus desain produk dari pekerjaan saya pada web builder dan online store Storeberry. Setiap studi kasus memuat konteks, masalah, keputusan desain, dan layar akhirnya.",
    contents: "Daftar Proyek",
    tocCount: (count) => `${count} studi kasus`,
    singleKicker: "Studi Kasus",
    projectKicker: (index) => `Proyek ${String(index + 1).padStart(2, "0")}`,
    milestoneKicker: "Tahapan",
    role: "Peran",
    platform: "Platform",
    year: "Tahun",
    team: "Tim",
    status: "Status",
    productLink: "Link Produk",
    notPublished: "Belum dipublikasikan",
    problem: "Masalah",
    solution: "Solusi",
    result: "Hasil",
    note: "Catatan",
    saveAsPdf: "Simpan sebagai PDF",
    backAll: "Kembali ke portofolio",
    backSingle: "Kembali ke studi kasus",
    printHint:
      "Pada dialog cetak, pilih “Simpan sebagai PDF” sebagai tujuan.",
    preparing: "Menyiapkan layar…",
    ready: "Siap dicetak",
    contact: "Kontak",
    contactHeading: "Mari bekerja sama",
    contactLine:
      "Terbuka untuk peran Product Designer dan proyek freelance. Hubungi saya lewat email atau LinkedIn.",
    location: "Kemayoran, Jakarta Pusat",
    language: "Bahasa",
  },
};

const EMAIL = "alfat.pololo@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/muhammadalfathaditya/";
const LINKEDIN_LABEL = "linkedin.com/in/muhammadalfathaditya";

// Encode spaces and special characters per path segment, without
// double-encoding segments that are already encoded.
const imageUrl = (src: string) =>
  src
    .split("/")
    .map((segment) =>
      /%[0-9A-Fa-f]{2}/.test(segment) ? segment : encodeURIComponent(segment)
    )
    .join("/");

// Lightweight JPEG copies in /public/print keep the PDF small and fast to
// render (the PDF embeds JPEG as-is). If a copy is missing, the original
// image is used instead.
const printImageUrl = (src: string) => {
  const rel = src.replace(/^\//, "").replace(/\.[^./]+$/, ".jpg");
  return imageUrl(`/print/${rel}`);
};

const later = (ms: number) =>
  new Promise<void>((resolve) => window.setTimeout(resolve, ms));

// Wait until every screen is loaded, so nothing is missing from the PDF.
// Each wait has a cap so printing never hangs on a slow resource.
const waitForImages = async () => {
  const fonts =
    typeof document !== "undefined" && document.fonts?.ready
      ? Promise.race([document.fonts.ready.then(() => undefined), later(2000)])
      : Promise.resolve();
  const loaded = Promise.all(
    Array.from(document.images).map(
      (img) =>
        new Promise<void>((resolve) => {
          if (img.complete) {
            resolve();
            return;
          }
          const done = () => resolve();
          img.addEventListener("load", done, { once: true });
          img.addEventListener("error", done, { once: true });
        })
    )
  );
  await Promise.all([fonts, Promise.race([loaded, later(7000)])]);
};

const PdfIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M6 9V2h12v7" />
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
    <rect x="6" y="14" width="12" height="8" />
  </svg>
);

const PrintFigure: React.FC<{ image: MilestoneImage }> = ({ image }) => {
  const [tall, setTall] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // Long, full-page screens get a taller frame so the whole page stays visible.
  const checkTall = useCallback(() => {
    const img = imgRef.current;
    if (img && img.naturalWidth > 0 && img.naturalHeight > img.naturalWidth * 1.25) {
      setTall(true);
    }
  }, []);

  useEffect(() => {
    checkTall();
  }, [checkTall]);

  return (
    <figure className={`pd-figure${tall ? " pd-figure--tall" : ""}`}>
      <div className="pd-shot">
        <img
          ref={imgRef}
          src={printImageUrl(image.src)}
          alt={image.label}
          onLoad={checkTall}
          onError={(event) => {
            const img = event.currentTarget;
            if (img.dataset.fallback === "1") return;
            img.dataset.fallback = "1";
            img.src = imageUrl(image.src);
          }}
        />
      </div>
      {(image.label || image.caption) && (
        <figcaption className="pd-caption">
          {image.label && <p className="pd-fig-label">{image.label}</p>}
          {image.caption && <p className="pd-fig-caption">{image.caption}</p>}
        </figcaption>
      )}
    </figure>
  );
};

const MetaGrid: React.FC<{ project: Project; copy: PrintCopy }> = ({
  project,
  copy,
}) => {
  const cells = [
    { label: copy.role, value: project.meta.role },
    { label: copy.platform, value: project.meta.platform },
    { label: copy.year, value: project.meta.year },
    { label: copy.team, value: project.meta.team },
    { label: copy.status, value: project.meta.status },
    {
      label: copy.productLink,
      value: project.meta.productLink || copy.notPublished,
    },
  ];
  return (
    <dl className="pd-meta">
      {cells.map((cell) => (
        <div key={cell.label} className="pd-meta-cell">
          <dt className="pd-meta-label">{cell.label}</dt>
          <dd className="pd-meta-value">{cell.value}</dd>
        </div>
      ))}
    </dl>
  );
};

const ProjectBody: React.FC<{
  project: Project;
  locale: Locale;
  copy: PrintCopy;
}> = ({ project, locale, copy }) => {
  const content = useMemo(
    () => getProjectTranslation(project.slug, locale),
    [project.slug, locale]
  );
  const milestones: Milestone[] = content?.milestones ?? project.milestones;
  const summaryRows = [
    { label: copy.problem, text: content?.problem ?? project.problem },
    { label: copy.solution, text: content?.solution ?? project.solution },
    { label: copy.result, text: content?.result ?? project.result },
    { label: copy.note, text: content?.notes ?? project.notes },
  ];

  return (
    <>
      <div className="pd-summary">
        {summaryRows.map((row) => (
          <div key={row.label} className="pd-summary-row">
            <p className="pd-summary-label">{row.label}</p>
            <p className="pd-summary-text">{row.text}</p>
          </div>
        ))}
      </div>

      <div className="pd-milestones">
        {milestones.map((milestone, index) => (
          <section key={milestone.id} className="pd-milestone">
            <div className="pd-milestone-head">
              <p className="pd-kicker">
                {String(index + 1).padStart(2, "0")} / {copy.milestoneKicker}
              </p>
              <h3>{milestone.title}</h3>
              <p className="pd-milestone-body">{milestone.body}</p>
            </div>
            {milestone.images && milestone.images.length > 0 && (
              <div
                className={`pd-gallery${
                  milestone.images.length === 1
                    ? " pd-gallery--single"
                    : milestone.images.length % 2 === 1
                    ? " pd-gallery--odd"
                    : ""
                }`}
              >
                {milestone.images.map((image) => (
                  <PrintFigure key={image.src} image={image} />
                ))}
              </div>
            )}
          </section>
        ))}
      </div>
    </>
  );
};

const EndBlock: React.FC<{ copy: PrintCopy }> = ({ copy }) => (
  <footer className="pd-end">
    <p className="pd-kicker">{copy.contact}</p>
    <h3>{copy.contactHeading}</h3>
    <p>{copy.contactLine}</p>
    <p>
      <a className="pd-end-link" href={`mailto:${EMAIL}`}>
        {EMAIL}
      </a>
      {"  ·  "}
      <a
        className="pd-end-link"
        href={LINKEDIN}
        target="_blank"
        rel="noopener noreferrer"
      >
        {LINKEDIN_LABEL}
      </a>
    </p>
    <p className="pd-end-meta">
      M Alfath Aditya — Product Designer · {copy.location}
    </p>
  </footer>
);

const CoverFoot: React.FC<{ copy: PrintCopy }> = ({ copy }) => (
  <div className="pd-cover-foot">
    <span>{EMAIL}</span>
    <span>{LINKEDIN_LABEL}</span>
    <span>{copy.location}</span>
  </div>
);

const PrintDocument: React.FC<PrintPageProps> = ({ slug, locale, auto }) => {
  const copy = PRINT_COPY[locale];
  const selected = useMemo(() => {
    if (!slug) return projects;
    const project = getProject(slug);
    return project ? [project] : [];
  }, [slug]);
  const single = selected.length === 1 && Boolean(slug);
  const singleProject = single ? selected[0] : null;

  const [ready, setReady] = useState(false);
  const autoPrinted = useRef(false);

  const pageTitle = singleProject
    ? `${singleProject.title} — M Alfath Aditya`
    : copy.docTitleAll;
  const backHref = singleProject ? `/work/${singleProject.slug}` : "/#work";
  const backLabel = singleProject ? copy.backSingle : copy.backAll;

  const langHref = (next: Locale) => {
    const params = new URLSearchParams();
    if (slug) params.set("slug", slug);
    params.set("lang", next);
    return `/work/print?${params.toString()}`;
  };

  useEffect(() => {
    let cancelled = false;
    waitForImages().then(() => {
      if (!cancelled) setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const previous = root.lang;
    root.lang = locale;
    return () => {
      root.lang = previous;
    };
  }, [locale]);

  useEffect(() => {
    if (!auto || !ready || autoPrinted.current) return;
    autoPrinted.current = true;
    const timer = window.setTimeout(() => window.print(), 450);
    return () => window.clearTimeout(timer);
  }, [auto, ready]);

  const handlePrint = useCallback(async () => {
    await waitForImages();
    window.print();
  }, []);

  const tagFor = (project: Project) =>
    getProjectTranslation(project.slug, locale)?.tag ?? project.tag;
  const descriptionFor = (project: Project) =>
    getProjectTranslation(project.slug, locale)?.description ??
    project.description;

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="robots" content="noindex" />
        <meta name="description" content={copy.leadAll} />
      </Head>

      <div className="pd-root">
        <div className="pd-toolbar">
          <div className="pd-toolbar-left">
            <span
              className={`pd-dot${ready ? " pd-dot--ready" : ""}`}
              aria-hidden="true"
            />
            <span className="pd-toolbar-title">{pageTitle}</span>
            <span className="pd-toolbar-status" aria-live="polite">
              {ready ? copy.ready : copy.preparing}
            </span>
          </div>
          <div className="pd-actions">
            <div className="pd-lang" role="group" aria-label={copy.language}>
              <a
                href={langHref("en")}
                className={locale === "en" ? "is-active" : ""}
                aria-current={locale === "en" ? "true" : undefined}
              >
                EN
              </a>
              <a
                href={langHref("id")}
                className={locale === "id" ? "is-active" : ""}
                aria-current={locale === "id" ? "true" : undefined}
              >
                ID
              </a>
            </div>
            <a className="pd-btn" href={backHref}>
              <span className="pd-back-label">{backLabel}</span>
              <span className="pd-back-short" aria-hidden="true">
                ←
              </span>
            </a>
            <button
              type="button"
              className="pd-btn pd-btn-primary"
              onClick={() => {
                void handlePrint();
              }}
            >
              <PdfIcon />
              {copy.saveAsPdf}
            </button>
          </div>
        </div>

        <p className="pd-hint">{copy.printHint}</p>

        <article className="pd-paper">
          {singleProject ? (
            <>
              <header className="pd-cover pd-cover-single">
                <div className="pd-cover-brand">
                  <span className="pd-logo" aria-hidden="true">
                    MA
                  </span>
                  <div>
                    <p className="pd-cover-name">M Alfath Aditya</p>
                    <p className="pd-cover-role">Product Designer</p>
                  </div>
                </div>

                <div className="pd-cover-main">
                  <p className="pd-kicker">
                    {copy.singleKicker} · {tagFor(singleProject)}
                  </p>
                  <h1 className="pd-cover-title">{singleProject.title}</h1>
                  <p className="pd-cover-lead">
                    {descriptionFor(singleProject)}
                  </p>
                  <MetaGrid project={singleProject} copy={copy} />
                </div>

                <CoverFoot copy={copy} />
              </header>

              <section className="pd-project pd-project--single">
                <ProjectBody
                  project={singleProject}
                  locale={locale}
                  copy={copy}
                />
                <EndBlock copy={copy} />
              </section>
            </>
          ) : (
            <>
              <header className="pd-cover">
                <div className="pd-cover-brand">
                  <span className="pd-logo" aria-hidden="true">
                    MA
                  </span>
                  <div>
                    <p className="pd-cover-name">M Alfath Aditya</p>
                    <p className="pd-cover-role">Product Designer</p>
                  </div>
                </div>

                <div className="pd-cover-main">
                  <p className="pd-kicker">{copy.eyebrowAll}</p>
                  <h1 className="pd-cover-title">{copy.titleAll}</h1>
                  <p className="pd-cover-lead">{copy.leadAll}</p>
                </div>

                <div className="pd-toc">
                  <div className="pd-toc-head">
                    <p className="pd-kicker">{copy.contents}</p>
                    <span className="pd-toc-count">
                      {copy.tocCount(selected.length)}
                    </span>
                  </div>
                  {selected.map((project, index) => (
                    <div key={project.slug} className="pd-toc-row">
                      <span className="pd-toc-num">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="pd-toc-title">{project.title}</p>
                        <p className="pd-toc-tag">{tagFor(project)}</p>
                      </div>
                      <span className="pd-toc-year">{project.meta.year}</span>
                    </div>
                  ))}
                </div>

                <CoverFoot copy={copy} />
              </header>

              {selected.map((project, index) => (
                <section key={project.slug} className="pd-project">
                  <div className="pd-project-head">
                    <div className="pd-head-top">
                      <p className="pd-kicker">{copy.projectKicker(index)}</p>
                      <p className="pd-kicker pd-kicker--muted">
                        {tagFor(project)}
                      </p>
                    </div>
                    <h2 className="pd-title">{project.title}</h2>
                    <p className="pd-lead">{descriptionFor(project)}</p>
                    <MetaGrid project={project} copy={copy} />
                  </div>
                  <ProjectBody project={project} locale={locale} copy={copy} />
                </section>
              ))}

              <EndBlock copy={copy} />
            </>
          )}
        </article>
      </div>

      <style jsx global>{`
        .pd-root {
          --pd-ink: #17131d;
          --pd-body: #3a3444;
          --pd-muted: #6f687b;
          --pd-accent: #862f97;
          --pd-line: #e4dfea;
          --pd-soft: #f6f3f9;
          min-height: 100vh;
          background: #0b0b0d;
          color: var(--pd-ink);
          padding: 86px 24px 64px;
          font-family: "DM Sans", Inter, sans-serif;
          -webkit-font-smoothing: antialiased;
        }
        .pd-toolbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 60;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 12px 24px;
          background: rgba(14, 14, 16, 0.94);
          border-bottom: 1px solid #2b2b30;
          backdrop-filter: blur(12px);
          color: #fff;
        }
        .pd-toolbar-left {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
          font-size: 13px;
          color: #d9d9de;
        }
        .pd-dot {
          width: 8px;
          height: 8px;
          border-radius: 999px;
          background: #8f8f98;
          flex: none;
        }
        .pd-dot--ready {
          background: #4ade80;
        }
        .pd-toolbar-title {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          font-weight: 600;
          color: #fff;
        }
        .pd-toolbar-status {
          white-space: nowrap;
          color: #9a9aa4;
          font-size: 12px;
        }
        .pd-actions {
          display: flex;
          align-items: center;
          gap: 8px;
          flex: none;
        }
        .pd-lang {
          display: inline-flex;
          border: 1px solid #34343b;
          border-radius: 999px;
          padding: 3px;
          background: #17171a;
        }
        .pd-lang a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 34px;
          padding: 5px 10px;
          border-radius: 999px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: #a5a5af;
          text-decoration: none;
        }
        .pd-lang a.is-active {
          background: var(--pd-accent);
          color: #fff;
        }
        .pd-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          border-radius: 999px;
          padding: 9px 16px;
          font-size: 13px;
          font-weight: 600;
          line-height: 1.2;
          text-decoration: none;
          cursor: pointer;
          border: 1px solid #34343b;
          background: #1a1a1e;
          color: #f2f2f5;
          font-family: inherit;
          transition: border-color 0.2s, color 0.2s, background 0.2s;
        }
        .pd-btn:hover {
          border-color: var(--pd-accent);
          color: #fff;
        }
        .pd-btn-primary {
          background: var(--pd-accent);
          border-color: var(--pd-accent);
          color: #fff;
        }
        .pd-btn-primary:hover {
          background: #742682;
        }
        .pd-btn svg {
          width: 14px;
          height: 14px;
          flex: none;
        }
        .pd-back-short {
          display: none;
        }
        .pd-hint {
          max-width: 210mm;
          margin: 0 auto 14px;
          font-size: 12px;
          line-height: 1.5;
          color: #9a9aa4;
          text-align: center;
        }
        .pd-paper {
          width: 210mm;
          max-width: 100%;
          margin: 0 auto;
          background: #ffffff;
          color: var(--pd-ink);
          padding: 16mm 14mm 15mm;
          border-radius: 2mm;
          box-shadow: 0 30px 90px rgba(0, 0, 0, 0.55);
        }
        .pd-paper a {
          color: inherit;
          text-decoration: none;
        }
        .pd-kicker {
          margin: 0;
          font-size: 7.5pt;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--pd-accent);
        }
        .pd-kicker--muted {
          color: var(--pd-muted);
        }
        .pd-cover {
          min-height: 245mm;
          display: flex;
          flex-direction: column;
        }
        .pd-cover-brand {
          display: flex;
          align-items: center;
          gap: 3.5mm;
        }
        .pd-logo {
          width: 11mm;
          height: 11mm;
          border-radius: 2.5mm;
          background: var(--pd-accent);
          color: #fff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-family: "Manrope", Inter, sans-serif;
          font-size: 11pt;
          font-weight: 800;
          letter-spacing: 0.02em;
          flex: none;
        }
        .pd-cover-name {
          margin: 0;
          font-family: "Manrope", Inter, sans-serif;
          font-size: 11pt;
          font-weight: 700;
          color: var(--pd-ink);
        }
        .pd-cover-role {
          margin: 1mm 0 0;
          font-size: 8.5pt;
          color: var(--pd-muted);
        }
        .pd-cover-main {
          margin-top: 34mm;
        }
        .pd-cover-single .pd-cover-main {
          margin-top: 24mm;
        }
        .pd-cover-title {
          margin: 4mm 0 0;
          font-family: "Manrope", Inter, sans-serif;
          font-size: 46pt;
          line-height: 0.98;
          letter-spacing: -0.02em;
          font-weight: 800;
          color: var(--pd-ink);
        }
        .pd-cover-lead {
          margin: 6mm 0 0;
          max-width: 132mm;
          font-size: 11pt;
          line-height: 1.62;
          color: var(--pd-body);
        }
        .pd-cover-single .pd-cover-lead {
          max-width: 155mm;
        }
        .pd-toc {
          margin-top: auto;
          padding-top: 14mm;
        }
        .pd-toc-head {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 4mm;
          padding-bottom: 2.5mm;
          border-bottom: 1.5px solid var(--pd-ink);
        }
        .pd-toc-count {
          font-size: 8pt;
          color: var(--pd-muted);
        }
        .pd-toc-row {
          display: grid;
          grid-template-columns: 11mm minmax(0, 1fr) auto;
          gap: 3mm;
          align-items: baseline;
          padding: 2.8mm 0;
          border-bottom: 1px solid var(--pd-line);
        }
        .pd-toc-num {
          font-size: 8pt;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--pd-accent);
        }
        .pd-toc-title {
          margin: 0;
          font-family: "Manrope", Inter, sans-serif;
          font-size: 11pt;
          font-weight: 700;
          color: var(--pd-ink);
        }
        .pd-toc-tag {
          margin: 0.8mm 0 0;
          font-size: 8pt;
          color: var(--pd-muted);
        }
        .pd-toc-year {
          font-size: 8.5pt;
          color: var(--pd-muted);
          white-space: nowrap;
        }
        .pd-cover-foot {
          margin-top: 7mm;
          padding-top: 3mm;
          border-top: 1px solid var(--pd-line);
          display: flex;
          flex-wrap: wrap;
          gap: 2mm 7mm;
          font-size: 8pt;
          color: var(--pd-muted);
        }
        .pd-cover-single .pd-meta {
          margin-top: 11mm;
        }
        .pd-cover-single .pd-cover-foot {
          margin-top: auto;
        }
        .pd-project {
          margin-top: 14mm;
          padding-top: 12mm;
          border-top: 1px solid var(--pd-line);
        }
        .pd-project-head {
          break-inside: avoid;
        }
        .pd-head-top {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 2mm 4mm;
          flex-wrap: wrap;
        }
        .pd-title {
          margin: 3mm 0 0;
          font-family: "Manrope", Inter, sans-serif;
          font-size: 26pt;
          line-height: 1.08;
          letter-spacing: -0.01em;
          font-weight: 800;
          color: var(--pd-ink);
        }
        .pd-lead {
          margin: 4mm 0 0;
          max-width: 168mm;
          font-size: 10.5pt;
          line-height: 1.6;
          color: var(--pd-body);
        }
        .pd-meta {
          margin: 7mm 0 0;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1px;
          background: var(--pd-line);
          border: 1px solid var(--pd-line);
          border-radius: 2mm;
          overflow: hidden;
        }
        .pd-meta-cell {
          background: var(--pd-soft);
          padding: 3.2mm 4mm;
        }
        .pd-meta-label {
          margin: 0;
          font-size: 6.8pt;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--pd-muted);
        }
        .pd-meta-value {
          margin: 1.2mm 0 0;
          font-size: 9.5pt;
          line-height: 1.4;
          font-weight: 500;
          color: var(--pd-ink);
          overflow-wrap: anywhere;
        }
        .pd-summary {
          margin: 9mm 0 0;
          border-top: 1.5px solid var(--pd-ink);
        }
        .pd-summary-row {
          display: grid;
          grid-template-columns: 34mm minmax(0, 1fr);
          gap: 4mm;
          padding: 4.2mm 0;
          border-bottom: 1px solid var(--pd-line);
          break-inside: avoid;
        }
        .pd-summary-label {
          margin: 0;
          padding-top: 0.8mm;
          font-size: 7.5pt;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--pd-accent);
        }
        .pd-summary-text {
          margin: 0;
          font-size: 10pt;
          line-height: 1.62;
          color: var(--pd-body);
        }
        .pd-milestones {
          margin-top: 11mm;
        }
        .pd-milestone {
          margin-top: 9mm;
          padding-top: 7mm;
          border-top: 1px solid var(--pd-line);
        }
        .pd-milestone:first-child {
          margin-top: 0;
          padding-top: 0;
          border-top: 0;
        }
        .pd-milestone-head {
          break-inside: avoid;
        }
        .pd-milestone-head h3 {
          margin: 2.5mm 0 0;
          font-family: "Manrope", Inter, sans-serif;
          font-size: 16pt;
          line-height: 1.2;
          letter-spacing: -0.01em;
          font-weight: 800;
          color: var(--pd-ink);
        }
        .pd-milestone-body {
          margin: 3.5mm 0 0;
          font-size: 10pt;
          line-height: 1.62;
          color: var(--pd-body);
        }
        .pd-gallery {
          margin-top: 5mm;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 5mm 4.5mm;
          align-items: start;
        }
        .pd-gallery--single {
          grid-template-columns: 1fr;
        }
        .pd-gallery--single .pd-shot {
          height: 92mm;
        }
        .pd-gallery--single .pd-figure--tall .pd-shot {
          height: 120mm;
        }
        .pd-gallery--odd .pd-figure:last-child {
          grid-column: 1 / -1;
          width: calc(50% - 2.25mm);
          justify-self: center;
        }
        .pd-figure {
          margin: 0;
          border: 1px solid var(--pd-line);
          border-radius: 2mm;
          overflow: hidden;
          background: #fff;
          break-inside: avoid;
        }
        .pd-shot {
          height: 57mm;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2.5mm;
          background: var(--pd-soft);
          border-bottom: 1px solid var(--pd-line);
        }
        .pd-figure--tall .pd-shot {
          height: 100mm;
        }
        .pd-shot img {
          display: block;
          max-width: 100%;
          max-height: 100%;
          width: auto;
          height: auto;
          object-fit: contain;
          margin: 0 auto;
        }
        .pd-caption {
          padding: 3mm 3.5mm 3.6mm;
        }
        .pd-fig-label {
          margin: 0;
          font-family: "Manrope", Inter, sans-serif;
          font-size: 8.8pt;
          line-height: 1.35;
          font-weight: 700;
          color: var(--pd-ink);
        }
        .pd-fig-caption {
          margin: 1.4mm 0 0;
          font-size: 8pt;
          line-height: 1.5;
          color: var(--pd-muted);
        }
        .pd-end {
          margin-top: 12mm;
          padding: 6mm 6.5mm;
          border-radius: 2mm;
          background: var(--pd-soft);
          border: 1px solid var(--pd-line);
          border-top: 2px solid var(--pd-accent);
          break-inside: avoid;
        }
        .pd-end h3 {
          margin: 2.5mm 0 0;
          font-family: "Manrope", Inter, sans-serif;
          font-size: 15pt;
          line-height: 1.2;
          font-weight: 800;
          color: var(--pd-ink);
        }
        .pd-end p {
          margin: 2mm 0 0;
          font-size: 9pt;
          line-height: 1.55;
          color: var(--pd-body);
        }
        .pd-end .pd-end-link {
          color: var(--pd-accent);
          font-weight: 600;
          overflow-wrap: anywhere;
        }
        .pd-end .pd-end-meta {
          margin-top: 3.5mm;
          font-size: 8pt;
          color: var(--pd-muted);
        }

        @page {
          size: A4;
          margin: 14mm 13mm 15mm;
        }

        @media print {
          html,
          body {
            background: #ffffff !important;
          }
          body {
            color: var(--pd-ink) !important;
          }
          .pd-root {
            background: #ffffff !important;
            padding: 0 !important;
            min-height: 0 !important;
          }
          .pd-toolbar,
          .pd-hint {
            display: none !important;
          }
          .pd-paper {
            width: auto !important;
            max-width: none !important;
            margin: 0 !important;
            padding: 0 !important;
            border-radius: 0 !important;
            box-shadow: none !important;
          }
          .pd-paper,
          .pd-paper * {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          .pd-cover,
          .pd-cover-single {
            min-height: 245mm;
            break-after: page;
            page-break-after: always;
          }
          .pd-project {
            margin-top: 0 !important;
            padding-top: 0 !important;
            border-top: 0 !important;
          }
          .pd-project + .pd-project {
            break-before: page;
            page-break-before: always;
          }
          .pd-meta {
            grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
          }
          .pd-summary-row {
            grid-template-columns: 34mm minmax(0, 1fr) !important;
          }
          .pd-gallery {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
          .pd-gallery--single {
            grid-template-columns: 1fr !important;
          }
          .pd-figure,
          .pd-milestone-head {
            break-inside: avoid;
            page-break-inside: avoid;
          }
          .pd-milestone-head h3 {
            break-after: avoid;
            page-break-after: avoid;
          }
        }

        @media (max-width: 760px) {
          .pd-root {
            padding: 78px 12px 40px;
          }
          .pd-paper {
            width: 100%;
            padding: 22px 18px 26px;
            border-radius: 3mm;
          }
          .pd-cover,
          .pd-cover-single {
            min-height: 0;
          }
          .pd-cover-main {
            margin-top: 36px;
          }
          .pd-cover-single .pd-cover-main {
            margin-top: 24px;
          }
          .pd-cover-title {
            font-size: 38pt;
          }
          .pd-toc {
            padding-top: 32px;
          }
          .pd-cover-foot {
            margin-top: 24px;
          }
          .pd-cover-single .pd-cover-foot {
            margin-top: 28px;
          }
          .pd-title {
            font-size: 24pt;
          }
          .pd-meta {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .pd-summary-row {
            grid-template-columns: 1fr;
            gap: 1.5mm;
          }
          .pd-gallery {
            grid-template-columns: 1fr;
          }
          .pd-gallery--odd .pd-figure:last-child {
            width: 100%;
          }
        }

        @media (max-width: 640px) {
          .pd-toolbar {
            padding: 10px 12px;
            gap: 8px;
          }
          .pd-toolbar-status {
            display: none;
          }
          .pd-back-label {
            display: none;
          }
          .pd-back-short {
            display: inline;
          }
          .pd-btn {
            padding: 9px 12px;
          }
        }
      `}</style>
    </>
  );
};

export const getServerSideProps: GetServerSideProps<PrintPageProps> = async ({
  query,
}) => {
  const rawSlug = typeof query.slug === "string" ? query.slug : null;
  if (rawSlug && !getProject(rawSlug)) {
    return { notFound: true };
  }
  const locale: Locale = query.lang === "id" ? "id" : "en";
  const auto = query.auto === "1";
  return {
    props: {
      slug: rawSlug,
      locale,
      auto,
    },
  };
};

export default PrintDocument;
