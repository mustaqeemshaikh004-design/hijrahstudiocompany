import { motion, useMotionValue, useSpring, useTransform, MotionValue } from 'motion/react';
import { useEffect } from 'react';

interface TriangleSpec {
  id: number;
  xPct: number;
  yPct: number;
  size: number;
  baseRotate: number;
  depthX: number;
  depthY: number;
  rotateDelta: number;
  color: string;
  opacity: number;
  filled: boolean;
}

const TRIANGLES: TriangleSpec[] = [
  { id: 1, xPct: 8, yPct: 16, size: 16, baseRotate: 12, depthX: 34, depthY: 26, rotateDelta: 24, color: '#B89B5E', opacity: 0.28, filled: false },
  { id: 2, xPct: 19, yPct: 11, size: 11, baseRotate: 48, depthX: -22, depthY: 18, rotateDelta: -30, color: '#4e6354', opacity: 0.24, filled: true },
  { id: 3, xPct: 31, yPct: 22, size: 14, baseRotate: 105, depthX: 28, depthY: -20, rotateDelta: 18, color: '#B89B5E', opacity: 0.22, filled: false },
  { id: 4, xPct: 72, yPct: 14, size: 18, baseRotate: -20, depthX: -36, depthY: 28, rotateDelta: -22, color: '#B89B5E', opacity: 0.26, filled: false },
  { id: 5, xPct: 86, yPct: 24, size: 12, baseRotate: 64, depthX: 26, depthY: 22, rotateDelta: 32, color: '#4e6354', opacity: 0.24, filled: true },
  { id: 6, xPct: 92, yPct: 12, size: 15, baseRotate: 15, depthX: -30, depthY: -18, rotateDelta: -20, color: '#B89B5E', opacity: 0.24, filled: false },
  { id: 7, xPct: 12, yPct: 37, size: 20, baseRotate: 35, depthX: 40, depthY: 32, rotateDelta: 28, color: '#4e6354', opacity: 0.22, filled: false },
  { id: 8, xPct: 26, yPct: 44, size: 10, baseRotate: 82, depthX: -18, depthY: -24, rotateDelta: -36, color: '#B89B5E', opacity: 0.3, filled: true },
  { id: 9, xPct: 46, yPct: 30, size: 12, baseRotate: -40, depthX: 20, depthY: 16, rotateDelta: 22, color: '#B89B5E', opacity: 0.2, filled: false },
  { id: 10, xPct: 62, yPct: 35, size: 15, baseRotate: 120, depthX: -28, depthY: 24, rotateDelta: -26, color: '#4e6354', opacity: 0.22, filled: false },
  { id: 11, xPct: 81, yPct: 42, size: 13, baseRotate: 25, depthX: 32, depthY: -26, rotateDelta: 30, color: '#B89B5E', opacity: 0.26, filled: true },
  { id: 12, xPct: 94, yPct: 49, size: 19, baseRotate: -55, depthX: -38, depthY: 30, rotateDelta: -24, color: '#4e6354', opacity: 0.22, filled: false },
  { id: 13, xPct: 6, yPct: 58, size: 14, baseRotate: 70, depthX: 24, depthY: -20, rotateDelta: 26, color: '#89a891', opacity: 0.22, filled: false },
  { id: 14, xPct: 22, yPct: 67, size: 17, baseRotate: -15, depthX: -34, depthY: 26, rotateDelta: -28, color: '#B89B5E', opacity: 0.24, filled: false },
  { id: 15, xPct: 38, yPct: 61, size: 11, baseRotate: 95, depthX: 22, depthY: 18, rotateDelta: 35, color: '#4e6354', opacity: 0.22, filled: true },
  { id: 16, xPct: 55, yPct: 54, size: 13, baseRotate: 42, depthX: -24, depthY: -18, rotateDelta: -20, color: '#B89B5E', opacity: 0.2, filled: false },
  { id: 17, xPct: 75, yPct: 63, size: 16, baseRotate: -70, depthX: 36, depthY: 28, rotateDelta: 25, color: '#4e6354', opacity: 0.24, filled: false },
  { id: 18, xPct: 88, yPct: 72, size: 12, baseRotate: 150, depthX: -26, depthY: -22, rotateDelta: -32, color: '#B89B5E', opacity: 0.28, filled: true },
  { id: 19, xPct: 14, yPct: 82, size: 18, baseRotate: 30, depthX: 38, depthY: -28, rotateDelta: 22, color: '#B89B5E', opacity: 0.24, filled: false },
  { id: 20, xPct: 34, yPct: 88, size: 12, baseRotate: -32, depthX: -20, depthY: 20, rotateDelta: -28, color: '#89a891', opacity: 0.2, filled: true },
  { id: 21, xPct: 64, yPct: 84, size: 15, baseRotate: 60, depthX: 28, depthY: 24, rotateDelta: 26, color: '#4e6354', opacity: 0.22, filled: false },
  { id: 22, xPct: 84, yPct: 90, size: 14, baseRotate: -10, depthX: -32, depthY: -24, rotateDelta: -24, color: '#B89B5E', opacity: 0.25, filled: false },
];

