import Hero from "@/pages/Hero";
import Projects from "@/pages/Project";
import { AboutSection } from "@/pages/About";
import { ContactSection } from "@/pages/Contact";
import MainLayout from "@/components/MainLayout";

const Home: React.FC = () => {
  return (
    <MainLayout>
      <Hero />
      <Projects />
      <AboutSection />
      <ContactSection />
    </MainLayout>
  );
};

export default Home;
