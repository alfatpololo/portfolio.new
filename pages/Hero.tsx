import React, { useRef } from "react";
import Reveal from "@/components/Reveal";

const headline = "Product Designer";

const pseudoRandom = (seed: number) => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

const Hero = () => {
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  let letterIndex = 0;

  const handleMove = (e: React.PointerEvent<HTMLHeadingElement>) => {
    if (e.pointerType === "touch") return;
    const radius = 110;
    letterRefs.current.forEach((el, i) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = cx - e.clientX;
      const dy = cy - e.clientY;
      const dist = Math.hypot(dx, dy);
      if (dist >= radius) {
        el.style.transform = "";
        return;
      }
      const force = (1 - dist / radius) * 34;
      const angle = Math.atan2(dy, dx);
      const jitterX = (pseudoRandom(i + 1) - 0.5) * 40;
      const jitterY = (pseudoRandom(i + 2) - 0.5) * 40;
      const rotate = (pseudoRandom(i + 3) - 0.5) * 50;
      el.style.transform = `translate(${Math.cos(angle) * force + jitterX}px, ${
        Math.sin(angle) * force + jitterY
      }px) rotate(${rotate}deg)`;
    });
  };

  const handleLeave = () => {
    letterRefs.current.forEach((el) => {
      if (el) el.style.transform = "";
    });
  };

  const renderLetters = (word: string) =>
    word.split("").map((ch) => {
      const i = letterIndex++;
      return (
        <span
          key={i}
          ref={(el) => {
            letterRefs.current[i] = el;
          }}
          className="inline-block will-change-transform transition-transform duration-500 ease-out"
        >
          {ch}
        </span>
      );
    });

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-ink text-white min-h-[60vh] md:min-h-[80vh] flex items-center pt-32 pb-12 md:pb-16"
    >
      {/* Latar: grid halus + aurora bergerak */}
      <div className="absolute inset-0 bg-grid opacity-70" aria-hidden="true" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div
          className="aurora-blob w-[80%] h-[90%] top-[-30%] left-[-15%] opacity-80"
          style={{
            background:
              "radial-gradient(closest-side, rgba(167,62,188,0.75), rgba(167,62,188,0))",
            animationDuration: "11s",
          }}
        />
        <div
          className="aurora-blob w-[65%] h-[75%] top-[-20%] right-[-15%] opacity-70"
          style={{
            background:
              "radial-gradient(closest-side, rgba(87,140,255,0.6), rgba(87,140,255,0))",
            animationDuration: "14s",
            animationDelay: "-4s",
            animationDirection: "alternate-reverse",
          }}
        />
        <div
          className="aurora-blob w-[60%] h-[65%] bottom-[-30%] left-[20%] opacity-70"
          style={{
            background:
              "radial-gradient(closest-side, rgba(214,60,180,0.6), rgba(214,60,180,0))",
            animationDuration: "13s",
            animationDelay: "-7s",
          }}
        />
      </div>
      <div
        className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-ink to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full px-6">
        <Reveal className="flex flex-wrap items-center gap-3 mb-8">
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
        </Reveal>

        <Reveal delay={120}>
          <h1
            className="font-heading font-semibold tracking-tight leading-[1.02]"
            onPointerMove={handleMove}
            onPointerLeave={handleLeave}
          >
            <span className="block sm:whitespace-nowrap text-[clamp(3rem,17vw,5rem)] sm:text-[clamp(2.75rem,9.8vw,7rem)]">
              {headline.split(" ").map((word, wi, words) => (
                <React.Fragment key={word}>
                  <span className="inline-block whitespace-nowrap">
                    {renderLetters(word)}
                  </span>
                  {wi < words.length - 1 && <span> </span>}
                </React.Fragment>
              ))}
              <span
                ref={(el) => {
                  letterRefs.current[letterIndex] = el;
                }}
                className="inline-block text-accent will-change-transform transition-transform duration-500 ease-out"
              >
                .
              </span>
            </span>
            <span className="block sm:whitespace-nowrap mt-4 text-muted font-medium text-[clamp(0.75rem,2.08vw,1.74rem)] leading-tight">
              <span className="text-accent font-semibold">
                5+ years experience
              </span>{" "}
              designing products that solve real problems for users.
            </span>
          </h1>
        </Reveal>
      </div>
    </section>
  );
};

export default Hero;
