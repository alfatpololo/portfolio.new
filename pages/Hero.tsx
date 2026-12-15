import { FaArrowRight } from "react-icons/fa";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-ink text-white min-h-[92vh] flex items-center pt-32 pb-24"
    >
      {/* Latar: grid halus + cahaya hijau lembut */}
      <div className="absolute inset-0 bg-grid opacity-70" aria-hidden="true" />
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full blur-3xl pointer-events-none"
        style={{
          background:
            "radial-gradient(closest-side, rgba(74,222,128,0.16), rgba(74,222,128,0))",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-ink to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-5xl mx-auto w-full px-6 animate-fade-up">
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <span className="text-sm bg-surface border border-line text-white/90 px-4 py-1.5 rounded-pill">
            M Alfath Aditya
          </span>
          <span className="flex items-center gap-2 text-sm bg-surface border border-line text-white/90 px-4 py-1.5 rounded-pill">
            <span className="relative flex items-center justify-center">
              <span className="w-2.5 h-2.5 bg-accent rounded-full absolute" />
              <span className="w-2.5 h-2.5 bg-accent rounded-full animate-ping absolute" />
            </span>
            Available for roles
          </span>
        </div>

        <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.05] max-w-3xl">
          UI/UX Engineer<span className="text-accent">.</span>
          <span className="block text-muted font-medium text-2xl sm:text-3xl md:text-4xl mt-5 leading-snug">
            Skilled in transforming designs into responsive and accessible code.
          </span>
        </h1>

        <p className="mt-7 max-w-xl text-base md:text-lg text-[#c7c7c7] leading-relaxed">
          Detail-oriented UI/UX Engineer and Designer with experience in
          creating intuitive digital interfaces, wireframes, high-fidelity
          prototypes, and responsive websites with React and Next.js.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="inline-flex items-center gap-2 bg-accent text-black font-medium text-sm px-6 py-3.5 rounded-pill hover:bg-accent-dim transition-colors"
          >
            View my work
            <FaArrowRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border border-line text-white text-sm px-6 py-3.5 rounded-pill hover:border-accent hover:text-accent transition-colors"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
