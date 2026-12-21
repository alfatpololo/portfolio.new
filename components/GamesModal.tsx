import React, { useEffect } from "react";
import SnakeGame from "@/components/games/SnakeGame";
import TicTacToe from "@/components/games/TicTacToe";
import SpaceshipWar from "@/components/games/SpaceshipWar";
import Platformer from "@/components/games/Platformer";

const games = [
  {
    title: "Snake",
    tag: "Classic",
    desc: "Eat the food, grow longer, don't hit the walls or yourself.",
    Component: SnakeGame,
  },
  {
    title: "Tic Tac Toe",
    tag: "vs AI",
    desc: "You are X. Beat the AI to get three in a row first.",
    Component: TicTacToe,
  },
  {
    title: "Spaceship War",
    tag: "Arcade",
    desc: "Fly your ship, dodge and blast enemies before they reach you.",
    Component: SpaceshipWar,
  },
  {
    title: "Pixel Hop",
    tag: "Platformer",
    desc: "Run and jump across pits, stomp enemies, grab coins, and reach the flag.",
    Component: Platformer,
  },
];

interface GamesModalProps {
  open: boolean;
  onClose: () => void;
}

const GamesModal: React.FC<GamesModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start md:items-center justify-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Mini games"
    >
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-7xl max-h-[90vh] overflow-y-auto no-scrollbar rounded-card border border-line bg-ink p-5 md:p-8 shadow-2xl">
        <div className="flex items-start justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-3">
              Playground
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-semibold tracking-tight text-white">
              Mini games
            </h2>
            <p className="mt-3 max-w-xl text-sm md:text-base text-[#c7c7c7] leading-relaxed">
              A few small games I built for fun. Pick one and play.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close games"
            className="shrink-0 w-10 h-10 inline-flex items-center justify-center rounded-pill border border-line text-white hover:border-accent hover:text-accent transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6L6 18" />
              <path d="M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {games.map((game) => (
            <div
              key={game.title}
              className="h-full flex flex-col rounded-card border border-line bg-surface p-5"
            >
              <div className="flex items-center justify-between gap-3 mb-1">
                <h3 className="font-heading text-xl font-semibold text-white">
                  {game.title}
                </h3>
                <span className="text-xs border border-line rounded-pill px-3 py-1 text-muted">
                  {game.tag}
                </span>
              </div>
              <p className="text-sm text-muted leading-relaxed mb-6">
                {game.desc}
              </p>
              <div className="mt-auto">
                <game.Component />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GamesModal;
