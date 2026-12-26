import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { GetStaticPaths, GetStaticProps } from "next";
import {
  FaArrowLeft,
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaChevronLeft,
  FaChevronRight,
  FaExpand,
  FaFilePdf,
  FaXmark,
} from "react-icons/fa6";
import MainLayout from "@/components/MainLayout";
import Reveal from "@/components/Reveal";
import {
  Milestone,
  MilestoneImage,
  Project,
  getNextProject,
  getProject,
  projects,
} from "@/data/projects";
import {
  Locale,
  getProjectTranslation,
} from "@/data/project-translations";

interface WorkDetailProps {
  project: Project;
  nextProject?: Project | null;
}

interface LightboxItem {
  src: string;
  label?: string;
  caption?: string;
}

interface UiCopy {
  back: string;
  notFoundTitle: string;
  role: string;
  platform: string;
  year: string;
  team: string;
  status: string;
  productLink: string;
  visitProduct: string;
  notPublished: string;
  problem: string;
  solution: string;
  result: string;
  note: string;
  showcase: string;
  milestones: string;
  nextProject: string;
  fullView: string;
  zoom: string;
  zoomImage: string;
  zoomLevel: (label: string) => string;
  openImage: (label: string) => string;
  openShowcase: (title: string, index: number) => string;
  openGalleryImage: (label: string, index: number, count: number) => string;
  galleryAlt: (title: string, index: number) => string;
  showcaseAlt: (title: string) => string;
  collapse: string;
  showAll: (count: number) => string;
  imagePreview: (title: string) => string;
  closeGallery: string;
  previousImage: string;
  nextImage: string;
  language: string;
  readInEnglish: string;
  readInIndonesian: string;
  downloadPdf: string;
  downloadPdfAria: string;
}

const COPY: Record<Locale, UiCopy> = {
  en: {
    back: "Back to work",
    notFoundTitle: "Project not found",
    role: "Role",
    platform: "Platform",
    year: "Year",
    team: "Team",
    status: "Status",
    productLink: "Product Link",
    visitProduct: "Visit product",
    notPublished: "Not published yet",
    problem: "Problem",
    solution: "Solution",
    result: "Result",
    note: "Note",
    showcase: "Showcase",
    milestones: "Milestones",
    nextProject: "Next project",
    fullView: "Full view",
    zoom: "Zoom",
    zoomImage: "Zoom image",
    zoomLevel: (label) => `Zoom level ${label}, click to change`,
    openImage: (label) => `Open ${label}`,
    openShowcase: (title, index) =>
      `Open ${title} showcase image ${index + 1}`,
    openGalleryImage: (label, index, count) =>
      `Open ${label} image ${index + 1} of ${count}`,
    galleryAlt: (title, index) => `${title} image ${index + 1}`,
    showcaseAlt: (title) => `${title} Showcase`,
    collapse: "Collapse sequence",
    showAll: (count) => `Show all ${count} frames`,
    imagePreview: (title) => `${title} image preview`,
    closeGallery: "Close gallery",
    previousImage: "Previous image",
    nextImage: "Next image",
    language: "Language",
    readInEnglish: "Read in English",
    readInIndonesian: "Baca dalam Bahasa Indonesia",
    downloadPdf: "Download PDF",
    downloadPdfAria: "Download this case study as a PDF",
  },
  id: {
    back: "Kembali ke work",
    notFoundTitle: "Proyek tidak ditemukan",
    role: "Peran",
    platform: "Platform",
    year: "Tahun",
    team: "Tim",
    status: "Status",
    productLink: "Link Produk",
    visitProduct: "Kunjungi produk",
    notPublished: "Belum dipublikasikan",
    problem: "Masalah",
    solution: "Solusi",
    result: "Hasil",
    note: "Catatan",
    showcase: "Galeri",
    milestones: "Tahapan",
    nextProject: "Proyek selanjutnya",
    fullView: "Lihat penuh",
    zoom: "Zoom",
    zoomImage: "Perbesar gambar",
    zoomLevel: (label) => `Level zoom ${label}, klik untuk ganti`,
    openImage: (label) => `Buka ${label}`,
    openShowcase: (title, index) =>
      `Buka gambar ${title} nomor ${index + 1}`,
    openGalleryImage: (label, index, count) =>
      `Buka gambar ${label} nomor ${index + 1} dari ${count}`,
    galleryAlt: (title, index) => `${title} gambar ${index + 1}`,
    showcaseAlt: (title) => `${title} tampilan`,
    collapse: "Tutup urutan",
    showAll: (count) => `Lihat semua ${count} gambar`,
    imagePreview: (title) => `Pratinjau gambar ${title}`,
    closeGallery: "Tutup galeri",
    previousImage: "Gambar sebelumnya",
    nextImage: "Gambar berikutnya",
    language: "Bahasa",
    readInEnglish: "Read in English",
    readInIndonesian: "Baca dalam Bahasa Indonesia",
    downloadPdf: "Unduh PDF",
    downloadPdfAria: "Unduh studi kasus ini dalam format PDF",
  },
};

