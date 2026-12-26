import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FaArrowLeft, FaArrowRight, FaFilePdf } from "react-icons/fa6";
import { projects } from "@/data/projects";
import Reveal from "@/components/Reveal";

const Projects: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const scrollToIndex = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    const card = cards[index];
    if (!card || !cards[0]) return;
    track.scrollTo({ left: card.offsetLeft - cards[0].offsetLeft, behavior: "smooth" });
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    let closest = 0;
    let min = Infinity;
    const base = cards[0]?.offsetLeft ?? 0;
    cards.forEach((card, i) => {
      const diff = Math.abs(card.offsetLeft - base - track.scrollLeft);
      if (diff < min) {
        min = diff;
        closest = i;
      }
    });
    setActive(closest);
  };

  // Scroll vertikal di atas slider tetap menggulir halaman, bukan nyangkut di track.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        window.scrollTo({
          top: window.scrollY + e.deltaY,
          behavior: "instant" as ScrollBehavior,
        });
      }
    };
    track.addEventListener("wheel", onWheel, { passive: false });
    return () => track.removeEventListener("wheel", onWheel);
  }, []);

  const prev = () => scrollToIndex(Math.max(active - 1, 0));
  const next = () => scrollToIndex(Math.min(active + 1, projects.length - 1));

  const openWorksPdf = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    let lang = "en";
    try {
      const saved = window.localStorage.getItem("work-locale");
      if (saved === "id") lang = "id";
    } catch {
      // Ignore storage access errors.
    }
    window.open(
      `/work/print?lang=${lang}&auto=1`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="work"
      className="scroll-mt-24 max-w-6xl mx-auto px-6 pt-8 pb-20 md:pt-12 md:pb-24"
    >
      <Reveal className="mb-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-4">
              01 / Selected Work
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-semibold tracking-tight text-white">
              Projects I&apos;ve worked on
            </h2>
            <p className="mt-4 max-w-xl text-[#c7c7c7] leading-relaxed">
              Click a card to open the detail page for each project.
            </p>
          </div>

          {projects.length > 0 && (
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="/work/print?auto=1"
              target="_blank"
              rel="noopener noreferrer"
              onClick={openWorksPdf}
              aria-label="Download all works as a PDF"
              className="inline-flex items-center gap-2 rounded-pill border border-accent/60 bg-accent/10 px-4 py-2.5 text-xs font-semibold text-white hover:bg-accent hover:text-white transition-colors"
            >
              <FaFilePdf className="w-3.5 h-3.5" />
              Download PDF
            </a>
            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                disabled={active === 0}
                aria-label="Previous project"
                className="w-10 h-10 inline-flex items-center justify-center rounded-full border border-line text-white hover:border-accent hover:text-accent disabled:opacity-30 disabled:hover:border-line disabled:hover:text-white transition-colors"
              >
                <FaArrowLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={next}
                disabled={active === projects.length - 1}
                aria-label="Next project"
                className="w-10 h-10 inline-flex items-center justify-center rounded-full border border-line text-white hover:border-accent hover:text-accent disabled:opacity-30 disabled:hover:border-line disabled:hover:text-white transition-colors"
              >
                <FaArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          )}
        </div>
      </Reveal>

      {projects.length === 0 ? (
        <Reveal>
          <div className="rounded-card border border-dashed border-line bg-surface/50 px-6 py-16 text-center text-sm text-muted">
            New work is on the way. Check back soon.
          </div>
        </Reveal>
      ) : (
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="no-scrollbar flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-pl-6 scroll-pr-6 pb-2 -mx-6 px-6 scroll-smooth"
      >
        {projects.map((project, index) => (
          <Reveal
            key={project.slug}
            delay={index * 80}
            className="shrink-0 snap-start w-[85%] sm:w-[380px] flex"
          >
            <Link
              href={`/work/${project.slug}`}
              className="group w-full flex flex-col bg-surface border border-line rounded-card overflow-hidden hover:border-accent/60 transition-colors"
            >
            <div className="relative aspect-[16/10] overflow-hidden bg-charcoal">
              <img
                src={encodeURI(project.imgSrc)}
                alt={`${project.title} Preview`}
                loading="lazy"
                className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,.45) 0%, rgba(0,0,0,0) 60%)",
                }}
                aria-hidden="true"
              />
              <span className="absolute top-4 left-4 text-xs bg-black/60 border border-white/10 backdrop-blur px-3 py-1 rounded-pill text-white/90">
                {project.tag}
              </span>
            </div>

            <div className="p-5 flex items-start justify-between gap-4 flex-1">
              <div>
                <h3 className="font-heading text-lg font-semibold text-white">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-sm text-muted leading-relaxed">
                  {project.description}
                </p>
              </div>
              <span className="shrink-0 mt-1 inline-flex items-center gap-2 text-xs border border-line rounded-pill px-3 py-1.5 text-[#c7c7c7] group-hover:border-accent group-hover:text-accent transition-colors">
                View detail
                <FaArrowRight className="w-3 h-3" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
      )}
    </section>
  );
};

export default Projects;
