"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  BALL_R,
  BOARD_HALF_W,
  BOARD_Y0,
  BOARD_Y1,
  BOARD_Z,
  CONTEST_IDS,
  RELEASE_Y,
  RIM_R,
  RIM_Y,
  RIM_Z,
  SPOTS,
  fly,
  releaseFor,
  spotById,
  type Flight,
  type Result,
  type Spot,
} from "./shotPhysics";
import { useI18n } from "@/lib/i18n/client";

type Mode = "court" | "contest" | "pickup";

type Stats = {
  makes: number;
  misses: number;
  streak: number;
  bestStreak: number;
  bestScore: number;
};

type Play = {
  samples: { x: number; y: number; z: number }[];
  result: Result;
  scored: boolean;
  t0: number;
  points: number;
  done: boolean;
};

type Cam = {
  fx: number; fy: number; fz: number;
  rx: number; ry: number; rz: number;
  ux: number; uy: number; uz: number;
};

type Proj = { x: number; y: number; s: number };

const STORAGE_KEY = "madina-play-stats-v2";
const DEG = Math.PI / 180;
const CAM_POS = { x: 0, y: 5.35, z: 17.2 };
const LOOK = { x: 0, y: 1.55, z: 2.4 };

const emptyStats = (): Stats => ({
  makes: 0,
  misses: 0,
  streak: 0,
  bestStreak: 0,
  bestScore: 0,
});

function loadStats(): Stats {
  if (typeof window === "undefined") return emptyStats();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyStats();
    return { ...emptyStats(), ...JSON.parse(raw) };
  } catch {
    return emptyStats();
  }
}

function saveStats(stats: Stats) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch {
    /* ignore */
  }
}

function camera(): Cam {
  let fx = LOOK.x - CAM_POS.x;
  let fy = LOOK.y - CAM_POS.y;
  let fz = LOOK.z - CAM_POS.z;
  const fl = Math.hypot(fx, fy, fz) || 1;
  fx /= fl;
  fy /= fl;
  fz /= fl;
  let rx = -fz;
  let ry = 0;
  let rz = fx;
  const rl = Math.hypot(rx, ry, rz) || 1;
  rx /= rl;
  ry /= rl;
  rz /= rl;
  const ux = ry * fz - rz * fy;
  const uy = rz * fx - rx * fz;
  const uz = rx * fy - ry * fx;
  return { fx, fy, fz, rx, ry, rz, ux, uy, uz };
}

function project(x: number, y: number, z: number, w: number, h: number, cam: Cam): Proj | null {
  const dx = x - CAM_POS.x;
  const dy = y - CAM_POS.y;
  const dz = z - CAM_POS.z;
  const cx = dx * cam.rx + dy * cam.ry + dz * cam.rz;
  const cy = dx * cam.ux + dy * cam.uy + dz * cam.uz;
  const cz = dx * cam.fx + dy * cam.fy + dz * cam.fz;
  if (cz < 0.25) return null;
  const focal = 1.28;
  const sx = (cx / cz) * focal;
  const sy = (cy / cz) * focal;
  const unit = h * 0.78;
  return { x: w * 0.5 + sx * unit, y: h * 0.62 - sy * unit, s: (unit * focal) / cz };
}

function fillPoly(
  ctx: CanvasRenderingContext2D,
  pts: { x: number; y: number; z: number }[],
  w: number,
  h: number,
  cam: Cam,
  color: string,
) {
  ctx.beginPath();
  for (let i = 0; i < pts.length; i++) {
    const q = project(pts[i].x, pts[i].y, pts[i].z, w, h, cam);
    if (!q) return;
    if (i === 0) ctx.moveTo(q.x, q.y);
    else ctx.lineTo(q.x, q.y);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function strokeFloor(
  ctx: CanvasRenderingContext2D,
  pts: { x: number; z: number }[],
  w: number,
  h: number,
  cam: Cam,
  widthM: number,
  color = "rgba(255,255,255,0.94)",
) {
  ctx.beginPath();
  let mid: Proj | null = null;
  let started = false;
  for (const p of pts) {
    const q = project(p.x, 0.025, p.z, w, h, cam);
    if (!q) continue;
    mid = q;
    if (!started) {
      ctx.moveTo(q.x, q.y);
      started = true;
    } else ctx.lineTo(q.x, q.y);
  }
  if (!mid) return;
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.4, widthM * mid.s);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.stroke();
}

function arcPts(cx: number, cz: number, r: number, a0: number, a1: number, n: number) {
  const pts: { x: number; z: number }[] = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n;
    pts.push({ x: cx + Math.sin(a) * r, z: cz + Math.cos(a) * r });
  }
  return pts;
}

