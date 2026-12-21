import React, { useCallback, useEffect, useRef, useState } from "react";

const GRID = 20;
const CELL = 20;
const SIZE = GRID * CELL;

type Point = { x: number; y: number };

const randomFood = (snake: Point[]): Point => {
  for (;;) {
    const p = {
      x: Math.floor(Math.random() * GRID),
      y: Math.floor(Math.random() * GRID),
    };
    if (!snake.some((s) => s.x === p.x && s.y === p.y)) return p;
  }
};

const SnakeGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const snakeRef = useRef<Point[]>([{ x: 10, y: 10 }]);
  const dirRef = useRef<Point>({ x: 1, y: 0 });
  const nextDirRef = useRef<Point>({ x: 1, y: 0 });
  const foodRef = useRef<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [running, setRunning] = useState(false);
  const [over, setOver] = useState(false);

  const draw = useCallback(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#0c0c0c";
    ctx.fillRect(0, 0, SIZE, SIZE);

    // subtle grid
    ctx.strokeStyle = "rgba(255,255,255,0.04)";
    for (let i = 0; i <= GRID; i++) {
      ctx.beginPath();
      ctx.moveTo(i * CELL, 0);
      ctx.lineTo(i * CELL, SIZE);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * CELL);
      ctx.lineTo(SIZE, i * CELL);
      ctx.stroke();
    }

    // food
    ctx.fillStyle = "#578cff";
    ctx.beginPath();
    ctx.arc(
      foodRef.current.x * CELL + CELL / 2,
      foodRef.current.y * CELL + CELL / 2,
      CELL * 0.35,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // snake
    snakeRef.current.forEach((seg, i) => {
      ctx.fillStyle = i === 0 ? "#a73ebc" : "rgba(167,62,188,0.65)";
      ctx.beginPath();
      ctx.roundRect(
        seg.x * CELL + 1.5,
        seg.y * CELL + 1.5,
        CELL - 3,
        CELL - 3,
        4
      );
      ctx.fill();
    });
  }, []);

  const start = () => {
    snakeRef.current = [{ x: 10, y: 10 }];
    dirRef.current = { x: 1, y: 0 };
    nextDirRef.current = { x: 1, y: 0 };
    foodRef.current = randomFood(snakeRef.current);
    setScore(0);
    setOver(false);
    setRunning(true);
    draw();
  };

  useEffect(() => {
    draw();
  }, [draw]);

  useEffect(() => {
    if (!running) return;
    const tick = setInterval(() => {
      const snake = snakeRef.current;
      const dir = nextDirRef.current;
      dirRef.current = dir;
      const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

      if (
        head.x < 0 ||
        head.y < 0 ||
        head.x >= GRID ||
        head.y >= GRID ||
        snake.some((s) => s.x === head.x && s.y === head.y)
      ) {
        setRunning(false);
        setOver(true);
        return;
      }

      const newSnake = [head, ...snake];
      if (head.x === foodRef.current.x && head.y === foodRef.current.y) {
        foodRef.current = randomFood(newSnake);
        setScore((s) => s + 1);
      } else {
        newSnake.pop();
      }
      snakeRef.current = newSnake;
      draw();
    }, 110);
    return () => clearInterval(tick);
  }, [running, draw]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      const cur = dirRef.current;
      if (k === "arrowup" || k === "w") {
        if (cur.y !== 1) nextDirRef.current = { x: 0, y: -1 };
        e.preventDefault();
      } else if (k === "arrowdown" || k === "s") {
        if (cur.y !== -1) nextDirRef.current = { x: 0, y: 1 };
        e.preventDefault();
      } else if (k === "arrowleft" || k === "a") {
        if (cur.x !== 1) nextDirRef.current = { x: -1, y: 0 };
        e.preventDefault();
      } else if (k === "arrowright" || k === "d") {
        if (cur.x !== -1) nextDirRef.current = { x: 1, y: 0 };
        e.preventDefault();
      }
    };
    window.addEventListener("keydown", onKey, { passive: false });
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const turn = (x: number, y: number) => {
    const cur = dirRef.current;
    if ((x === 1 && cur.x === -1) || (x === -1 && cur.x === 1)) return;
    if ((y === 1 && cur.y === -1) || (y === -1 && cur.y === 1)) return;
    nextDirRef.current = { x, y };
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full max-w-[340px] aspect-square rounded-card overflow-hidden border border-line bg-charcoal">
        <canvas
          ref={canvasRef}
          width={SIZE}
          height={SIZE}
          className="w-full h-full block"
        />
        {(!running || over) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/70 backdrop-blur-sm">
            {over && (
              <p className="text-sm text-muted">
                Game over · Score <span className="text-white font-semibold">{score}</span>
              </p>
            )}
            <button
              type="button"
              onClick={start}
              className="bg-accent text-white text-sm font-medium px-5 py-2.5 rounded-pill hover:bg-accent-dim transition-colors"
            >
              {over ? "Play again" : "Start game"}
            </button>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center gap-3 text-sm text-muted">
        <span>
          Score <span className="text-white font-semibold">{score}</span>
        </span>
        <span className="text-line">·</span>
        <span className="hidden sm:inline">Use arrow keys / WASD</span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 w-40 sm:hidden">
        <span />
        <button
          type="button"
          aria-label="Up"
          onClick={() => turn(0, -1)}
          className="h-11 rounded-card border border-line bg-surface text-white"
        >
          ↑
        </button>
        <span />
        <button
          type="button"
          aria-label="Left"
          onClick={() => turn(-1, 0)}
          className="h-11 rounded-card border border-line bg-surface text-white"
        >
          ←
        </button>
        <button
          type="button"
          aria-label="Down"
          onClick={() => turn(0, 1)}
          className="h-11 rounded-card border border-line bg-surface text-white"
        >
          ↓
        </button>
        <button
          type="button"
          aria-label="Right"
          onClick={() => turn(1, 0)}
          className="h-11 rounded-card border border-line bg-surface text-white"
        >
          →
        </button>
      </div>
    </div>
  );
};

export default SnakeGame;
