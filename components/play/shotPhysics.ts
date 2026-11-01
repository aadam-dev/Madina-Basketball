/**
 * One shot model for the Madina court.
 * Metres, seconds, FIBA rim. Every sample the canvas draws comes from `fly`.
 */

export const G = 9.81;
/** Size 7, ~75 cm circumference. */
export const BALL_R = 0.12;
/** Inner radius of a 45 cm ring. */
export const RIM_R = 0.225;
export const RIM_TUBE = 0.01;
export const RIM_Y = 3.05;
/** Centre of the ring, out from the baseline (FIBA). */
export const RIM_Z = 1.575;
/** Face of the glass, 15 cm behind the ring. */
export const BOARD_Z = RIM_Z - 0.15;
export const BOARD_HALF_W = 0.9;
export const BOARD_Y0 = 2.9;
export const BOARD_Y1 = 3.95;
export const RELEASE_Y = 2.2;

export type Result = "swish" | "iron" | "rim" | "brick" | "airball" | "short";

export type Spot = {
  id: string;
  name: string;
  x: number;
  z: number;
  /** Horizontal metres from the centre of the ring to the release. */
  meters: number;
  points: 1 | 2 | 3;
};

function spot(id: string, name: string, x: number, z: number, points: 1 | 2 | 3): Spot {
  return { id, name, x, z, meters: Math.hypot(x, z - RIM_Z), points };
}

/** Release points on the painted court, measured from the baseline. */
export const SPOTS: Spot[] = [
  spot("ft", "Free throw", 0, 5.8, 1),
  spot("elbow-l", "Left elbow", -2.2, 6.15, 2),
  spot("elbow-r", "Right elbow", 2.2, 6.15, 2),
  spot("wing-l", "Left wing", -4.2, 7.05, 3),
  spot("wing-r", "Right wing", 4.2, 7.05, 3),
  spot("corner-l", "Left corner", -6.5, 2.95, 3),
  spot("corner-r", "Right corner", 6.5, 2.95, 3),
  spot("top", "Top", 0, 8.33, 3),
];

export const CONTEST_IDS = ["ft", "wing-l", "corner-l", "top", "wing-r"] as const;

export function spotById(id: string): Spot {
  return SPOTS.find((s) => s.id === id) ?? SPOTS[0];
}

export type Release = {
  fromX: number;
  fromZ: number;
  /** Metres right of the ring centre the release is aimed at. */
  aimX: number;
  /** Elevation, radians. */
  theta: number;
  /** 1 = the speed that reaches the aim point at rim height. */
  pace: number;
};

export type Velocity = { vx: number; vy: number; vz: number };

/** Ballistic speed that meets (aimX, rim height) on the ring plane. No drag. */
export function solveLaunch(release: Release): Velocity | null {
  const dx = release.aimX - release.fromX;
  const dz = RIM_Z - release.fromZ;
  const distance = Math.hypot(dx, dz);
  const height = RIM_Y - RELEASE_Y;
  const cos = Math.cos(release.theta);
  const tan = Math.tan(release.theta);
  const denom = 2 * cos * cos * (distance * tan - height);
  if (distance < 0.4 || denom <= 0.08 || release.pace <= 0) return null;
  const speed = Math.sqrt((G * distance * distance) / denom) * release.pace;
  const dirX = dx / distance;
  const dirZ = dz / distance;
  return {
    vx: speed * cos * dirX,
    vy: speed * Math.sin(release.theta),
    vz: speed * cos * dirZ,
  };
}

export type Body = {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  scored: boolean;
  rimHits: number;
  boardHits: number;
  settled: boolean;
};

export function bodyFrom(release: Release, velocity: Velocity): Body {
  return {
    x: release.fromX,
    y: RELEASE_Y,
    z: release.fromZ,
    vx: velocity.vx,
    vy: velocity.vy,
    vz: velocity.vz,
    scored: false,
    rimHits: 0,
    boardHits: 0,
    settled: false,
  };
}

const DT = 1 / 240;

/**
 * Advance one fixed step. Returns "make" on the step the ball passes through the ring.
 */