function drawStatic(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const cam = camera();
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, "#7eafd0");
  sky.addColorStop(0.42, "#d5e4ef");
  sky.addColorStop(1, "#c9b89a");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  fillPoly(
    ctx,
    [
      { x: -12, y: 0, z: -2.4 },
      { x: 12, y: 0, z: -2.4 },
      { x: 12, y: 2.5, z: -2.4 },
      { x: -12, y: 2.5, z: -2.4 },
    ],
    w, h, cam, "#ddd6c8",
  );

  fillPoly(
    ctx,
    [
      { x: -10.2, y: 0, z: -0.8 },
      { x: 10.2, y: 0, z: -0.8 },
      { x: 10.2, y: 0, z: 15.2 },
      { x: -10.2, y: 0, z: 15.2 },
    ],
    w, h, cam, "#e6dece",
  );
  fillPoly(
    ctx,
    [
      { x: -8.7, y: 0.01, z: -0.45 },
      { x: 8.7, y: 0.01, z: -0.45 },
      { x: 8.7, y: 0.01, z: 14.6 },
      { x: -8.7, y: 0.01, z: 14.6 },
    ],
    w, h, cam, "#c4453c",
  );
  fillPoly(
    ctx,
    [
      { x: -7.5, y: 0.02, z: 0 },
      { x: 7.5, y: 0.02, z: 0 },
      { x: 7.5, y: 0.02, z: 14 },
      { x: -7.5, y: 0.02, z: 14 },
    ],
    w, h, cam, "#e4c85a",
  );
  fillPoly(
    ctx,
    [
      { x: -2.45, y: 0.03, z: 0 },
      { x: 2.45, y: 0.03, z: 0 },
      { x: 2.45, y: 0.03, z: 5.8 },
      { x: -2.45, y: 0.03, z: 5.8 },
    ],
    w, h, cam, "#2c5fbe",
  );

  const boundary = [
    { x: -7.5, z: 0 },
    { x: 7.5, z: 0 },
    { x: 7.5, z: 14 },
    { x: -7.5, z: 14 },
    { x: -7.5, z: 0 },
  ];
  strokeFloor(ctx, boundary, w, h, cam, 0.05);
  strokeFloor(
    ctx,
    [
      { x: -2.45, z: 0 },
      { x: -2.45, z: 5.8 },
      { x: 2.45, z: 5.8 },
      { x: 2.45, z: 0 },
    ],
    w, h, cam, 0.05,
  );
  strokeFloor(ctx, arcPts(0, 5.8, 1.8, -Math.PI * 0.5, Math.PI * 0.5, 28), w, h, cam, 0.05);
  strokeFloor(ctx, arcPts(0, RIM_Z, 1.25, -1.15, 1.15, 18), w, h, cam, 0.045);
  strokeFloor(ctx, arcPts(0, RIM_Z, 6.75, -1.05, 1.05, 36), w, h, cam, 0.05);

  const pole = project(-3.15, 0, 0.2, w, h, cam);
  const poleTop = project(-3.15, 3.35, 0.2, w, h, cam);
  const arm = project(0, 3.45, BOARD_Z, w, h, cam);
  if (pole && poleTop && arm) {
    ctx.strokeStyle = "#1a2330";
    ctx.lineWidth = Math.max(4, 0.12 * poleTop.s);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(pole.x, pole.y);
    ctx.lineTo(poleTop.x, poleTop.y);
    ctx.lineTo(arm.x, arm.y);
    ctx.stroke();
  }

  const board = [
    project(-BOARD_HALF_W, BOARD_Y0, BOARD_Z, w, h, cam),
    project(BOARD_HALF_W, BOARD_Y0, BOARD_Z, w, h, cam),
    project(BOARD_HALF_W, BOARD_Y1, BOARD_Z, w, h, cam),
    project(-BOARD_HALF_W, BOARD_Y1, BOARD_Z, w, h, cam),
  ];
  if (board.every(Boolean)) {
    ctx.beginPath();
    board.forEach((q, i) => (i === 0 ? ctx.moveTo(q!.x, q!.y) : ctx.lineTo(q!.x, q!.y)));
    ctx.closePath();
    ctx.fillStyle = "rgba(214, 232, 242, 0.38)";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.95)";
    ctx.lineWidth = Math.max(2, 0.035 * board[2]!.s);
    ctx.stroke();
    const sq = [
      project(-0.3, 3.05, BOARD_Z + 0.01, w, h, cam),
      project(0.3, 3.05, BOARD_Z + 0.01, w, h, cam),
      project(0.3, 3.5, BOARD_Z + 0.01, w, h, cam),
      project(-0.3, 3.5, BOARD_Z + 0.01, w, h, cam),
    ];
    if (sq.every(Boolean)) {
      ctx.beginPath();
      sq.forEach((q, i) => (i === 0 ? ctx.moveTo(q!.x, q!.y) : ctx.lineTo(q!.x, q!.y)));
      ctx.closePath();
      ctx.strokeStyle = "rgba(255,255,255,0.85)";
      ctx.lineWidth = Math.max(1.2, 0.02 * sq[2]!.s);
      ctx.stroke();
    }
  }

  strokeRing(ctx, w, h, cam, RIM_Y, RIM_R, "#e85d04", 0.02);

  for (const x of [-8.9, 8.9]) {
    const a = project(x, 0, 5.5, w, h, cam);
    const b = project(x, 7.2, 5.5, w, h, cam);
    if (!a || !b) continue;
    ctx.strokeStyle = "#2a2e33";
    ctx.lineWidth = Math.max(2, 0.08 * b.s);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
    ctx.fillStyle = "#f4f0e6";
    ctx.fillRect(b.x - 7, b.y - 3, 14, 5);
  }
}

