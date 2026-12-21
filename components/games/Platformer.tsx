import React, { useCallback, useEffect, useRef, useState } from "react";

const W = 640;
const H = 360;
const GROUND = 306;
const LEVEL_W = 2400;
const PW = 22;
const PH = 28;
const GRAVITY = 0.55;
const MOVE = 3.3;
const JUMP = -10.2;

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}
interface Coin {
  x: number;
  y: number;
  taken: boolean;
}
interface Enemy {
  x: number;
  y: number;
  minX: number;
  maxX: number;
  dir: number;
  alive: boolean;
}
type Status = "idle" | "playing" | "won" | "over";

const PLATFORMS: Rect[] = [
  // ground segments (with two pits)
  { x: 0, y: GROUND, w: 620, h: 60 },
  { x: 740, y: GROUND, w: 560, h: 60 },
  { x: 1380, y: GROUND, w: 1020, h: 60 },
  // floating platforms
  { x: 250, y: 225, w: 100, h: 18 },
  { x: 430, y: 165, w: 100, h: 18 },
  { x: 820, y: 205, w: 120, h: 18 },
  { x: 1020, y: 150, w: 90, h: 18 },
  { x: 1530, y: 220, w: 110, h: 18 },
  { x: 1740, y: 165, w: 110, h: 18 },
  { x: 1980, y: 220, w: 90, h: 18 },
];

const makeCoins = (): Coin[] =>
  [
    { x: 180, y: GROUND - 30 },
    { x: 285, y: 195 },
    { x: 330, y: 195 },
    { x: 470, y: 135 },
    { x: 520, y: 135 },
    { x: 700, y: 240 },
    { x: 860, y: 175 },
    { x: 920, y: 175 },
    { x: 1050, y: 120 },
    { x: 1100, y: 120 },
    { x: 1320, y: 250 },
    { x: 1570, y: 190 },
    { x: 1620, y: 190 },
    { x: 1790, y: 135 },
    { x: 1840, y: 135 },
    { x: 2010, y: 190 },
    { x: 2130, y: GROUND - 30 },
  ].map((c) => ({ ...c, taken: false }));

const makeEnemies = (): Enemy[] => [
  { x: 480, y: GROUND - 22, minX: 380, maxX: 600, dir: 1, alive: true },
  { x: 950, y: GROUND - 22, minX: 770, maxX: 1260, dir: 1, alive: true },
  { x: 1600, y: GROUND - 22, minX: 1410, maxX: 1900, dir: -1, alive: true },
  { x: 2050, y: GROUND - 22, minX: 1950, maxX: 2230, dir: 1, alive: true },
];

const FLAG = { x: 2300, y: GROUND - 90 };

const overlaps = (
  ax: number,
  ay: number,
  aw: number,
  ah: number,
  b: Rect
) => ax < b.x + b.w && ax + aw > b.x && ay < b.y + b.h && ay + ah > b.y;