function CursorTriangle({
  spec,
  smoothX,
  smoothY,
}: {
  spec: TriangleSpec;
  smoothX: MotionValue<number>;
  smoothY: MotionValue<number>;
}) {
  const x = useTransform(smoothX, [-1, 1], [-spec.depthX, spec.depthX]);
  const y = useTransform(smoothY, [-1, 1], [-spec.depthY, spec.depthY]);
  const rotate = useTransform(
    smoothX,
    [-1, 1],
    [spec.baseRotate - spec.rotateDelta, spec.baseRotate + spec.rotateDelta]
  );

  return (
    <motion.div
      style={{
        left: `${spec.xPct}%`,
        top: `${spec.yPct}%`,
        x,
        y,
        rotate,
        color: spec.color,
        opacity: spec.opacity,
      }}
      className="absolute will-change-transform"
    >
      <svg
        width={spec.size}
        height={spec.size}
        viewBox="0 0 24 24"
        fill={spec.filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth={spec.filled ? 0 : 1.5}
      >
        <polygon points="12,3 22,20 2,20" strokeLinejoin="round" />
      </svg>
    </motion.div>
  );
}

export function GeometricCanvas() {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const smoothX = useSpring(rawX, { stiffness: 75, damping: 18, mass: 0.55 });
  const smoothY = useSpring(rawY, { stiffness: 75, damping: 18, mass: 0.55 });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      rawX.set(nx);
      rawY.set(ny);
    };

    const handlePointerLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [rawX, rawY]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
    >
      {/* Interactive Cursor-Reactive Small Architectural Triangles */}
      {TRIANGLES.map((tri) => (
        <CursorTriangle
          key={tri.id}
          spec={tri}
          smoothX={smoothX}
          smoothY={smoothY}
        />
      ))}

      {/* Top-Left 8-Point Islamic Star / Octagram (Brass #B89B5E) */}
      <svg
        className="absolute -top-24 -left-24 w-[420px] h-[420px] text-[#B89B5E] opacity-[0.09] animate-geo-drift"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.75"
        viewBox="0 0 200 200"
      >
        <rect height="110" width="110" x="45" y="45" />
        <rect height="110" transform="rotate(45 100 100)" width="110" x="45" y="45" />
        <circle cx="100" cy="100" r="78" strokeDasharray="3 4" />
        <circle cx="100" cy="100" r="32" />
      </svg>

      {/* Top-Right Compass Ring & Pointed Arch (Muted Sage #4A5D4E) */}
      <svg
        className="absolute top-[14%] -right-20 w-[380px] h-[380px] text-[#4A5D4E] opacity-[0.09] animate-geo-float"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.75"
        viewBox="0 0 200 200"
      >
        <circle cx="100" cy="100" r="88" />
        <circle cx="100" cy="100" r="64" strokeDasharray="2 6" />
        <path d="M100 24 C132 58 148 92 148 142 L52 142 C52 92 68 58 100 24 Z" />
      </svg>

      {/* Mid-Left Fine Brass Hairline Ring */}
      <svg
        className="absolute top-[48%] -left-16 w-[300px] h-[300px] text-[#B89B5E] opacity-[0.08] animate-geo-ring"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.75"
        viewBox="0 0 200 200"
      >
        <circle cx="100" cy="100" r="90" />
        <polygon points="100,14 186,100 100,186 14,100" />
        <polygon points="100,34 166,100 100,166 34,100" strokeDasharray="2 4" />
      </svg>

      {/* Bottom-Right Octagram & Sage Compass */}
      <svg
        className="absolute bottom-[8%] -right-24 w-[460px] h-[460px] text-[#4A5D4E] opacity-[0.08] animate-geo-drift"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.7"
        viewBox="0 0 200 200"
      >
        <rect height="120" width="120" x="40" y="40" />
        <rect height="120" transform="rotate(45 100 100)" width="120" x="40" y="40" />
        <circle cx="100" cy="100" r="92" />
      </svg>
    </div>
  );
}
