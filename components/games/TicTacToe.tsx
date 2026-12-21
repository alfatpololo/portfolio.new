import React, { useEffect, useState } from "react";

type Cell = "X" | "O" | null;

const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const getWinner = (cells: Cell[]): { winner: Cell; line: number[] } => {
  for (const line of LINES) {
    const [a, b, c] = line;
    if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) {
      return { winner: cells[a], line };
    }
  }
  return { winner: null, line: [] };
};

const emptyCells = (cells: Cell[]) =>
  cells.map((c, i) => (c === null ? i : -1)).filter((i) => i !== -1);

// Minimax: AI is "O" and wants to win; player is "X".
const minimax = (cells: Cell[], isAI: boolean): { score: number; move: number } => {
  const { winner } = getWinner(cells);
  if (winner === "O") return { score: 1, move: -1 };
  if (winner === "X") return { score: -1, move: -1 };
  const free = emptyCells(cells);
  if (free.length === 0) return { score: 0, move: -1 };

  let best = { score: isAI ? -Infinity : Infinity, move: free[0] };
  for (const i of free) {
    const next = [...cells];
    next[i] = isAI ? "O" : "X";
    const { score } = minimax(next, !isAI);
    if (isAI ? score > best.score : score < best.score) {
      best = { score, move: i };
    }
  }
  return best;
};

const bestMove = (cells: Cell[]): number => {
  const free = emptyCells(cells);
  if (free.length === 0) return -1;
  return minimax(cells, true).move;
};

const TicTacToe: React.FC = () => {
  const [cells, setCells] = useState<Cell[]>(Array(9).fill(null));
  const [turn, setTurn] = useState<"X" | "O">("X");

  const { winner, line } = getWinner(cells);
  const full = cells.every(Boolean);
  const done = !!winner || full;

  useEffect(() => {
    if (turn !== "O" || done) return;
    const timer = setTimeout(() => {
      const move = bestMove(cells);
      if (move < 0) return;
      const next = [...cells];
      next[move] = "O";
      setCells(next);
      setTurn("X");
    }, 400);
    return () => clearTimeout(timer);
  }, [turn, done, cells]);

  const play = (i: number) => {
    if (cells[i] || done || turn !== "X") return;
    const next = [...cells];
    next[i] = "X";
    setCells(next);
    setTurn("O");
  };

  const reset = () => {
    setCells(Array(9).fill(null));
    setTurn("X");
  };

  return (
    <div className="flex flex-col items-center">
      <p className="text-sm text-muted mb-4">
        {winner ? (
          <>
            <span className="text-white font-semibold">{winner}</span>{" "}
            {winner === "X" ? "wins! You beat the AI" : "wins. Try again"}
          </>
        ) : full ? (
          "Draw"
        ) : (
          <>
            Your turn <span className="text-accent font-semibold">(X)</span>
          </>
        )}
      </p>

      <div className="grid grid-cols-3 gap-2 w-full max-w-[300px]">
        {cells.map((cell, i) => {
          const isWin = line.includes(i);
          const disabled = !!cell || done || turn !== "X";
          return (
            <button
              key={i}
              type="button"
              onClick={() => play(i)}
              disabled={disabled}
              aria-label={`Cell ${i + 1}`}
              className={`aspect-square rounded-card border text-3xl font-heading font-semibold transition-colors ${
                isWin
                  ? "border-accent bg-accent/20 text-accent"
                  : "border-line bg-surface text-white enabled:hover:border-accent/60"
              } ${cell === "O" && !isWin ? "text-accent" : ""}`}
            >
              {cell}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={reset}
        className="mt-5 border border-line text-white text-sm px-5 py-2.5 rounded-pill hover:border-accent hover:text-accent transition-colors"
      >
        Reset board
      </button>
    </div>
  );
};

export default TicTacToe;
