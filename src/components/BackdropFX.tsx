"use client";

import { motion } from "framer-motion";

/* ---------- Floating code lines ---------- */

const CODE_LINES = [
  { text: "const token = jwt.sign({ id }, SECRET)", left: "4%", duration: 38, delay: 0 },
  { text: "POST /api/v1/auth/login → 200 OK", left: "18%", duration: 46, delay: 6 },
  { text: "router.use(authMiddleware)", left: "30%", duration: 42, delay: 14 },
  { text: "db.users.findOne({ email }).select('+pwd')", left: "44%", duration: 50, delay: 3 },
  { text: "await s3.putObject({ Bucket, Key, Body })", left: "58%", duration: 40, delay: 19 },
  { text: "const spin = engine.evaluate(reels, bet)", left: "70%", duration: 44, delay: 9 },
  { text: 'socket.emit("game:result", payload)', left: "82%", duration: 48, delay: 24 },
  { text: "await strapi.find('courses', { populate })", left: "10%", duration: 52, delay: 28 },
  { text: "GET /health → 200 · 18ms", left: "52%", duration: 36, delay: 32 },
  { text: "res.status(201).json({ data })", left: "90%", duration: 41, delay: 12 },
];

function FloatingCode() {
  return (
    <>
      {CODE_LINES.map((line, i) => (
        <motion.span
          key={line.text}
          initial={{ y: "10vh", opacity: 0 }}
          animate={{ y: "-130vh", opacity: [0, 0.4, 0.4, 0] }}
          transition={{
            duration: line.duration,
            delay: line.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ left: line.left, top: "100%" }}
          className={`absolute whitespace-nowrap font-mono text-[11px] text-accent-bright/60 ${
            i % 2 === 0 ? "" : "hidden sm:block"
          }`}
        >
          {line.text}
        </motion.span>
      ))}
    </>
  );
}

/* ---------- Drifting backend glyph icons ---------- */

function DbIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-full w-full">
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
      <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
    </svg>
  );
}

function ServerIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-full w-full">
      <rect x="3" y="3" width="18" height="7" rx="1.5" />
      <rect x="3" y="14" width="18" height="7" rx="1.5" />
      <circle cx="7" cy="6.5" r="0.8" fill="currentColor" />
      <circle cx="7" cy="17.5" r="0.8" fill="currentColor" />
    </svg>
  );
}

function TerminalIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-full w-full">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m7 9 3 3-3 3" />
      <path d="M13 15h4" />
    </svg>
  );
}

function GraphIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-full w-full">
      <circle cx="5" cy="6" r="2.2" />
      <circle cx="19" cy="6" r="2.2" />
      <circle cx="12" cy="18" r="2.2" />
      <path d="M6.8 7.4 10.5 16M17.2 7.4 13.5 16M7.2 6h9.6" />
    </svg>
  );
}

function BracesIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-full w-full">
      <path d="M8 3c-2 0-3 1-3 3v3c0 1.5-1 2.5-2.5 3C4 12.5 5 13.5 5 15v3c0 2 1 3 3 3" />
      <path d="M16 3c2 0 3 1 3 3v3c0 1.5 1 2.5 2.5 3-1.5.5-2.5 1.5-2.5 3v3c0 2-1 3-3 3" />
    </svg>
  );
}

function CloudIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-full w-full">
      <path d="M17.5 19a4.5 4.5 0 0 0 .42-8.98 7 7 0 0 0-13.36 2.04A4 4 0 0 0 6 19.9h11.5Z" />
    </svg>
  );
}

function BranchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-full w-full">
      <circle cx="6" cy="5" r="2.2" />
      <circle cx="6" cy="19" r="2.2" />
      <circle cx="18" cy="9" r="2.2" />
      <path d="M6 7.2v9.6M6 12c6 0 9-1 12-5.8" />
    </svg>
  );
}

const ICONS = [
  { El: DbIcon, left: "6%", top: "22%", size: 44, dur: 9, rot: 8 },
  { El: ServerIcon, left: "88%", top: "16%", size: 40, dur: 11, rot: -6 },
  { El: GraphIcon, left: "78%", top: "58%", size: 52, dur: 10, rot: 10 },
  { El: TerminalIcon, left: "12%", top: "64%", size: 42, dur: 12, rot: -8 },
  { El: BracesIcon, left: "46%", top: "34%", size: 38, dur: 13, rot: 6 },
  { El: CloudIcon, left: "64%", top: "82%", size: 46, dur: 9.5, rot: -10 },
  { El: BranchIcon, left: "28%", top: "86%", size: 40, dur: 11.5, rot: 9 },
];

function DriftingIcons() {
  return (
    <>
      {ICONS.map(({ El, left, top, size, dur, rot }, i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -18, 0], rotate: [0, rot, 0] }}
          transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay: i * 0.9 }}
          style={{ left, top, width: size, height: size }}
          className={`absolute text-ink-muted opacity-[0.14] ${i % 2 ? "hidden md:block" : ""}`}
        >
          <El />
        </motion.div>
      ))}
    </>
  );
}

/* ---------- Horizontal data streams ---------- */

function Streams() {
  return (
    <>
      <div className="absolute left-0 top-[38%] h-px w-full overflow-hidden">
        <div className="stream-dash h-full w-1/3" />
      </div>
      <div className="absolute left-0 top-[72%] h-px w-full overflow-hidden">
        <div
          className="stream-dash h-full w-1/4"
          style={{ animationDuration: "13s", animationDelay: "4s" }}
        />
      </div>
    </>
  );
}

/* ---------- Floating stack badges ---------- */

const BADGES = [
  { text: "Node.js", left: "24%", top: "10%", dur: 8 },
  { text: "Express.js", left: "60%", top: "6%", dur: 10 },
  { text: "TypeScript", left: "38%", top: "58%", dur: 9 },
  { text: "JWT", left: "86%", top: "42%", dur: 11 },
  { text: "MongoDB", left: "8%", top: "46%", dur: 9.5 },
  { text: "PostgreSQL", left: "70%", top: "28%", dur: 8.5 },
  { text: "Socket.io", left: "16%", top: "92%", dur: 10.5 },
  { text: "Firebase", left: "52%", top: "90%", dur: 9 },
  { text: "Strapi", left: "90%", top: "74%", dur: 8 },
  { text: "AWS S3", left: "44%", top: "20%", dur: 11.5 },
  { text: "Lambda", left: "76%", top: "94%", dur: 10 },
  { text: "4+ yrs · backend", left: "30%", top: "38%", dur: 12 },
];

function Badges() {
  return (
    <>
      {BADGES.map((b, i) => (
        <motion.span
          key={b.text}
          animate={{ y: [0, -14, 0], opacity: [0.22, 0.4, 0.22] }}
          transition={{ duration: b.dur, repeat: Infinity, ease: "easeInOut", delay: i * 0.7 }}
          style={{ left: b.left, top: b.top }}
          className={`absolute rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[9px] text-ink-muted ${
            i % 2 ? "hidden sm:block" : ""
          }`}
        >
          {b.text}
        </motion.span>
      ))}
    </>
  );
}

/* ---------- Composite fixed backdrop (ambient only — no panel cards) ---------- */

export default function BackdropFX() {
  return (
    <div aria-hidden className="bg-dotgrid pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <FloatingCode />
      <DriftingIcons />
      <Streams />
      <Badges />
    </div>
  );
}