export function step(b: Body): "make" | null {
  const py = b.y;
  const pz = b.z;

  b.vy -= G * DT;
  b.x += b.vx * DT;
  b.y += b.vy * DT;
  b.z += b.vz * DT;

  let made: "make" | null = null;

  const radial = Math.hypot(b.x, b.z - RIM_Z);
  const crossedDown = py > RIM_Y && b.y <= RIM_Y && b.vy < 0;
  const through = radial <= RIM_R - BALL_R + 0.008;
  if (!b.scored && crossedDown && through) {
    b.scored = true;
    made = "make";
    b.vx = 0;
    b.vz = 0;
    b.x = 0;
    b.z = RIM_Z;
    b.y = Math.min(b.y, RIM_Y - 0.02);
  }

  const towardBoard = b.vz < 0 && pz - BALL_R > BOARD_Z && b.z - BALL_R <= BOARD_Z;
  const onGlass =
    Math.abs(b.x) <= BOARD_HALF_W + BALL_R * 0.15 && b.y >= BOARD_Y0 && b.y <= BOARD_Y1;
  if (!b.scored && towardBoard && onGlass) {
    b.z = BOARD_Z + BALL_R;
    b.vz = -b.vz * 0.62;
    b.vx *= 0.9;
    b.vy *= 0.92;
    b.boardHits += 1;
  }

  const clears = radial < RIM_R - BALL_R - RIM_TUBE;
  if (!b.scored && !clears && radial > 0.04) {
    const cx = (b.x / radial) * RIM_R;
    const cz = RIM_Z + ((b.z - RIM_Z) / radial) * RIM_R;
    const ox = b.x - cx;
    const oy = b.y - RIM_Y;
    const oz = b.z - cz;
    const dist = Math.hypot(ox, oy, oz);
    const minDist = BALL_R + RIM_TUBE;
    if (dist < minDist && dist > 1e-4) {
      const nx = ox / dist;
      const ny = oy / dist;
      const nz = oz / dist;
      const pen = minDist - dist;
      b.x += nx * pen;
      b.y += ny * pen;
      b.z += nz * pen;
      const vn = b.vx * nx + b.vy * ny + b.vz * nz;
      if (vn < 0) {
        const rest = 0.42;
        b.vx -= (1 + rest) * vn * nx;
        b.vy -= (1 + rest) * vn * ny;
        b.vz -= (1 + rest) * vn * nz;
        b.vx *= 0.88;
        b.vy *= 0.88;
        b.vz *= 0.88;
      }
      b.rimHits += 1;
    }
  }

  if (b.y < BALL_R) {
    b.y = BALL_R;
    if (b.vy < -0.4) b.vy = -b.vy * 0.52;
    else b.vy = 0;
    b.vx *= 0.8;
    b.vz *= 0.8;
    if (Math.hypot(b.vx, b.vy, b.vz) < 0.55) {
      b.vx = 0;
      b.vy = 0;
      b.vz = 0;
      b.settled = true;
    }
  }

  if (b.z > 18 || b.z < -1.2 || Math.abs(b.x) > 12 || b.y > 12) b.settled = true;
  return made;
}

export type Flight = {
  scored: boolean;
  result: Result;
  samples: { x: number; y: number; z: number }[];
  rimHits: number;
  boardHits: number;
};

export function classify(b: Body): Result {
  if (b.scored && b.rimHits === 0 && b.boardHits === 0) return "swish";
  if (b.scored) return "iron";
  if (b.boardHits > 0) return "brick";
  if (b.rimHits > 0) return "rim";
  const gap = Math.hypot(b.x, b.z - RIM_Z);
  if (gap > 1.1) return "airball";
  return "short";
}

/** Full flight. Samples are the arc the court draws. */
export function fly(release: Release, seconds = 4.2): Flight | null {
  const velocity = solveLaunch(release);
  if (!velocity) return null;
  const b = bodyFrom(release, velocity);
  const samples: Flight["samples"] = [{ x: b.x, y: b.y, z: b.z }];
  const steps = Math.round(seconds / DT);
  let sinceSample = 0;
  for (let i = 0; i < steps; i++) {
    step(b);
    sinceSample += DT;
    if (sinceSample >= 0.028) {
      samples.push({ x: b.x, y: b.y, z: b.z });
      sinceSample = 0;
    }
    if (b.settled) break;
    if (b.scored && b.y < 0.8) break;
  }
  return {
    scored: b.scored,
    result: classify(b),
    samples,
    rimHits: b.rimHits,
    boardHits: b.boardHits,
  };
}

export function releaseFor(
  spot: Spot,
  aimX: number,
  theta: number,
  pace: number,
): Release {
  return { fromX: spot.x, fromZ: spot.z, aimX, theta, pace };
}
