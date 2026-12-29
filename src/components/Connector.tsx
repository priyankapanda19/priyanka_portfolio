"use client";

import { useId, useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

/* Organic synapse curve from top-center to bottom-center, with two branches */
const MAIN = "M100 0 C 130 35, 55 55, 70 90 C 82 115, 135 110, 150 140 C 162 165, 115 180, 100 200";
const BRANCH_A = "M70 90 C 45 100, 35 115, 28 135";
const BRANCH_B = "M150 140 C 172 150, 178 162, 184 178";

const GLYPHS = ["01", "</>", "{ }"];

/**
 * Neural-pathway connector between sections: a curved synapse that draws
 * itself in with scroll, while glowing data packets travel the wires
 * continuously — alive even when nobody scrolls or moves the mouse.
 */
export default function Connector({ flip = false }: { flip?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/[:]/g, "");
  const gradId = `wire-${uid}`;
  const glowId = `glow-${uid}`;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.98", "end 0.5"],
  });
  const pathLength = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });
  const branchLength = useSpring(
    useTransform(scrollYProgress, [0.35, 1], [0, 1]),
    { stiffness: 90, damping: 22 },
  );
  const nodeOpacity = useTransform(scrollYProgress, [0.6, 1], [0, 1]);

  const glyphPositions = flip
    ? [
        { left: "72%", top: "18%" },
        { left: "16%", top: "48%" },
        { left: "68%", top: "78%" },
      ]
    : [
        { left: "18%", top: "18%" },
        { left: "74%", top: "48%" },
        { left: "22%", top: "78%" },
      ];

  return (
    <div
      ref={ref}
      aria-hidden
      className="relative mx-auto h-44 w-[200px] sm:h-56"
    >
      <svg
        viewBox="0 0 200 200"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
        className={`h-full w-full overflow-visible ${flip ? "-scale-x-100" : ""}`}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0" style={{ stopColor: "var(--color-accent)" }} />
            <stop offset="0.55" style={{ stopColor: "var(--color-accent-bright)" }} />
            <stop offset="1" style={{ stopColor: "var(--color-glow)" }} />
          </linearGradient>
          <filter id={glowId} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Faint tracks */}
        {[MAIN, BRANCH_A, BRANCH_B].map((d) => (
          <path key={d} d={d} stroke="var(--color-line)" strokeWidth="1.4" />
        ))}

        {/* Scroll-drawn glowing wires */}
        <motion.path
          d={MAIN}
          stroke={`url(#${gradId})`}
          strokeWidth="1.8"
          strokeLinecap="round"
          style={{ pathLength }}
        />
        <motion.path
          d={BRANCH_A}
          stroke="var(--color-accent-bright)"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeOpacity="0.7"
          style={{ pathLength: branchLength }}
        />
        <motion.path
          d={BRANCH_B}
          stroke="var(--color-glow)"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeOpacity="0.7"
          style={{ pathLength: branchLength }}
        />

        {/* Junction + terminal neurons, breathing on their own */}
        {[
          { cx: 70, cy: 90, r: 3, dur: "2.6s" },
          { cx: 150, cy: 140, r: 3, dur: "3.1s" },
          { cx: 28, cy: 135, r: 2.4, dur: "2.2s" },
          { cx: 184, cy: 178, r: 2.4, dur: "2.9s" },
        ].map((n) => (
          <motion.circle
            key={`${n.cx}-${n.cy}`}
            cx={n.cx}
            cy={n.cy}
            r={n.r}
            fill="var(--color-accent-bright)"
            filter={`url(#${glowId})`}
            style={{ opacity: nodeOpacity }}
          >
            <animate
              attributeName="r"
              values={`${n.r};${n.r * 1.7};${n.r}`}
              dur={n.dur}
              repeatCount="indefinite"
            />
          </motion.circle>
        ))}

        {/* Data packets flowing continuously (SMIL — runs without any input) */}
        <circle r="2.6" fill="var(--color-glow)" filter={`url(#${glowId})`}>
          <animateMotion dur="3.2s" repeatCount="indefinite" path={MAIN} />
        </circle>
        <circle r="2" fill="var(--color-accent-bright)" filter={`url(#${glowId})`}>
          <animateMotion dur="4.6s" begin="1.4s" repeatCount="indefinite" path={MAIN} />
        </circle>
        <circle r="1.8" fill="var(--color-accent-bright)" filter={`url(#${glowId})`}>
          <animateMotion dur="2.7s" begin="0.5s" repeatCount="indefinite" path={BRANCH_A} />
        </circle>
        <circle r="1.8" fill="var(--color-glow)" filter={`url(#${glowId})`}>
          <animateMotion dur="3s" begin="1.8s" repeatCount="indefinite" path={BRANCH_B} />
        </circle>
      </svg>

      {/* Flickering code glyphs */}
      {GLYPHS.map((g, i) => (
        <motion.span
          key={g}
          animate={{ opacity: [0.12, 0.55, 0.12] }}
          transition={{ duration: 2.2 + i * 0.7, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
          style={glyphPositions[i]}
          className="absolute font-mono text-[10px] text-accent-bright"
        >
          {g}
        </motion.span>
      ))}
    </div>
  );
}
