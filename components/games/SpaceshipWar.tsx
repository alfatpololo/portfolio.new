import React, { useCallback, useEffect, useRef, useState } from "react";

const W = 360;
const H = 480;

interface Bullet {
  x: number;
  y: number;
  vy: number;
}
interface Enemy {
  x: number;
  y: number;
  vy: number;
  size: number;
  hp: number;
}
interface Star {
  x: number;
  y: number;
  speed: number;
}

const SpaceshipWar: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const keysRef = useRef<Record<string, boolean>>({});
  const shipRef = useRef({ x: W / 2, y: H - 40 });
  const bulletsRef = useRef<Bullet[]>([]);
  const enemiesRef = useRef<Enemy[]>([]);
  const starsRef = useRef<Star[]>(
    Array.from({ length: 60 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      speed: 0.4 + Math.random() * 1.4,
    }))
  );
  const lastShotRef = useRef(0);
  const lastSpawnRef = useRef(0);
  const lastTimeRef = useRef(0);
  const scoreRef = useRef(0);
  const livesRef = useRef(3);
  const runningRef = useRef(false);

  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [running, setRunning] = useState(false);
  const [over, setOver] = useState(false);

  const draw = useCallback(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#0c0c0c";
    ctx.fillRect(0, 0, W, H);

    // stars
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    starsRef.current.forEach((s) => {
      ctx.fillRect(s.x, s.y, 1.5, 1.5);
    });

    // enemies
    enemiesRef.current.forEach((e) => {
      ctx.fillStyle = "#578cff";
      ctx.beginPath();
      ctx.moveTo(e.x, e.y + e.size);
      ctx.lineTo(e.x - e.size, e.y - e.size * 0.6);
      ctx.lineTo(e.x + e.size, e.y - e.size * 0.6);
      ctx.closePath();
      ctx.fill();
    });

    // bullets
    ctx.fillStyle = "#ffffff";
    bulletsRef.current.forEach((b) => {
      ctx.fillRect(b.x - 1.5, b.y - 8, 3, 10);
    });

    // ship
    const ship = shipRef.current;
    ctx.fillStyle = "#a73ebc";
    ctx.beginPath();
    ctx.moveTo(ship.x, ship.y - 18);
    ctx.lineTo(ship.x - 14, ship.y + 14);
    ctx.lineTo(ship.x, ship.y + 7);
    ctx.lineTo(ship.x + 14, ship.y + 14);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(ship.x, ship.y - 2, 3, 0, Math.PI * 2);
    ctx.fill();
  }, []);

  const loop = useCallback(
    (t: number) => {
      if (!runningRef.current) return;
      const dt = Math.min(t - lastTimeRef.current, 50);
      lastTimeRef.current = t;

      // stars
      starsRef.current.forEach((s) => {
        s.y += (s.speed * dt) / 16;
        if (s.y > H) {
          s.y = 0;
          s.x = Math.random() * W;
        }
      });

      // input move
      const keys = keysRef.current;
      const speed = 0.22 * dt;
      if (keys["ArrowLeft"] || keys["a"]) shipRef.current.x -= speed;
      if (keys["ArrowRight"] || keys["d"]) shipRef.current.x += speed;
      shipRef.current.x = Math.max(
        18,
        Math.min(W - 18, shipRef.current.x)
      );

      // shooting (auto + space faster)
      const shootDelay = keys[" "] ? 110 : 260;
      if (t - lastShotRef.current > shootDelay) {
        bulletsRef.current.push({
          x: shipRef.current.x,
          y: shipRef.current.y - 18,
          vy: -0.55 * dt,
        });
        lastShotRef.current = t;
      }

      // spawn enemies
      if (t - lastSpawnRef.current > 700) {
        const size = 10 + Math.random() * 8;
        enemiesRef.current.push({
          x: 20 + Math.random() * (W - 40),
          y: -20,
          vy: (0.06 + Math.random() * 0.08) * dt,
          size,
          hp: size > 14 ? 2 : 1,
        });
        lastSpawnRef.current = t;
      }

      // move bullets
      bulletsRef.current.forEach((b) => {
        b.y += b.vy;
      });
      bulletsRef.current = bulletsRef.current.filter((b) => b.y > -10);

      // move enemies + collision with ship
      enemiesRef.current.forEach((e) => {
        e.y += e.vy;
      });

      // bullet vs enemy
      const remainingBullets: Bullet[] = [];
      bulletsRef.current.forEach((b) => {
        let hit = false;
        for (let i = 0; i < enemiesRef.current.length; i++) {
          const e = enemiesRef.current[i];
          if (
            Math.abs(b.x - e.x) < e.size + 2 &&
            Math.abs(b.y - e.y) < e.size + 8
          ) {
            e.hp -= 1;
            hit = true;
            if (e.hp <= 0) {
              enemiesRef.current.splice(i, 1);
              scoreRef.current += 1;
              setScore(scoreRef.current);
            }
            break;
          }
        }
        if (!hit) remainingBullets.push(b);
      });
      bulletsRef.current = remainingBullets;

      // enemy reaches bottom or hits ship
      const ship = shipRef.current;
      enemiesRef.current = enemiesRef.current.filter((e) => {
        const hitsShip =
          Math.abs(e.x - ship.x) < e.size + 14 &&
          Math.abs(e.y - ship.y) < e.size + 14;
        if (hitsShip) {
          livesRef.current -= 1;
          setLives(livesRef.current);
          if (livesRef.current <= 0) {
            runningRef.current = false;
            setRunning(false);
            setOver(true);
          }
          return false;
        }
        if (e.y > H + 20) {
          livesRef.current -= 1;
          setLives(livesRef.current);
          if (livesRef.current <= 0) {
            runningRef.current = false;
            setRunning(false);
            setOver(true);
          }
          return false;
        }
        return true;
      });

      draw();
      if (runningRef.current) rafRef.current = requestAnimationFrame(loop);
    },
    [draw]
  );

  const start = () => {
    shipRef.current = { x: W / 2, y: H - 40 };
    bulletsRef.current = [];
    enemiesRef.current = [];
    scoreRef.current = 0;
    livesRef.current = 3;
    setScore(0);
    setLives(3);
    setOver(false);
    setRunning(true);
    runningRef.current = true;
    lastTimeRef.current = performance.now();
    lastShotRef.current = 0;
    lastSpawnRef.current = 0;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(loop);
  };

  useEffect(() => {
    draw();
    return () => cancelAnimationFrame(rafRef.current);
  }, [draw]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (
        ["ArrowLeft", "ArrowRight", " ", "a", "d"].includes(e.key)
      ) {
        e.preventDefault();
        keysRef.current[e.key] = true;
      }
    };
    const up = (e: KeyboardEvent) => {
      keysRef.current[e.key] = false;
    };
    window.addEventListener("keydown", down, { passive: false });
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  const handlePointer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * W;
    shipRef.current.x = Math.max(18, Math.min(W - 18, x));
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full max-w-[340px] aspect-[3/4] rounded-card overflow-hidden border border-line bg-charcoal">
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          onPointerMove={handlePointer}
          className="w-full h-full block touch-none cursor-crosshair"
        />
        {(!running || over) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/70 backdrop-blur-sm">
            {over && (
              <p className="text-sm text-muted">
                Game over · Score{" "}
                <span className="text-white font-semibold">{score}</span>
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

      <div className="mt-4 flex items-center gap-4 text-sm text-muted">
        <span>
          Score <span className="text-white font-semibold">{score}</span>
        </span>
        <span className="text-line">·</span>
        <span>
          Lives{" "}
          <span className="text-accent font-semibold">
            {"♥".repeat(Math.max(lives, 0)) || "—"}
          </span>
        </span>
      </div>
      <p className="mt-2 text-xs text-muted">
        Move with mouse / arrow keys. Shoots automatically.
      </p>
    </div>
  );
};

export default SpaceshipWar;