const LOCALE_STORAGE_KEY = "work-locale";

interface GalleryProps {
  items: MilestoneImage[];
  projectTitle: string;
  copy: UiCopy;
  onOpen: (items: LightboxItem[], index: number) => void;
}

// Encode spaces and special characters per path segment, without
// double-encoding segments that are already encoded.
const imageUrl = (src: string) =>
  src
    .split("/")
    .map((segment) =>
      /%[0-9A-Fa-f]{2}/.test(segment) ? segment : encodeURIComponent(segment)
    )
    .join("/");

// Tall screenshots (portrait) get cropped thumbnails and a full-view popup
// badge, so every card keeps the same balanced 16:10 frame.
const isTallImage = (img: HTMLImageElement) =>
  img.naturalHeight > img.naturalWidth * 1.1;

const ImageThumb: React.FC<{
  src: string;
  alt: string;
  ariaLabel: string;
  fullViewLabel: string;
  onOpen: () => void;
}> = ({ src, alt, ariaLabel, fullViewLabel, onOpen }) => {
  const [tall, setTall] = useState(false);
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={ariaLabel}
      className="group block w-full cursor-zoom-in p-2 pb-0"
    >
      <span className="relative block aspect-[16/10] overflow-hidden rounded-[8px] border border-line/60 bg-ink/60">
        <img
          src={imageUrl(src)}
          alt={alt}
          loading="lazy"
          onLoad={(event) => setTall(isTallImage(event.currentTarget))}
          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
            tall ? "object-top" : "object-center"
          }`}
        />
        {tall && (
          <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1.5 rounded-pill border border-line bg-surface/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-accent">
            <FaExpand className="h-2.5 w-2.5" />
            {fullViewLabel}
          </span>
        )}
      </span>
    </button>
  );
};

const ZOOM_LEVELS = [1, 1, 2] as const;

const LightboxImage: React.FC<{
  src: string;
  alt: string;
  copy: UiCopy;
}> = ({ src, alt, copy }) => {
  // 0 = fit to screen, 1 = actual size, 2 = 2x actual size.
  const [zoom, setZoom] = useState(0);
  const [natural, setNatural] = useState({ width: 0, height: 0 });
  const scrollerRef = useRef<HTMLDivElement>(null);
  const zoomed = zoom > 0 && natural.width > 0;

  const cycleZoom = () => setZoom((value) => (value + 1) % 3);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || !zoomed) return;
    el.scrollTop = 0;
    el.scrollLeft = Math.max(0, (el.scrollWidth - el.clientWidth) / 2);
  }, [zoom, zoomed]);

  const zoomLabel = zoom === 0 ? copy.zoom : zoom === 1 ? "100%" : "200%";
  const frameHeight = "64vh";

  return (
    <div
      onClick={(event) => event.stopPropagation()}
      className="relative flex w-full justify-center"
    >
      {zoomed ? (
        <div
          ref={scrollerRef}
          className="w-full overflow-auto rounded-card border border-line bg-ink"
          style={{ maxHeight: frameHeight }}
        >
          <img
            src={imageUrl(src)}
            alt={alt}
            onLoad={(event) => {
              const img = event.currentTarget;
              setNatural({ width: img.naturalWidth, height: img.naturalHeight });
            }}
            onClick={cycleZoom}
            className="mx-auto block h-auto max-w-none cursor-zoom-out"
            style={{
              width: `${natural.width * ZOOM_LEVELS[zoom]}px`,
            }}
          />
        </div>
      ) : (
        <img
          src={imageUrl(src)}
          alt={alt}
          onLoad={(event) => {
            const img = event.currentTarget;
            setNatural({ width: img.naturalWidth, height: img.naturalHeight });
          }}
          onClick={cycleZoom}
          className="block h-auto w-auto max-w-full cursor-zoom-in rounded-card border border-line bg-surface object-contain"
          style={{ maxHeight: frameHeight }}
        />
      )}

      <button
        type="button"
        onClick={cycleZoom}
        aria-label={
          zoomed ? copy.zoomLevel(zoomLabel) : copy.zoomImage
        }
        className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-pill border border-line bg-surface/95 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-accent hover:border-accent hover:text-white transition-colors"
      >
        <FaExpand className="h-3 w-3" />
        {zoomLabel}
      </button>
    </div>
  );
};

const MilestoneGallery: React.FC<GalleryProps> = ({
  items,
  projectTitle,
  copy,
  onOpen,
}) => {
  const [expanded, setExpanded] = useState(false);
  const count = items.length;
  const isSequence = count > 4;
  const single = count === 1;
  const hasOddTail = count > 1 && count % 2 === 1;

  return (
    <div className="mt-6">
      <div
        className={
          isSequence && !expanded
            ? "max-h-[460px] overflow-y-auto pr-1 rounded-card border border-line bg-ink/40 p-3"
            : ""
        }
      >
        <div
          className={`grid gap-4 ${
            single ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"
          }`}
        >
          {items.map((image, index) => (
            <figure
              key={image.src}
              className={`rounded-card border border-line bg-surface overflow-hidden ${
                hasOddTail && index === count - 1
                  ? "sm:col-span-2 sm:w-[calc(50%-0.5rem)] sm:justify-self-center"
                  : ""
              }`}
            >
              <ImageThumb
                src={image.src}
                alt={image.label || copy.galleryAlt(projectTitle, index)}
                ariaLabel={copy.openGalleryImage(
                  image.label,
                  index,
                  count
                )}
                fullViewLabel={copy.fullView}
                onOpen={() =>
                  onOpen(
                    items.map((item) => ({
                      src: item.src,
                      label: item.label,
                      caption: item.caption,
                    })),
                    index
                  )
                }
              />
              <figcaption className="p-4">
                <p className="text-sm font-semibold text-white">
                  {image.label}
                </p>
                <p className="mt-1.5 text-sm text-[#a8a8a8] leading-relaxed">
                  {image.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {isSequence && (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          className="mt-4 inline-flex items-center gap-2 rounded-pill border border-line bg-surface px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent hover:border-accent/60 hover:text-white transition-colors"
        >
          {expanded ? copy.collapse : copy.showAll(count)}
        </button>
      )}
    </div>
  );
};

const WorkDetail: React.FC<WorkDetailProps> = ({ project, nextProject }) => {
  const [locale, setLocale] = useState<Locale>("en");
  const [activeMilestone, setActiveMilestone] = useState<string>(
    project?.milestones[0]?.id ?? ""
  );
  const [lightbox, setLightbox] = useState<{
    items: LightboxItem[];
    index: number;
  } | null>(null);
  const touchStartX = useRef<number | null>(null);

  const copy = COPY[locale];

  const content = useMemo(() => {
    if (!project) return null;
    const translation = getProjectTranslation(project.slug, locale);
    return {
      tag: translation?.tag ?? project.tag,
      description: translation?.description ?? project.description,
      problem: translation?.problem ?? project.problem,
      solution: translation?.solution ?? project.solution,
      result: translation?.result ?? project.result,
      notes: translation?.notes ?? project.notes,
      milestones: translation?.milestones ?? project.milestones,
    };
  }, [project, locale]);

  const milestones: Milestone[] = content?.milestones ?? [];
  const showcase = project?.showcase ?? [];

  // Lookup map: milestone image src -> label/caption for showcase sync.
  const imageMeta = useMemo(() => {
    const map = new Map<string, MilestoneImage>();
    milestones.forEach((milestone) => {
      milestone.images?.forEach((image) => {
        if (!map.has(image.src)) map.set(image.src, image);
      });
    });
    return map;
  }, [milestones]);

  const lightboxItems = lightbox?.items ?? [];
  const lightboxIndex = lightbox?.index ?? 0;
  const currentLightboxItem = lightbox ? lightboxItems[lightboxIndex] : null;

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved === "en" || saved === "id") setLocale(saved);
    } catch {
      // Ignore storage access errors.
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const previous = root.lang;
    root.lang = locale;
    return () => {
      root.lang = previous;
    };
  }, [locale]);

  const changeLocale = (next: Locale) => {
    setLocale(next);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors.
    }
  };

  const openLightbox = (items: LightboxItem[], index: number) => {
    if (items.length === 0) return;
    setLightbox({ items, index });
  };

  const closeLightbox = () => setLightbox(null);
  const showPrevImage = () =>
    setLightbox((state) =>
      state
        ? {
            ...state,
            index:
              (state.index - 1 + state.items.length) % state.items.length,
          }
        : state
    );
  const showNextImage = () =>
    setLightbox((state) =>
      state
        ? { ...state, index: (state.index + 1) % state.items.length }
        : state
    );

  useEffect(() => {
    if (!project) return;
    const onScroll = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const line = vh * 0.4;
      let current = project.milestones[0]?.id ?? "";
      project.milestones.forEach((m) => {
        const el = document.getElementById(m.id);
        if (el && el.getBoundingClientRect().top <= line) {
          current = m.id;
        }
      });
      const last = project.milestones[project.milestones.length - 1];
      const lastEl = last ? document.getElementById(last.id) : null;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;
      if (
        last &&
        (atBottom ||
          (lastEl && lastEl.getBoundingClientRect().top <= vh * 0.65))
      ) {
        current = last.id;
      }
      setActiveMilestone(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [project]);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrevImage();
      if (event.key === "ArrowRight") showNextImage();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lightbox]);

  if (!project || !content) {
    return (
      <MainLayout>
        <section className="bg-ink pt-32 pb-20 md:pb-28">
          <div className="max-w-5xl mx-auto px-6">
            <h1 className="font-heading text-3xl md:text-5xl font-semibold tracking-tight text-white">
              {COPY[locale].notFoundTitle}
            </h1>
            <Link
              href="/#work"
              className="mt-6 inline-flex items-center gap-2 text-sm text-accent hover:text-white transition-colors"
            >
              <FaArrowLeft className="w-3 h-3" />
              {COPY[locale].back}
            </Link>
          </div>
        </section>
      </MainLayout>
    );
  }

  const metaItems = [
    { label: copy.role, value: project.meta.role },
    { label: copy.platform, value: project.meta.platform },
    { label: copy.year, value: project.meta.year },
    { label: copy.team, value: project.meta.team },
    { label: copy.status, value: project.meta.status },
  ];

  const summaryRows = [
    { label: copy.problem, text: content.problem },
    { label: copy.solution, text: content.solution },
    { label: copy.result, text: content.result },
    { label: copy.note, text: content.notes },
  ];

  const showcaseItems: LightboxItem[] = showcase.map((src) => {
    const meta = imageMeta.get(src);
    return { src, label: meta?.label, caption: meta?.caption };
  });

  return (
    <MainLayout>
      <section className="bg-ink pt-32 pb-20 md:pb-28">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-white transition-colors"
            >
              <FaArrowLeft className="w-3 h-3" />
              {copy.back}
            </Link>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <a
                href={`/work/print?slug=${encodeURIComponent(
                  project.slug
                )}&lang=${locale}&auto=1`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={copy.downloadPdfAria}
                className="inline-flex items-center gap-2 rounded-pill border border-accent/60 bg-accent/10 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-accent hover:text-white transition-colors"
              >
                <FaFilePdf className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{copy.downloadPdf}</span>
              </a>

              {/* Language switch */}
              <div
                role="group"
                aria-label={copy.language}
                className="inline-flex shrink-0 items-center rounded-pill border border-line bg-surface p-1"
              >
                <button
                  type="button"
                  onClick={() => changeLocale("en")}
                  aria-pressed={locale === "en"}
                  aria-label={copy.readInEnglish}
                  className={`rounded-pill px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                    locale === "en"
                      ? "bg-accent text-white"
                      : "text-muted hover:text-white"
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => changeLocale("id")}
                  aria-pressed={locale === "id"}
                  aria-label={copy.readInIndonesian}
                  className={`rounded-pill px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                    locale === "id"
                      ? "bg-accent text-white"
                      : "text-muted hover:text-white"
                  }`}
                >
                  ID
                </button>
              </div>
            </div>
          </div>

          {/* Title */}
          <Reveal className="mt-8">
            <span className="inline-block text-xs border border-accent/40 text-accent bg-accent/10 px-3 py-1 rounded-pill">
              {content.tag}
            </span>
            <h1 className="mt-4 font-heading text-4xl md:text-6xl font-semibold tracking-tight text-white">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base md:text-lg text-[#c7c7c7] leading-relaxed">
              {content.description}
            </p>
          </Reveal>

          {/* Meta info */}
          <Reveal delay={100} className="mt-10 rounded-card border border-line bg-surface grid grid-cols-2 md:grid-cols-3">
            {metaItems.map((item) => (
              <div key={item.label} className="p-5 border-b border-line md:border-b-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                  {item.label}
                </p>
                <p className="mt-1.5 text-sm md:text-base text-white">
                  {item.value}
                </p>
              </div>
            ))}
            <div className="p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                {copy.productLink}
              </p>
              <div className="mt-1.5 text-sm md:text-base">
                {project.meta.productLink ? (
                  <a
                    href={project.meta.productLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-accent hover:text-white transition-colors"
                  >
                    {copy.visitProduct}
                    <FaArrowUpRightFromSquare className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-muted">{copy.notPublished}</span>
                )}
              </div>
            </div>
          </Reveal>

          {/* Problem / Solution / Result / Note */}
          <Reveal className="mt-10 rounded-card border border-line divide-y divide-line">
            {summaryRows.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-2 md:gap-8 p-6"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  {row.label}
                </p>
                <p className="text-base text-[#c7c7c7] leading-relaxed">
                  {row.text}
                </p>
              </div>
            ))}
          </Reveal>

          {/* Showcase */}
          <div className="mt-16">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-5">
              {copy.showcase}
            </p>
            <div
              className={`grid gap-5 ${
                project.showcase.length > 1 ? "md:grid-cols-2" : "grid-cols-1"
              }`}
            >
              {project.showcase.map((src, index) => {
                const meta = imageMeta.get(src);
                const hasOddTail =
                  project.showcase.length > 1 &&
                  project.showcase.length % 2 === 1 &&
                  index === project.showcase.length - 1;
                return (
                  <Reveal
                    key={src}
                    delay={index * 100}
                    className={
                      hasOddTail
                        ? "md:col-span-2 md:w-[calc(50%-0.625rem)] md:justify-self-center"
                        : ""
                    }
                  >
                    <figure className="rounded-card border border-line bg-surface overflow-hidden">
                      <ImageThumb
                        src={src}
                        alt={meta?.label || copy.showcaseAlt(project.title)}
                        ariaLabel={
                          meta?.label
                            ? copy.openImage(meta.label)
                            : copy.openShowcase(project.title, index)
                        }
                        fullViewLabel={copy.fullView}
                        onOpen={() => openLightbox(showcaseItems, index)}
                      />
                      {meta && (
                        <figcaption className="p-4">
                          <p className="text-sm font-semibold text-white">
                            {meta.label}
                          </p>
                          <p className="mt-1.5 text-sm text-[#a8a8a8] leading-relaxed">
                            {meta.caption}
                          </p>
                        </figcaption>
                      )}
                    </figure>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Milestones */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-[220px_1fr] gap-10 md:gap-14">
            <aside className="md:sticky md:top-28 self-start">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-4">
                {copy.milestones}
              </p>
              <ol className="space-y-1 border-l border-line">
                {content.milestones.map((m, i) => (
                  <li key={m.id}>
                    <a
                      href={`#${m.id}`}
                      onClick={() => setActiveMilestone(m.id)}
                      className={`-ml-px flex items-center gap-3 border-l py-2 pl-4 text-sm transition-colors ${
                        activeMilestone === m.id
                          ? "border-accent text-white font-medium"
                          : "border-transparent text-muted hover:text-white"
                      }`}
                    >
                      <span
                        className={`text-[11px] tabular-nums ${
                          activeMilestone === m.id ? "text-accent" : ""
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {m.title}
                    </a>
                  </li>
                ))}
              </ol>
            </aside>

            <div className="space-y-12">
              {content.milestones.map((m, i) => (
                <Reveal key={m.id}>
                  <div
                    id={m.id}
                    className="scroll-mt-28 border-t border-line pt-8 first:border-t-0 first:pt-0"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                      {String(i + 1).padStart(2, "0")} / {m.title}
                    </p>
                    <h2 className="mt-3 font-heading text-2xl md:text-3xl font-semibold tracking-tight text-white">
                      {m.title}
                    </h2>
                    <p className="mt-4 text-base text-[#c7c7c7] leading-relaxed">
                      {m.body}
                    </p>
                    {m.images && m.images.length > 0 && (
                      <MilestoneGallery
                        items={m.images}
                        projectTitle={project.title}
                        copy={copy}
                        onOpen={openLightbox}
                      />
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Next project */}
          {nextProject && (
          <Reveal className="mt-20 border-t border-line pt-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-4">
              {copy.nextProject}
            </p>
            <Link
              href={`/work/${nextProject.slug}`}
              className="group flex items-center justify-between gap-4 rounded-card border border-line bg-surface p-6 hover:border-accent/60 transition-colors"
            >
              <div>
                <p className="font-heading text-xl md:text-2xl font-semibold text-white">
                  {nextProject.title}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {getProjectTranslation(nextProject.slug, locale)?.tag ??
                    nextProject.tag}
                </p>
              </div>
              <FaArrowRight className="w-5 h-5 text-muted group-hover:text-accent group-hover:translate-x-1 transition-all" />
            </Link>
          </Reveal>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && currentLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={copy.imagePreview(project.title)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm px-4 py-16"
          onClick={closeLightbox}
          onTouchStart={(event) => {
            touchStartX.current = event.touches[0].clientX;
          }}
          onTouchEnd={(event) => {
            if (touchStartX.current === null) return;
            const deltaX =
              event.changedTouches[0].clientX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(deltaX) < 50 || lightboxItems.length < 2) return;
            if (deltaX > 0) showPrevImage();
            else showNextImage();
          }}
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label={copy.closeGallery}
            className="absolute right-5 top-5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-white hover:border-accent hover:text-accent transition-colors"
          >
            <FaXmark className="w-4 h-4" />
          </button>

          {lightboxItems.length > 1 && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showPrevImage();
              }}
              aria-label={copy.previousImage}
              className="absolute left-3 md:left-6 z-10 inline-flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full border border-line bg-surface/90 text-white hover:border-accent hover:text-accent transition-colors"
            >
              <FaChevronLeft className="w-4 h-4" />
            </button>
          )}

          <div className="flex max-h-full w-full max-w-5xl flex-col items-center gap-4">
            <LightboxImage
              key={currentLightboxItem.src}
              src={currentLightboxItem.src}
              alt={
                currentLightboxItem.label ||
                copy.galleryAlt(project.title, lightboxIndex)
              }
              copy={copy}
            />

            {(currentLightboxItem.label || currentLightboxItem.caption) && (
              <div
                onClick={(event) => event.stopPropagation()}
                className="max-w-2xl rounded-card border border-line bg-surface/95 px-5 py-4 text-center"
              >
                {currentLightboxItem.label && (
                  <p className="text-sm font-semibold text-white">
                    {currentLightboxItem.label}
                  </p>
                )}
                {currentLightboxItem.caption && (
                  <p className="mt-1.5 text-sm text-[#a8a8a8] leading-relaxed">
                    {currentLightboxItem.caption}
                  </p>
                )}
              </div>
            )}
          </div>

          {lightboxItems.length > 1 && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showNextImage();
              }}
              aria-label={copy.nextImage}
              className="absolute right-3 md:right-6 z-10 inline-flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full border border-line bg-surface/90 text-white hover:border-accent hover:text-accent transition-colors"
            >
              <FaChevronRight className="w-4 h-4" />
            </button>
          )}

          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs tabular-nums tracking-[0.2em] text-muted">
            {lightboxIndex + 1} / {lightboxItems.length}
          </p>
        </div>
      )}
    </MainLayout>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: projects.map((project) => ({
      params: { slug: project.slug },
    })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<WorkDetailProps> = async ({
  params,
}) => {
  const slug = params?.slug as string;
  const project = getProject(slug);

  if (!project) {
    return { notFound: true };
  }

  return {
    props: {
      project,
      nextProject: getNextProject(slug) ?? null,
    },
  };
};

export default WorkDetail;
