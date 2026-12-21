import { useEffect, useState } from "react";
import { useRouter } from "next/router";

const links = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const Header: React.FC = () => {
  const [active, setActive] = useState<string>("home");
  const router = useRouter();
  const isHome = router.pathname === "/";

  useEffect(() => {
    const sections = ["home", "work", "about", "contact"];

    const handleScroll = () => {
            if (window.location.pathname !== "/") return;
      let current = "home";
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          current = id;
        }
      });
        setActive(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
      <nav className="flex items-center gap-1 rounded-pill border border-line bg-[#101012]/80 backdrop-blur-md px-2 py-2 shadow-lg">
        <a
          href={isHome ? "#home" : "/"}
          className="px-4 py-2 text-sm font-medium text-white rounded-pill hover:bg-white/5 transition-colors"
        >
          Alfath
        </a>
        <span className="hidden sm:block w-px h-5 bg-line mx-1" />
        {links.map((link) => (
          <a
            key={link.id}
            href={isHome ? `#${link.id}` : `/#${link.id}`}
            className={`px-3 sm:px-4 py-2 text-xs sm:text-sm rounded-pill transition-colors ${
              isHome && active === link.id
                ? "bg-accent text-white font-medium"
                : "text-[#c7c7c7] hover:text-white"
            }`}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
};

export default Header;
