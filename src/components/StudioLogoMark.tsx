import { motion } from 'motion/react';

interface StudioLogoMarkProps {
  size?: number;
  animated?: boolean;
  darkSurface?: boolean;
  className?: string;
}

const DRAW_EASE = [0.16, 1, 0.3, 1] as const;

export function StudioLogoMark({
  size = 28,
  animated = false,
  darkSurface = false,
  className = '',
}: StudioLogoMarkProps) {
  const primaryStroke = darkSurface ? '#faf9f7' : 'currentColor';
  const brassStroke = darkSurface ? '#e2c382' : '#B89B5E';
  const sageFill = darkSurface ? '#7a9982' : '#4e6354';

  if (!animated) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 80 80"
        fill="none"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
      >
        {/* Outer Architectural Ring */}
        <circle
          cx="40"
          cy="40"
          r="36"
          stroke={brassStroke}
          strokeWidth="1.2"
          strokeOpacity="0.55"
        />

        {/* Cardinal Micro Triangles */}
        <polygon points="40,3 43,9 37,9" fill={brassStroke} />
        <polygon points="40,77 43,71 37,71" fill={brassStroke} />
        <polygon points="3,40 9,37 9,43" fill={sageFill} />
        <polygon points="77,40 71,37 71,43" fill={sageFill} />

        {/* Interlocking Najma / Octagram */}
        <rect
          x="18"
          y="18"
          width="44"
          height="44"
          rx="1.5"
          stroke={primaryStroke}
          strokeWidth="1.75"
        />
        <rect
          x="18"
          y="18"
          width="44"
          height="44"
          rx="1.5"
          transform="rotate(45 40 40)"
          stroke={brassStroke}
          strokeWidth="1.75"
        />

        {/* Inner Pointed Islamic Arch */}
        <path
          d="M40 20 C49 28 53 36 53 51 L27 51 C27 36 31 28 40 20 Z"
          stroke={primaryStroke}
          strokeWidth="1.75"
          strokeLinejoin="round"
        />

        {/* Architectural Monogram 'H' Pillars & Crossbar */}
        <line
          x1="34.5"
          y1="35"
          x2="34.5"
          y2="51"
          stroke={brassStroke}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <line
          x1="45.5"
          y1="35"
          x2="45.5"
          y2="51"
          stroke={brassStroke}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <line
          x1="34.5"
          y1="42.5"
          x2="45.5"
          y2="42.5"
          stroke={primaryStroke}
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Apex Brass Triangle */}
        <polygon points="40,26.5 43.2,32 36.8,32" fill={brassStroke} />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* Outer Architectural Ring */}
      <motion.circle
        cx="40"
        cy="40"
        r="36"
        stroke={brassStroke}
        strokeWidth="1.2"
        strokeOpacity="0.65"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.75, ease: DRAW_EASE }}
      />

      {/* Cardinal Micro Triangles snapping inward */}
      <motion.polygon
        points="40,3 43,9 37,9"
        fill={brassStroke}
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.55, ease: DRAW_EASE }}
      />
      <motion.polygon
        points="40,77 43,71 37,71"
        fill={brassStroke}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.55, ease: DRAW_EASE }}
      />
      <motion.polygon
        points="3,40 9,37 9,43"
        fill={sageFill}
        initial={{ opacity: 0, x: -6 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, delay: 0.62, ease: DRAW_EASE }}
      />
      <motion.polygon
        points="77,40 71,37 71,43"
        fill={sageFill}
        initial={{ opacity: 0, x: 6 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, delay: 0.62, ease: DRAW_EASE }}
      />

      {/* Interlocking Najma Square 1 */}
      <motion.rect
        x="18"
        y="18"
        width="44"
        height="44"
        rx="1.5"
        stroke={primaryStroke}
        strokeWidth="1.75"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.1, ease: DRAW_EASE }}
      />

      {/* Interlocking Najma Square 2 (45deg rotated) */}
      <motion.rect
        x="18"
        y="18"
        width="44"
        height="44"
        rx="1.5"
        transform="rotate(45 40 40)"
        stroke={brassStroke}
        strokeWidth="1.75"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.24, ease: DRAW_EASE }}
      />

      {/* Inner Pointed Islamic Arch */}
      <motion.path
        d="M40 20 C49 28 53 36 53 51 L27 51 C27 36 31 28 40 20 Z"
        stroke={primaryStroke}
        strokeWidth="1.75"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.65, delay: 0.4, ease: DRAW_EASE }}
      />

      {/* Architectural Monogram 'H' Pillars & Crossbar */}
      <motion.line
        x1="34.5"
        y1="35"
        x2="34.5"
        y2="51"
        stroke={brassStroke}
        strokeWidth="1.8"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.6, ease: DRAW_EASE }}
      />
      <motion.line
        x1="45.5"
        y1="35"
        x2="45.5"
        y2="51"
        stroke={brassStroke}
        strokeWidth="1.8"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.65, ease: DRAW_EASE }}
      />
      <motion.line
        x1="34.5"
        y1="42.5"
        x2="45.5"
        y2="42.5"
        stroke={primaryStroke}
        strokeWidth="1.6"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.35, delay: 0.75, ease: DRAW_EASE }}
      />

      {/* Apex Brass Triangle */}
      <motion.polygon
        points="40,26.5 43.2,32 36.8,32"
        fill={brassStroke}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.35, delay: 0.85, ease: DRAW_EASE }}
      />
    </svg>
  );
}
