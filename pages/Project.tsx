import React from "react";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

interface Project {
  id: number;
  title: string;
  tag: string;
  description: string;
  imgSrc: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "MKASIR",
    tag: "Landing Page · Mobile App",
    description:
      "Landing page aplikasi manajemen kasir MKASIR, lengkap dengan tautan Google Play dan App Store.",
    imgSrc: "/mkasir landing page.png",
  },
  {
    id: 2,
    title: "Disiplinku",
    tag: "SaaS Landing Page",
    description:
      "Landing page SaaS untuk manajemen presensi dan HR perusahaan, dengan tampilan dashboard dan mobile.",
    imgSrc: "/disiplinku.png",
  },
  {
    id: 3,
    title: "Eldoria",
    tag: "UI/UX Design",
    description:
      "Halaman promo game multi-platform RPG Eldoria: Legacy of the Ancients, dari hero sampai galeri.",
    imgSrc: "/Eldoria.png",
  },
  {
    id: 4,
    title: "Podsphere",
    tag: "Web Design",
    description:
      "Website streaming podcast dengan pemutar audio, halaman library, dan konten unggulan.",
    imgSrc: "/Podsphere.png",
  },
  {
    id: 5,
    title: "Crypnative",
    tag: "Web Design",
    description:
      "Landing page editor gambar online berbasis AI dengan bagian fitur dan alur kerja.",
    imgSrc: "/Crypnative.png",
  },
  {
    id: 6,
    title: "Bitreon",
    tag: "Web Design",
    description:
      "Landing page teknologi AI untuk rendering dan simulasi, bergaya gelap dengan aksen neon.",
    imgSrc: "/Bitreon.png",
  },
];

const Projects: React.FC = () => {
  return (
    <section
      id="work"
      className="scroll-mt-24 max-w-6xl mx-auto px-6 py-20 md:py-28"
    >
      <div className="mb-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-4">
          01 / Selected Work
        </p>
        <h2 className="font-heading text-3xl md:text-5xl font-semibold tracking-tight text-white">
          Projects I&apos;ve worked on
        </h2>
        <p className="mt-4 max-w-xl text-[#c7c7c7] leading-relaxed">
          Klik kartu untuk melihat preview tiap project.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <a
            key={project.id}
            href={encodeURI(project.imgSrc)}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col bg-surface border border-line rounded-card overflow-hidden hover:border-accent/60 transition-colors"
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
                Lihat
                <FaArrowUpRightFromSquare className="w-3 h-3" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Projects;
