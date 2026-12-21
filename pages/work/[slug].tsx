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
  FaXmark,
} from "react-icons/fa6";
import MainLayout from "@/components/MainLayout";
import Reveal from "@/components/Reveal";
import {
  MilestoneImage,
  Project,
  getNextProject,
  getProject,
  projects,
} from "@/data/projects";

interface WorkDetailProps {
  project: Project;
  nextProject?: Project | null;
}

interface LightboxItem {
  src: string;
  label?: string;
  caption?: string;
}

interface GalleryProps {
  items: MilestoneImage[];
  projectTitle: string;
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
  onOpen: () => void;
}> = ({ src, alt, ariaLabel, onOpen }) => {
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
            Full view
          </span>
        )}
      </span>
    </button>
  );
};

const LightboxImage: React.FC<{
  src: string;
  alt: string;
}> = ({ src, alt }) => {
  const [tall, setTall] = useState(false);
  return (
    <div
      onClick={(event) => event.stopPropagation()}
      className={`flex w-full justify-center overflow-x-hidden rounded-card border border-line bg-surface ${
        tall ? "overflow-y-auto" : ""
      }`}
      style={{ maxHeight: "68vh" }}
    >
      <img
        src={imageUrl(src)}
        alt={alt}
        onLoad={(event) => setTall(isTallImage(event.currentTarget))}
        className={
          tall
            ? "block h-auto w-auto max-w-full"
            : "block h-auto w-auto max-w-full object-contain"
        }
        style={tall ? undefined : { maxHeight: "68vh" }}
      />
    </div>
  );
};

const MilestoneGallery: React.FC<GalleryProps> = ({
  items,
  projectTitle,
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
                alt={image.label || `${projectTitle} image ${index + 1}`}
                ariaLabel={`Open ${image.label} image ${index + 1} of ${count}`}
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
          {expanded ? "Collapse sequence" : `Show all ${count} frames`}
        </button>
      )}
    </div>
  );
};

const WorkDetail: React.FC<WorkDetailProps> = ({ project, nextProject }) => {
  const milestones = project?.milestones ?? [];
  const [activeMilestone, setActiveMilestone] = useState<string>(
    milestones[0]?.id ?? ""
  );
  const [lightbox, setLightbox] = useState<{
    items: LightboxItem[];
    index: number;
  } | null>(null);
  const touchStartX = useRef<number | null>(null);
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

  if (!project) {
    return (
      <MainLayout>
        <section className="bg-ink pt-32 pb-20 md:pb-28">
          <div className="max-w-5xl mx-auto px-6">
            <h1 className="font-heading text-3xl md:text-5xl font-semibold tracking-tight text-white">
              Project not found
            </h1>
            <Link
              href="/#work"
              className="mt-6 inline-flex items-center gap-2 text-sm text-accent hover:text-white transition-colors"
            >
              <FaArrowLeft className="w-3 h-3" />
              Back to work
            </Link>
          </div>
        </section>
      </MainLayout>
    );
  }

  const metaItems = [
    { label: "Role", value: project.meta.role },
    { label: "Platform", value: project.meta.platform },
    { label: "Year", value: project.meta.year },
    { label: "Team", value: project.meta.team },
    { label: "Status", value: project.meta.status },
  ];

  const summaryRows = [
    { label: "Problem", text: project.problem },
    { label: "Solution", text: project.solution },
    { label: "Result", text: project.result },
    { label: "Note", text: project.notes },
  ];

  const showcaseItems: LightboxItem[] = showcase.map((src) => {
    const meta = imageMeta.get(src);
    return { src, label: meta?.label, caption: meta?.caption };
  });

  return (
    <MainLayout>
      <section className="bg-ink pt-32 pb-20 md:pb-28">
        <div className="max-w-5xl mx-auto px-6">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-white transition-colors"
          >
            <FaArrowLeft className="w-3 h-3" />
            Back to work
          </Link>

          {/* Title */}
          <Reveal className="mt-8">
            <span className="inline-block text-xs border border-accent/40 text-accent bg-accent/10 px-3 py-1 rounded-pill">
              {project.tag}
            </span>
            <h1 className="mt-4 font-heading text-4xl md:text-6xl font-semibold tracking-tight text-white">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base md:text-lg text-[#c7c7c7] leading-relaxed">
              {project.description}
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
                Product Link
              </p>
              <div className="mt-1.5 text-sm md:text-base">
                {project.meta.productLink ? (
                  <a
                    href={project.meta.productLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-accent hover:text-white transition-colors"
                  >
                    Visit product
                    <FaArrowUpRightFromSquare className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-muted">Not published yet</span>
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
          <Reveal className="mt-16">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-5">
              Showcase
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
                        alt={meta?.label || `${project.title} Showcase`}
                        ariaLabel={
                          meta?.label
                            ? `Open ${meta.label}`
                            : `Open ${project.title} showcase image ${index + 1}`
                        }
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
          </Reveal>

          {/* Milestones */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-[220px_1fr] gap-10 md:gap-14">
            <aside className="md:sticky md:top-28 self-start">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-4">
                Milestones
              </p>
              <ol className="space-y-1 border-l border-line">
                {project.milestones.map((m, i) => (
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
              {project.milestones.map((m, i) => (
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
              Next project
            </p>
            <Link
              href={`/work/${nextProject.slug}`}
              className="group flex items-center justify-between gap-4 rounded-card border border-line bg-surface p-6 hover:border-accent/60 transition-colors"
            >
              <div>
                <p className="font-heading text-xl md:text-2xl font-semibold text-white">
                  {nextProject.title}
                </p>
                <p className="mt-1 text-sm text-muted">{nextProject.tag}</p>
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
          aria-label={`${project.title} image preview`}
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
            aria-label="Close gallery"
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
              aria-label="Previous image"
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
                `${project.title} image ${lightboxIndex + 1}`
              }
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
              aria-label="Next image"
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