function strokeRing(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  cam: Cam,
  y: number,
  radius: number,
  color: string,
  thick: number,
) {
  ctx.beginPath();
  let width = 3;
  for (let i = 0; i <= 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    const q = project(Math.cos(a) * radius, y, RIM_Z + Math.sin(a) * radius, w, h, cam);
    if (!q) continue;
    width = Math.max(2.5, thick * q.s);
    if (i === 0) ctx.moveTo(q.x, q.y);
    else ctx.lineTo(q.x, q.y);
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

function drawNet(ctx: CanvasRenderingContext2D, w: number, h: number, cam: Cam, sway: number) {
  const n = 12;
  ctx.strokeStyle = "rgba(255,255,255,0.72)";
  ctx.lineWidth = 1;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const top = project(Math.cos(a) * RIM_R, RIM_Y, RIM_Z + Math.sin(a) * RIM_R, w, h, cam);
    const bot = project(
      Math.cos(a + sway) * 0.11,
      RIM_Y - 0.42,
      RIM_Z + Math.sin(a + sway) * 0.11,
      w, h, cam,
    );
    if (!top || !bot) continue;
    ctx.beginPath();
    ctx.moveTo(top.x, top.y);
    ctx.lineTo(bot.x, bot.y);
    ctx.stroke();
  }
}

function drawFigure(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  cam: Cam,
  x: number,
  z: number,
  shirt: string,
  shorts: string,
) {
  const head = project(x, 1.68, z, w, h, cam);
  const neck = project(x, 1.48, z, w, h, cam);
  const hip = project(x, 0.92, z, w, h, cam);
  const footL = project(x - 0.14, 0, z, w, h, cam);
  const footR = project(x + 0.14, 0, z + 0.06, w, h, cam);
  if (!head || !neck || !hip || !footL || !footR) return;
  ctx.lineCap = "round";
  ctx.strokeStyle = shorts;
  ctx.lineWidth = Math.max(3, 0.09 * hip.s);
  ctx.beginPath();
  ctx.moveTo(hip.x, hip.y);
  ctx.lineTo(footL.x, footL.y);
  ctx.moveTo(hip.x, hip.y);
  ctx.lineTo(footR.x, footR.y);
  ctx.stroke();
  ctx.strokeStyle = shirt;
  ctx.lineWidth = Math.max(4, 0.16 * neck.s);
  ctx.beginPath();
  ctx.moveTo(neck.x, neck.y);
  ctx.lineTo(hip.x, hip.y);
  ctx.stroke();
  ctx.fillStyle = "#e6c2a2";
  ctx.beginPath();
  ctx.arc(head.x, head.y, Math.max(4, 0.12 * head.s), 0, Math.PI * 2);
  ctx.fill();
}

function drawBall(ctx: CanvasRenderingContext2D, q: Proj, spin: number) {
  const r = Math.max(5, BALL_R * q.s);
  const g = ctx.createRadialGradient(q.x - r * 0.35, q.y - r * 0.4, r * 0.1, q.x, q.y, r);
  g.addColorStop(0, "#f4a26a");
  g.addColorStop(0.55, "#e26a2c");
  g.addColorStop(1, "#a84316");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(q.x, q.y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#2a140c";
  ctx.lineWidth = Math.max(1, r * 0.08);
  ctx.beginPath();
  ctx.arc(q.x, q.y, r * 0.92, spin, spin + Math.PI * 1.15);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(q.x, q.y, r * 0.92, spin + 2.2, spin + 2.2 + Math.PI);
  ctx.stroke();
}

function sampleAt(samples: { x: number; y: number; z: number }[], t: number) {
  const step = 0.028;
  const u = t / step;
  if (u <= 0) return { p: samples[0], ended: false };
  if (u >= samples.length - 1) return { p: samples[samples.length - 1], ended: true };
  const i = Math.floor(u);
  const f = u - i;
  const a = samples[i];
  const b = samples[i + 1];
  return {
    p: { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, z: a.z + (b.z - a.z) * f },
    ended: false,
  };
}

function arcSamples(samples: { x: number; y: number; z: number }[]) {
  const out: typeof samples = [];
  let armed = false;
  for (const p of samples) {
    out.push(p);
    if (p.y > RIM_Y + 0.25) armed = true;
    if (armed && p.y < RIM_Y - 0.05) break;
    if (out.length > 70) break;
  }
  return out;
}

function defenderAt(spot: Spot, time: number, reduce: boolean) {
  const dx = -spot.x;
  const dz = RIM_Z - spot.z;
  const len = Math.hypot(dx, dz) || 1;
  const wave = reduce ? 0 : Math.sin(time * 0.85);
  const dist = 1.2 + 0.65 * (0.5 + 0.5 * wave);
  const side = reduce ? 0.2 : Math.sin(time * 1.3) * 0.32;
  return {
    x: spot.x + (dx / len) * dist + side * (dz / len),
    z: spot.z + (dz / len) * dist - side * (dx / len),
    tight: dist < 1.45,
  };
}

export default function CourtGame() {
  const { t, locale } = useI18n();
  const tRef = useRef(t);
  tRef.current = t;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const staticRef = useRef<HTMLCanvasElement | null>(null);
  const playRef = useRef<Play | null>(null);
  const previewRef = useRef<Flight | null>(null);
  const sizeRef = useRef({ w: 360, h: 480, dpr: 1 });
  const modeRef = useRef<Mode>("court");
  const spotRef = useRef(SPOTS[0]);
  const aimRef = useRef(0);
  const paceRef = useRef(1);
  const thetaRef = useRef(52 * DEG);
  const reduceRef = useRef(false);
  const dragRef = useRef<{
    x: number;
    y: number;
    aim: number;
    pace: number;
    theta: number;
    moved: boolean;
  } | null>(null);

  const [mode, setMode] = useState<Mode>("court");
  const [spotId, setSpotId] = useState(SPOTS[0].id);
  const [aimX, setAimX] = useState(0);
  const [pace, setPace] = useState(1);
  const [theta, setTheta] = useState(52 * DEG);
  const [message, setMessage] = useState(t.play.msgDefault);
  const [pocketIn, setPocketIn] = useState(true);
  const [stats, setStats] = useState<Stats>(emptyStats);
  const [contestScore, setContestScore] = useState(0);
  const [contestLeft, setContestLeft] = useState(45);
  const [contestActive, setContestActive] = useState(false);
  const [contestSpot, setContestSpot] = useState(0);
  const [pickupScore, setPickupScore] = useState({ you: 0, them: 0 });
  const contestActiveRef = useRef(false);
  const contestScoreRef = useRef(0);
  const pickupRef = useRef(pickupScore);

  useEffect(() => {
    setStats(loadStats());
    reduceRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    modeRef.current = mode;
    spotRef.current = spotById(mode === "contest" ? CONTEST_IDS[contestSpot] : spotId);
    aimRef.current = aimX;
    paceRef.current = pace;
    thetaRef.current = theta;
    contestActiveRef.current = contestActive;
    contestScoreRef.current = contestScore;
    pickupRef.current = pickupScore;
  }, [mode, spotId, contestSpot, aimX, pace, theta, contestActive, contestScore, pickupScore]);

  const activeSpot = mode === "contest" ? spotById(CONTEST_IDS[contestSpot]) : spotById(spotId);

  const recompute = useCallback((spot: Spot, aim: number, th: number, pc: number) => {
    const flight = fly(releaseFor(spot, aim, th, pc));
    previewRef.current = flight;
    setPocketIn(Boolean(flight?.scored));
  }, []);

  useEffect(() => {
    recompute(activeSpot, aimX, theta, pace);
  }, [activeSpot, aimX, theta, pace, recompute]);

  const finish = useCallback((play: Play) => {
    const made = play.scored;
    setStats((prev) => {
      const next = { ...prev };
      if (made) {
        next.makes += 1;
        next.streak += 1;
        next.bestStreak = Math.max(next.bestStreak, next.streak);
        if (modeRef.current === "contest") {
          next.bestScore = Math.max(next.bestScore, contestScoreRef.current + play.points);
        }
      } else {
        next.misses += 1;
        next.streak = 0;
      }
      saveStats(next);
      return next;
    });
    const rc = tRef.current.play.resultCopy;
    if (modeRef.current === "contest") {
      if (made) setContestScore((s) => s + play.points);
      setContestSpot((i) => (i + 1) % CONTEST_IDS.length);
      setMessage(`${rc[play.result]} · +${made ? play.points : 0}`);
    } else if (modeRef.current === "pickup") {
      if (made) {
        setPickupScore((s) => {
          const you = s.you + 1;
          setMessage(you >= 5 ? tRef.current.play.msgYouWin : `${rc[play.result]} · ${you}–${s.them}`);
          return { ...s, you };
        });
      } else {
        setMessage(rc[play.result]);
      }
    } else {
      setMessage(rc[play.result]);
    }
    window.setTimeout(() => {
      playRef.current = null;
    }, 650);
  }, []);

  const shoot = useCallback(() => {
    if (playRef.current && !playRef.current.done) return;
    if (modeRef.current === "contest" && !contestActiveRef.current) {
      setMessage(tRef.current.play.msgStartContest);
      return;
    }
    const spot = spotRef.current;
    let aim = aimRef.current;
    let pc = paceRef.current;
    if (modeRef.current === "pickup") {
      const d = defenderAt(spot, performance.now() / 1000, reduceRef.current);
      const gap = Math.hypot(d.x - spot.x, d.z - spot.z);
      if (gap < 1.45) {
        aim += (Math.random() - 0.5) * 0.2;
        pc *= 0.97;
        setMessage(tRef.current.play.msgContested);
      }
    }
    const flight = fly(releaseFor(spot, aim, thetaRef.current, pc));
    if (!flight) {
      setMessage(tRef.current.play.msgNeverReaches);
      return;
    }
    playRef.current = {
      samples: flight.samples,
      result: flight.result,
      scored: flight.scored,
      t0: performance.now(),
      points: spot.points,
      done: false,
    };
  }, []);

  useEffect(() => {
    if (mode !== "contest" || !contestActive) return;
    if (contestLeft <= 0) {
      setContestActive(false);
      setMessage(`Time · ${contestScore} pts`);
      setStats((prev) => {
        const next = { ...prev, bestScore: Math.max(prev.bestScore, contestScore) };
        saveStats(next);
        return next;
      });
      return;
    }
    const timer = window.setTimeout(() => setContestLeft((n) => n - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [mode, contestActive, contestLeft, contestScore]);

  const applySize = useCallback(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const width = Math.max(280, wrap.clientWidth || 360);
    const height = Math.max(360, wrap.clientHeight || Math.round(width * 0.8));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    sizeRef.current = { w: width, h: height, dpr };
    const off = document.createElement("canvas");
    off.width = canvas.width;
    off.height = canvas.height;
    const octx = off.getContext("2d");
    if (!octx) return;
    octx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawStatic(octx, width, height);
    staticRef.current = off;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    applySize();
    let frame = 0;
    const draw = (now: number) => {
      const { w, h, dpr } = sizeRef.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (staticRef.current) ctx.drawImage(staticRef.current, 0, 0, w, h);
      const cam = camera();
      const spot = spotRef.current;
      const reduce = reduceRef.current;
      const time = now / 1000;

      if (modeRef.current === "court" || modeRef.current === "contest") {
        const list = modeRef.current === "contest" ? CONTEST_IDS.map((id) => spotById(id)) : SPOTS;
        for (const s of list) {
          const q = project(s.x, 0.04, s.z, w, h, cam);
          if (!q) continue;
          const on = s.id === spot.id;
          ctx.beginPath();
          ctx.arc(q.x, q.y, on ? 7 : 4.5, 0, Math.PI * 2);
          ctx.fillStyle = on ? "#ff6b35" : "rgba(255,255,255,0.75)";
          ctx.fill();
        }
      }

      if (modeRef.current === "pickup") {
        const d = defenderAt(spot, time, reduce);
        drawFigure(ctx, w, h, cam, d.x, d.z, "#1d4e89", "#0e1c2e");
      }
      drawFigure(ctx, w, h, cam, spot.x, spot.z + 0.35, "#f2f2f2", "#1a1a1a");
      drawNet(ctx, w, h, cam, reduce ? 0 : Math.sin(time * 1.6) * 0.15);

      const play = playRef.current;
      let ball = { x: spot.x, y: RELEASE_Y, z: spot.z - 0.2 };
      let spinning = 0;
      if (play) {
        const { p, ended } = sampleAt(play.samples, (now - play.t0) / 1000);
        ball = p;
        spinning = (now - play.t0) / 180;
        if (ended && !play.done) {
          play.done = true;
          finish(play);
        }
      } else if (previewRef.current) {
        const pts = arcSamples(previewRef.current.samples);
        const ink = previewRef.current.scored ? "rgba(120, 220, 140, 0.9)" : "rgba(255,255,255,0.75)";
        for (let i = 0; i < pts.length; i++) {
          const q = project(pts[i].x, pts[i].y, pts[i].z, w, h, cam);
          if (!q) continue;
          ctx.fillStyle = ink;
          ctx.globalAlpha = 0.35 + (i / pts.length) * 0.65;
          ctx.beginPath();
          ctx.arc(q.x, q.y, 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      const shadow = project(ball.x, 0.03, ball.z, w, h, cam);
      if (shadow) {
        const lift = Math.max(0, ball.y - BALL_R);
        ctx.fillStyle = `rgba(0,0,0,${Math.max(0.12, 0.38 - lift * 0.08)})`;
        ctx.beginPath();
        ctx.ellipse(shadow.x, shadow.y, Math.max(4, BALL_R * shadow.s * (1 + lift * 0.15)), Math.max(2, BALL_R * shadow.s * 0.35), 0, 0, Math.PI * 2);
        ctx.fill();
      }
      const bq = project(ball.x, ball.y, ball.z, w, h, cam);
      if (bq) drawBall(ctx, bq, spinning);

      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [applySize, finish]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    applySize();
    const ro = new ResizeObserver(() => applySize());
    ro.observe(wrap);
    window.addEventListener("resize", applySize);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", applySize);
    };
  }, [applySize]);

  useEffect(() => {
    playRef.current = null;
    setContestActive(false);
    setContestLeft(45);
    setContestScore(0);
    setContestSpot(0);
    setPickupScore({ you: 0, them: 0 });
    setAimX(0);
    setPace(1);
    setTheta(52 * DEG);
    setMessage(
      mode === "court"
        ? t.play.msgCourt
        : mode === "contest"
          ? t.play.msgContest
          : t.play.msgPickup,
    );
  }, [mode, locale, t]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const pos = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: (e.clientX - rect.left) / rect.width, y: (e.clientY - rect.top) / rect.height };
    };
    const onDown = (e: PointerEvent) => {
      if (playRef.current && !playRef.current.done) return;
      const p = pos(e);
      dragRef.current = {
        x: p.x,
        y: p.y,
        aim: aimRef.current,
        pace: paceRef.current,
        theta: thetaRef.current,
        moved: false,
      };
      canvas.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag) return;
      const p = pos(e);
      const dx = p.x - drag.x;
      const dy = drag.y - p.y;
      if (Math.hypot(dx, dy) > 0.02) drag.moved = true;
      setAimX(Math.max(-0.55, Math.min(0.55, drag.aim + dx * 1.15)));
      setPace(Math.max(0.9, Math.min(1.1, drag.pace + dy * 0.42)));
      setTheta(Math.max(42 * DEG, Math.min(58 * DEG, drag.theta + dy * 0.22)));
    };
    const onUp = (e: PointerEvent) => {
      const drag = dragRef.current;
      dragRef.current = null;
      if (!drag) return;
      const p = pos(e);
      if (!drag.moved && modeRef.current === "court") {
        const { w, h } = sizeRef.current;
        const cam = camera();
        const rect = canvas.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        let best: Spot | null = null;
        let bestD = 28;
        for (const s of SPOTS) {
          const q = project(s.x, 0.04, s.z, w, h, cam);
          if (!q) continue;
          const d = Math.hypot(q.x - px, q.y - py);
          if (d < bestD) {
            best = s;
            bestD = d;
          }
        }
        if (best) setSpotId(best.id);
        return;
      }
      if (drag.moved && Math.hypot(p.x - drag.x, p.y - drag.y) > 0.03) shoot();
    };
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    return () => {
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
    };
  }, [shoot]);

  const accuracy =
    stats.makes + stats.misses === 0 ? 0 : Math.round((stats.makes / (stats.makes + stats.misses)) * 100);

  const startContest = () => {
    setContestActive(true);
    setContestLeft(45);
    setContestScore(0);
    setContestSpot(0);
    setAimX((Math.random() - 0.5) * 0.1);
    setPace(1 + (Math.random() - 0.5) * 0.02);
    setMessage(tRef.current.play.msgFindPocket);
  };

  useEffect(() => {
    if (mode !== "contest" || !contestActive) return;
    setAimX((Math.random() - 0.5) * 0.1);
    setPace(1 + (Math.random() - 0.5) * 0.02);
  }, [contestSpot, mode, contestActive]);

  return (
    <div className="mx-auto w-full max-w-[720px]">
      <div className="rounded-2xl bg-[#11100e] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.55)] ring-1 ring-white/10 sm:p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ["court", t.play.modeCourt],
                ["contest", t.play.modeContest],
                ["pickup", t.play.modePickup],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setMode(id)}
                className={`min-h-[40px] rounded-full px-3.5 text-xs font-bold uppercase tracking-wide transition sm:text-[13px] ${
                  mode === id ? "bg-[#ff6b35] text-white" : "bg-white/8 text-white/65 hover:bg-white/12 hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="rounded-lg bg-black/40 px-2.5 py-1.5 font-mono text-sm tabular-nums text-white">
            {mode === "contest" ? (
              <span>
                <span className="text-[#ffd23f]">{contestScore}</span>
                <span className="mx-1.5 text-white/30">·</span>
                {contestLeft}s
              </span>
            ) : mode === "pickup" ? (
              <span>{t.play.you} {pickupScore.you} / 5</span>
            ) : (
              <span className="text-xs text-white/70">
                {activeSpot.meters.toFixed(1)} m
                <span className="mx-1.5 text-white/30">·</span>
                {activeSpot.points === 1 ? t.play.freeThrow : `${activeSpot.points} ${t.play.pts}`}
              </span>
            )}
          </div>
        </div>

        <div ref={wrapRef} className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#c9b89a] ring-1 ring-white/10 sm:aspect-[5/4]">
          <canvas
            ref={canvasRef}
            className="absolute inset-0 block h-full w-full touch-none select-none"
            aria-label={t.play.canvasAria}
          />
        </div>

        <p className="mt-3 text-center text-sm font-semibold tracking-wide text-[#ffd23f]">{message}</p>
        <p className="mt-1 text-center text-[11px] uppercase tracking-[0.14em] text-white/40">
          {t.play.spotNames[activeSpot.id] ?? activeSpot.name} · {pocketIn ? t.play.releaseIn : t.play.releaseMisses} · {t.play.rimLabel}
        </p>

        {mode === "court" ? (
          <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
            {SPOTS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSpotId(s.id)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide ${
                  s.id === spotId ? "bg-[#ff6b35] text-white" : "bg-white/8 text-white/60"
                }`}
              >
                {t.play.spotNames[s.id] ?? s.name}
              </button>
            ))}
          </div>
        ) : null}

        <div className="mt-3 flex items-end gap-3 sm:gap-4">
          <Meter
            label={t.play.meterLine}
            value={aimX}
            display={aimX === 0 ? "0" : `${aimX > 0 ? "R" : "L"} ${Math.abs(Math.round(aimX * 100))}`}
            min={-0.55}
            max={0.55}
            step={0.005}
            onChange={setAimX}
            bipolar
          />
          <button
            type="button"
            onClick={shoot}
            className="flex h-14 min-w-[7.5rem] shrink-0 items-center justify-center rounded-2xl bg-[#ff6b35] text-base font-black uppercase tracking-wider text-white shadow-[0_8px_24px_rgba(255,107,53,0.35)] hover:bg-[#e55a2b] sm:h-16 sm:min-w-[8.5rem]"
          >
            {t.play.shoot}
          </button>
          <Meter
            label={t.play.meterPace}
            value={pace}
            display={`${Math.round(pace * 100)}`}
            min={0.9}
            max={1.1}
            step={0.002}
            onChange={setPace}
          />
        </div>
        {mode === "contest" && !contestActive ? (
          <button
            type="button"
            onClick={startContest}
            className="mt-3 w-full rounded-full bg-white/10 py-2.5 text-xs font-bold uppercase tracking-wide text-white hover:bg-white/15"
          >
            {t.play.start45}
          </button>
        ) : null}
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-2 border-t border-white/10 pt-3 text-center">
        {(
          [
            [t.play.statMakes, stats.makes],
            [t.play.statFG, `${accuracy}%`],
            [t.play.statStreak, stats.streak],
            [t.play.statBest, stats.bestStreak],
          ] as const
        ).map(([label, value]) => (
          <div key={label} className="min-w-0 flex-1">
            <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-white/35">{label}</p>
            <p className="mt-0.5 font-mono text-lg tabular-nums text-white/90 sm:text-xl">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Meter({
  label,
  value,
  display,
  min,
  max,
  step,
  onChange,
  bipolar,
}: {
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  bipolar?: boolean;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <label className="flex min-w-0 flex-1 flex-col gap-1">
      <span className="flex items-baseline justify-between text-[10px] font-medium uppercase tracking-[0.12em] text-white/45">
        {label}
        <span className="font-mono text-xs tabular-nums text-white/70">{display}</span>
      </span>
      <div className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 overflow-hidden rounded-full bg-white/10">
          {bipolar ? (
            <div className="absolute top-0 h-full w-1.5 -translate-x-1/2 rounded-full bg-[#ff6b35]" style={{ left: `${pct}%` }} />
          ) : (
            <div className="absolute inset-y-0 left-0 rounded-full bg-[#ff6b35]" style={{ width: `${pct}%` }} />
          )}
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label={label}
          className="relative z-10 h-8 w-full cursor-pointer appearance-none bg-transparent accent-[#ff6b35] [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white [&::-moz-range-track]:h-2 [&::-moz-range-track]:bg-transparent [&::-webkit-slider-runnable-track]:h-2 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-transparent [&::-webkit-slider-thumb]:relative [&::-webkit-slider-thumb]:-mt-1 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
        />
      </div>
    </label>
  );
}
