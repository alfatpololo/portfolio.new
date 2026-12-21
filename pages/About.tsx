import MainLayout from "@/components/MainLayout";
import Reveal from "@/components/Reveal";

const experience = [
  {
    company: "STT Nurul Fikri, Depok",
    role: "UI Craft 2026 Speaker",
    year: "2026",
  },
  {
    company: "Wistkey, Hongkong",
    role: "UI/UX Designer",
    year: "2026",
  },
  {
    company: "PT Technosoft Indo Prima",
    role: "Product Designer",
    year: "2025 - 2026",
  },
  {
    company: "Freelancer",
    role: "UI/UX Designer | Web Developer",
    year: "2021 - Present",
  },
  {
    company: "Clicknext. Co., Ltd",
    role: "Intern Web Designer",
    year: "2024",
  },
  {
    company: "Mayar",
    role: "Intern UI/UX Designer",
    year: "2023",
  },
  {
    company: "Mili",
    role: "Graphic Designer",
    year: "2021 - 2022",
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-line bg-charcoal"
    >
      <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-4">
            02 / About
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-semibold tracking-tight text-white">
            M Alfath Aditya
          </h2>
          <p className="mt-2 font-heading text-xl md:text-2xl text-muted">
            Product Designer
          </p>
        </Reveal>

        <Reveal delay={100}>
          <p className="mt-8 max-w-3xl text-base md:text-lg text-[#c7c7c7] leading-relaxed">
            User-oriented Product Designer with extensive experience in
            creating intuitive digital interfaces. I always aim to give users
            the best solution and experience, with a proven track record in
            developing wireframes, high-fidelity prototypes, and responsive
            websites using modern frameworks like React and Next.js. Skilled in
            bridging the gap between design and technology to enhance user
            satisfaction and business growth.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-muted mb-2">
            Experience
          </h3>
          <ul>
            {experience.map((item, index) => (
              <li key={`${item.company}-${item.year}`} className="border-t border-line">
                <Reveal delay={index * 60}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-5">
                    <div>
                      <p className="font-heading text-base md:text-lg font-medium text-white">
                        {item.company}
                      </p>
                      <p className="text-sm md:text-base text-muted mt-0.5">
                        {item.role}
                      </p>
                    </div>
                    <span className="text-sm text-muted whitespace-nowrap">
                      {item.year}
                    </span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
};

const About: React.FC = () => {
  return (
    <MainLayout>
      <AboutSection />
    </MainLayout>
  );
};

export default About;
