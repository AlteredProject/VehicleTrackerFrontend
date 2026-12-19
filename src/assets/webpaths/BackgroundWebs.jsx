import styles from "./BackgroundWebs.module.css";

/* ---------- Dashboard (top right corner) ---------- */
const DASH_LINES = 20;
const DASH_W = 400;
const DASH_H = 200;

export function DashboardWebs() {
  const paths = [];

  for (let i = 0; i <= DASH_LINES; i++) {
    const t = i / DASH_LINES;
    const topX = DASH_W - t * DASH_W;
    const rightY = t * DASH_H * 2;
    const rightYReverse = DASH_H - rightY;

    paths.push(`M ${topX} 0 Q ${DASH_W} 0 ${DASH_W} ${rightY}`);
    paths.push(`M ${topX} 0 Q ${topX} ${DASH_H} ${DASH_W} ${rightYReverse}`);
  }

  return (
    <svg className={styles.dashboard} viewBox={`0 0 ${DASH_W} ${DASH_H}`} preserveAspectRatio="none">
      {paths.map((d, index) => (
        <path key={index} d={d} />
      ))}
    </svg>
  );
}

/* ---------- Sidebar (bottom left) ---------- */
export function SidebarWebs() {
  return (
    <svg className={styles.sidebar} viewBox="0 0 400 200" preserveAspectRatio="none">
      <path d="M0 200 C 100 150, 200 190, 400 60" />
      <path d="M0 200 C 120 130, 220 180, 400 90" />
      <path d="M0 200 C 140 110, 240 170, 400 120" />
      <path d="M0 200 C 160 90, 260 160, 400 150" />
      <path d="M0 200 C 60 120, 180 140, 400 30" />
    </svg>
  );
}

/* ---------- Fullscreen (top left to bottom right, wavy) ---------- */
const FULL_LINES = 30;
const FULL_W = 1000;
const FULL_H = 600;
const WAVE = 160; // how far the curves swing up and down

export function FullscreenWebs() {
  const paths = [];

  for (let i = 0; i <= FULL_LINES; i++) {
    const t = i / FULL_LINES;

    // Start: spread along the left edge, near the top
    const startY = t * FULL_H * 0.35;
    // End: spread along the right edge, near the bottom
    const endY = FULL_H * 0.65 + t * FULL_H * 0.35;

    // The wave: sine gives a smooth value between -1 and 1
    const wave = Math.sin(t * Math.PI * 2) * WAVE;

    // C = cubic curve: two control points pull the line into an S shape
    paths.push(
      `M 0 ${startY} C ${FULL_W * 0.33} ${startY + wave}, ${FULL_W * 0.66} ${endY - wave}, ${FULL_W} ${endY}`
    );
  }

  return (
    <svg className={styles.fullscreen} viewBox={`0 0 ${FULL_W} ${FULL_H}`} preserveAspectRatio="none">
      {paths.map((d, index) => (
        <path key={index} d={d} />
      ))}
    </svg>
  );
}

const CORNER_LINES = 32;
const CORNER_W = 600;
const CORNER_H = 220;

function makeCornerPaths() {
  const paths = [];
  for (let i = 0; i <= CORNER_LINES; i++) {
    const t = i / CORNER_LINES;
    const startX = CORNER_W * 0.1 + t * CORNER_W * 0.75;   // along the top edge
    const endY = t * CORNER_H;                            // down the right edge
    const sway = Math.sin(t * Math.PI) * 10;              // 0 at the ends, biggest in the middle

    paths.push(
      `M ${startX} 0 C ${startX} ${CORNER_H * 0.5 + sway}, ${CORNER_W * 0.6} ${endY + sway}, ${CORNER_W} ${endY}`
    );
  }
  return paths;
}

const cornerPaths = makeCornerPaths();   // computed once, not on every render

export function CornerWebs() {
  const viewBox = `0 0 ${CORNER_W} ${CORNER_H}`;
  return (
    <>
      <svg className={`${styles.corner} ${styles.topRight}`} viewBox={viewBox} preserveAspectRatio="none">
        {cornerPaths.map((d, i) => <path key={i} d={d} />)}
      </svg>
      <svg className={`${styles.corner} ${styles.bottomLeft}`} viewBox={viewBox} preserveAspectRatio="none">
        {cornerPaths.map((d, i) => <path key={i} d={d} />)}
      </svg>
    </>
  );
}