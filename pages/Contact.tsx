import MainLayout from "@/components/MainLayout";
import Reveal from "@/components/Reveal";
import { FaEnvelope, FaFileAlt, FaLinkedin } from "react-icons/fa";

const links = [
  {
    label: "Download CV",
    href: "/cv-muhammad-alfath-aditya.pdf",
    icon: FaFileAlt,
    download: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammadalfathaditya/",
    icon: FaLinkedin,
    download: false,
  },
];

export const ContactSection: React.FC = () => {
  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-line bg-ink"
    >
      <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-4">
            03 / Contact
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-semibold tracking-tight text-white max-w-2xl">
            Let&apos;s work together
          </h2>
          <p className="mt-5 max-w-xl text-[#c7c7c7] leading-relaxed">
            Open to Product Designer roles, or freelance projects. Send a
            message by email or reach out on LinkedIn.
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="mailto:alfat.pololo@gmail.com"
            className="inline-flex items-center gap-2 bg-accent text-white font-medium text-sm px-6 py-3.5 rounded-pill hover:bg-accent-dim transition-colors"
          >
            <FaEnvelope className="w-4 h-4" />
            Send email
          </a>
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              download={link.download || undefined}
              className="inline-flex items-center gap-2 border border-line text-white text-sm px-6 py-3.5 rounded-pill hover:border-accent hover:text-accent transition-colors"
            >
              <link.icon className="w-4 h-4" />
              {link.label}
            </a>
          ))}
        </Reveal>

        <Reveal className="mt-20 pt-6 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-muted">
          <span>© 2026 M Alfath Aditya</span>
          <span>Product Designer · Kemayoran, Jakarta Pusat</span>
        </Reveal>
      </div>
    </section>
  );
};

const Contact: React.FC = () => {
  return (
    <MainLayout>
      <ContactSection />
    </MainLayout>
  );
};

export default Contact;
