import React, { ReactNode, useState } from 'react';
import Header from './Header';
import GamesModal from './GamesModal';

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const [gamesOpen, setGamesOpen] = useState(false);

  return (
    <div>
      <Header />
      <main>{children}</main>
      <div className="fixed bottom-5 right-5 md:bottom-7 md:right-7 z-50 flex items-center gap-2.5 md:gap-3">
        <a
          href="/cv-muhammad-alfath-aditya.pdf"
          download
          aria-label="Download CV"
          className="inline-flex items-center gap-2 rounded-pill border border-line bg-[#101012]/85 backdrop-blur-md text-white text-sm font-semibold px-4 py-3 shadow-lg hover:border-accent hover:text-accent transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <path d="M7 10l5 5 5-5" />
            <path d="M12 15V3" />
          </svg>
          <span className="hidden sm:inline">Download CV</span>
        </a>
        <button
          type="button"
          onClick={() => setGamesOpen(true)}
          aria-label="Are you boring? Just play game"
          className="inline-flex items-center gap-2 rounded-pill bg-accent text-white text-sm font-semibold px-5 py-3 shadow-lg shadow-accent/30 hover:brightness-110 transition"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
          Are you boring? Just play game
        </button>
      </div>
      <GamesModal open={gamesOpen} onClose={() => setGamesOpen(false)} />
    </div>
  );
};
export default MainLayout;