const Platformer: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef(0);
  const keysRef = useRef<Record<string, boolean>>({});
  const jumpPressedRef = useRef(false);
  const playerRef = useRef({ x: 40, y: GROUND - PH, vx: 0, vy: 0, onGround: false, face: 1 });
  const coinsRef = useRef<Coin[]>(makeCoins());
  const enemiesRef = useRef<Enemy[]>(makeEnemies());
  const camRef = useRef(0);
  const lastTimeRef = useRef(0);
  const scoreRef = useRef(0);
  const livesRef = useRef(3);
  const runningRef = useRef(false);
  const statusRef = useRef<Status>("idle");
  const invulnRef = useRef(0);
  const timeRef = useRef(0);

  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [status, setStatus] = useState<Status>("idle");

  const setPhase = (s: Status) => {
    statusRef.current = s;
    setStatus(s);
  };

  const draw = useCallback(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;

    // sky
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, "#17102b");
    sky.addColorStop(1, "#2c1a4d");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // parallax hills + clouds
    const cam = camRef.current;
    ctx.fillStyle = "rgba(167, 62, 188, 0.14)";
    for (let i = 0; i < 8; i++) {
      const hx = i * 380 - ((cam * 0.3) % 380) - 120;
      ctx.beginPath();
      ctx.arc(hx, GROUND + 30, 150, Math.PI, 0);
      ctx.fill();
    }
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    for (let i = 0; i < 6; i++) {
      const cx = i * 330 - ((cam * 0.5 + timeRef.current * 0.2) % 330) - 60;
      const cy = 45 + (i % 3) * 28;
      ctx.beginPath();
      ctx.arc(cx, cy, 20, 0, Math.PI * 2);
      ctx.arc(cx + 22, cy + 4, 26, 0, Math.PI * 2);
      ctx.arc(cx + 48, cy, 18, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.save();
    ctx.translate(-cam, 0);

    // platforms
    PLATFORMS.forEach((p) => {
      ctx.fillStyle = "#3b2a5c";
      ctx.fillRect(p.x, p.y, p.w, p.h);
      ctx.fillStyle = "#a73ebc";
      ctx.fillRect(p.x, p.y, p.w, 5);
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.fillRect(p.x + 6, p.y + 11, 10, 4);
      ctx.fillRect(p.x + p.w - 20, p.y + 11, 10, 4);
    });

    // coins
    coinsRef.current.forEach((c) => {
      if (c.taken) return;
      const bob = Math.sin(timeRef.current * 0.006 + c.x) * 3;
      ctx.fillStyle = "#ffcf4d";
      ctx.beginPath();
      ctx.arc(c.x, c.y + bob, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fff3c4";
      ctx.beginPath();
      ctx.arc(c.x - 2, c.y + bob - 2, 2.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // enemies
    enemiesRef.current.forEach((e) => {
      if (!e.alive) return;
      ctx.fillStyle = "#e0577a";
      ctx.beginPath();
      ctx.arc(e.x, e.y + 8, 12, Math.PI, 0);
      ctx.lineTo(e.x + 12, e.y + 22);
      ctx.lineTo(e.x - 12, e.y + 22);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(e.x - 7, e.y + 5, 5, 5);
      ctx.fillRect(e.x + 2, e.y + 5, 5, 5);
      ctx.fillStyle = "#1a1025";
      ctx.fillRect(e.x - 5 + (e.dir > 0 ? 2 : 0), e.y + 7, 2, 2);
      ctx.fillRect(e.x + 4 + (e.dir > 0 ? 2 : 0), e.y + 7, 2, 2);
    });

    // flag
    ctx.fillStyle = "#f4f1ea";
    ctx.fillRect(FLAG.x, FLAG.y, 4, 90);
    ctx.fillStyle = "#a73ebc";
    ctx.beginPath();
    ctx.moveTo(FLAG.x + 4, FLAG.y + 6);
    ctx.lineTo(FLAG.x + 42, FLAG.y + 20);
    ctx.lineTo(FLAG.x + 4, FLAG.y + 34);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(167,62,188,0.3)";
    ctx.fillRect(FLAG.x - 14, GROUND - 4, 32, 4);

    // player
    const pl = playerRef.current;
    const blink = invulnRef.current > 0 && Math.floor(timeRef.current / 80) % 2 === 0;
    if (!blink) {
      ctx.fillStyle = "#a73ebc";
      ctx.beginPath();
      ctx.roundRect(pl.x, pl.y + 6, PW, PH - 6, 6);
      ctx.fill();
      // visor / face
      ctx.fillStyle = "#f4f1ea";
      ctx.beginPath();
      ctx.roundRect(pl.x + 3, pl.y + 2, PW - 6, 13, 5);
      ctx.fill();
      ctx.fillStyle = "#1a1025";
      ctx.fillRect(pl.x + (pl.face > 0 ? 12 : 6), pl.y + 6, 4, 4);
      // legs
      ctx.fillStyle = "#f4f1ea";
      ctx.fillRect(pl.x + 3, pl.y + PH - 4, 7, 4);
      ctx.fillRect(pl.x + PW - 10, pl.y + PH - 4, 7, 4);
    }

    ctx.restore();
  }, []);

  const respawn = () => {
    const pl = playerRef.current;
    pl.x = 40;
    pl.y = GROUND - PH;
    pl.vx = 0;
    pl.vy = 0;
    camRef.current = 0;
    invulnRef.current = 90;
  };

  const loseLife = () => {
    if (invulnRef.current > 0) return;
    livesRef.current -= 1;
    setLives(livesRef.current);
    if (livesRef.current <= 0) {
      runningRef.current = false;
      setPhase("over");
      draw();
      return;
    }
    respawn();
  };

  const loop = useCallback(
    (t: number) => {
      if (!runningRef.current) return;
      const dt = Math.min(t - lastTimeRef.current, 50);
      lastTimeRef.current = t;
      const f = dt / 16.67;
      timeRef.current = t;
      if (invulnRef.current > 0) invulnRef.current -= f;

      const keys = keysRef.current;
      const pl = playerRef.current;

      // horizontal input
      pl.vx = 0;
      if (keys["ArrowLeft"] || keys["a"] || keys["A"]) {
        pl.vx = -MOVE;
        pl.face = -1;
      }
      if (keys["ArrowRight"] || keys["d"] || keys["D"]) {
        pl.vx = MOVE;
        pl.face = 1;
      }

      // jump
      if ((jumpPressedRef.current || keys[" "]) && pl.onGround) {
        pl.vy = JUMP;
        pl.onGround = false;
        jumpPressedRef.current = false;
        keys[" "] = false;
      }

      // move x + collide
      pl.x += pl.vx * f;
      if (pl.x < 0) pl.x = 0;
      if (pl.x + PW > LEVEL_W) pl.x = LEVEL_W - PW;
      for (const p of PLATFORMS) {
        if (overlaps(pl.x, pl.y, PW, PH, p)) {
          if (pl.vx > 0) pl.x = p.x - PW;
          else if (pl.vx < 0) pl.x = p.x + p.w;
        }
      }

      // gravity + move y + collide
      pl.vy = Math.min(pl.vy + GRAVITY * f, 14);
      pl.y += pl.vy * f;
      pl.onGround = false;
      for (const p of PLATFORMS) {
        if (overlaps(pl.x, pl.y, PW, PH, p)) {
          if (pl.vy >= 0) {
            pl.y = p.y - PH;
            pl.vy = 0;
            pl.onGround = true;
          } else {
            pl.y = p.y + p.h;
            pl.vy = 0;
          }
        }
      }

      // pit
      if (pl.y > H + 30) {
        loseLife();
        if (!runningRef.current) return;
      }

      // coins
      coinsRef.current.forEach((c) => {
        if (c.taken) return;
        if (
          pl.x < c.x + 10 &&
          pl.x + PW > c.x - 10 &&
          pl.y < c.y + 10 &&
          pl.y + PH > c.y - 10
        ) {
          c.taken = true;
          scoreRef.current += 10;
          setScore(scoreRef.current);
        }
      });

      // enemies
      enemiesRef.current.forEach((e) => {
        if (!e.alive) return;
        e.x += e.dir * 0.9 * f;
        if (e.x < e.minX) {
          e.x = e.minX;
          e.dir = 1;
        }
        if (e.x > e.maxX) {
          e.x = e.maxX;
          e.dir = -1;
        }
        const hit =
          pl.x + PW > e.x - 12 &&
          pl.x < e.x + 12 &&
          pl.y + PH > e.y &&
          pl.y < e.y + 22;
        if (hit) {
          if (pl.vy > 0 && pl.y + PH - pl.vy * f <= e.y + 10) {
            e.alive = false;
            pl.vy = -7;
            scoreRef.current += 50;
            setScore(scoreRef.current);
          } else {
            loseLife();
          }
        }
      });

      // goal
      if (pl.x + PW >= FLAG.x + 6) {
        runningRef.current = false;
        scoreRef.current += livesRef.current * 25;
        setScore(scoreRef.current);
        setPhase("won");
        draw();
        return;
      }

      // camera
      const target = Math.max(0, Math.min(pl.x - W * 0.36, LEVEL_W - W));
      camRef.current += (target - camRef.current) * Math.min(1, 0.12 * f);

      draw();
      if (runningRef.current) rafRef.current = requestAnimationFrame(loop);
    },
    [draw]
  );

  const start = () => {
    playerRef.current = { x: 40, y: GROUND - PH, vx: 0, vy: 0, onGround: false, face: 1 };
    coinsRef.current = makeCoins();
    enemiesRef.current = makeEnemies();
    camRef.current = 0;
    scoreRef.current = 0;
    livesRef.current = 3;
    invulnRef.current = 0;
    jumpPressedRef.current = false;
    setScore(0);
    setLives(3);
    setPhase("playing");
    runningRef.current = true;
    lastTimeRef.current = performance.now();
    timeRef.current = 0;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(loop);
  };

  useEffect(() => {
    draw();
    return () => cancelAnimationFrame(rafRef.current);
  }, [draw]);

  useEffect(() => {
    const keys = ["ArrowLeft", "ArrowRight", "ArrowUp", " ", "a", "d", "w", "A", "D", "W"];
    const down = (e: KeyboardEvent) => {
      if (!keys.includes(e.key)) return;
      e.preventDefault();
      if ((e.key === "ArrowUp" || e.key === "w" || e.key === "W" || e.key === " ") && !keysRef.current[e.key]) {
        jumpPressedRef.current = true;
      }
      keysRef.current[e.key] = true;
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

  const hold = (key: string, value: boolean, jump = false) => {
    keysRef.current[key] = value;
    if (jump && value) jumpPressedRef.current = true;
  };

  const touchBtn =
    "w-14 h-14 rounded-full border border-line bg-surface text-white text-xl font-semibold select-none touch-none active:bg-accent/30 flex items-center justify-center";

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full rounded-card overflow-hidden border border-line bg-charcoal">
        <canvas ref={canvasRef} width={W} height={H} className="w-full h-auto block" />
        {status !== "playing" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/70 backdrop-blur-sm px-4 text-center">
            {status === "won" && (
              <p className="text-sm text-muted">
                You reached the flag! · Score{" "}
                <span className="text-white font-semibold">{score}</span>
              </p>
            )}
            {status === "over" && (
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
              {status === "idle" ? "Start game" : "Play again"}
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

      <div className="mt-3 flex items-center justify-center gap-6 sm:hidden">
        <button
          type="button"
          aria-label="Move left"
          className={touchBtn}
          onPointerDown={() => hold("ArrowLeft", true)}
          onPointerUp={() => hold("ArrowLeft", false)}
          onPointerLeave={() => hold("ArrowLeft", false)}
          onPointerCancel={() => hold("ArrowLeft", false)}
        >
          ←
        </button>
        <button
          type="button"
          aria-label="Jump"
          className={touchBtn}
          onPointerDown={() => hold(" ", true, true)}
          onPointerUp={() => hold(" ", false)}
          onPointerLeave={() => hold(" ", false)}
          onPointerCancel={() => hold(" ", false)}
        >
          ↑
        </button>
        <button
          type="button"
          aria-label="Move right"
          className={touchBtn}
          onPointerDown={() => hold("ArrowRight", true)}
          onPointerUp={() => hold("ArrowRight", false)}
          onPointerLeave={() => hold("ArrowRight", false)}
          onPointerCancel={() => hold("ArrowRight", false)}
        >
          →
        </button>
      </div>

      <p className="mt-2 text-xs text-muted">
        Run with arrow keys / A D, jump with Space or W. Stomp enemies, collect coins, reach the flag.
      </p>
    </div>
  );
};

export default Platformer;
