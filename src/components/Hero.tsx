"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { profile, socials } from "@/lib/data";
import { fadeUp, letterFlip, stagger, staggerFast } from "@/lib/motion";
import { GithubIcon, LinkedinIcon } from "./icons";

const socialLinks = [
  { href: socials.github, label: "GitHub", Icon: GithubIcon },
  { href: socials.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
];

function FlipName({ text }: { text: string }) {
  return (
    <motion.h1
      variants={staggerFast}
      aria-label={text}
      style={{ perspective: 600 }}
      className="text-gradient font-display text-5xl font-bold tracking-tight sm:text-7xl"
    >
      {text.split("").map((ch, i) => (
        <motion.span
          key={`${ch}-${i}`}
          variants={letterFlip}
          className="inline-block"
          style={{ transformOrigin: "50% 100%" }}
        >
          {ch === " " ? " " : ch}
        </motion.span>
      ))}
    </motion.h1>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  /* Mouse parallax: -0.5..0.5 from section center */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 60, damping: 20 };
  const blobX = useSpring(useTransform(mx, [-0.5, 0.5], [-40, 40]), spring);
  const blobY = useSpring(useTransform(my, [-0.5, 0.5], [-30, 30]), spring);
  const blobXInv = useSpring(useTransform(mx, [-0.5, 0.5], [50, -50]), spring);
  const blobYInv = useSpring(useTransform(my, [-0.5, 0.5], [35, -35]), spring);
  const contentRX = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), spring);
  const contentRY = useSpring(useTransform(mx, [-0.5, 0.5], [-4, 4]), spring);

  /* Scroll-linked: hero content drifts up and fades as you scroll away */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  function handleMouse(e: React.MouseEvent<HTMLElement>) {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouse}
      className="relative flex min-h-dvh items-center justify-center overflow-hidden px-6"
    >
      {/* Parallax ambient blobs */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <motion.div
          style={{ x: blobX, y: blobY }}
          className="absolute left-[12%] top-[18%] h-72 w-72 rounded-full bg-accent/20 blur-3xl"
        />
        <motion.div
          style={{ x: blobXInv, y: blobYInv }}
          className="absolute right-[10%] top-[35%] h-80 w-80 rounded-full bg-glow/10 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, 40, -40, 0], y: [0, -30, 40, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[10%] left-[35%] h-64 w-64 rounded-full bg-accent-bright/10 blur-3xl"
        />
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        style={{
          y: contentY,
          opacity: contentOpacity,
          rotateX: contentRX,
          rotateY: contentRY,
          transformPerspective: 1200,
        }}
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        <motion.p variants={fadeUp} className="eyebrow mb-5">
          $ whoami
        </motion.p>

        <FlipName text={profile.name} />

        <motion.h2
          variants={fadeUp}
          className="text-gradient-accent mt-4 font-display text-2xl font-semibold tracking-tight sm:text-4xl"
        >
          {profile.role} · {profile.tagline}
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg"
        >
          {profile.summary}
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-accent px-6 py-3.5 font-medium text-deep shadow-[0_0_28px_rgba(45,212,191,0.35)] transition-shadow duration-300 hover:shadow-[0_0_44px_rgba(45,212,191,0.55)]"
          >
            View My Work
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </motion.a>
          <motion.a
            href={profile.resumeFile}
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="glass glass-hover inline-flex cursor-pointer items-center gap-2 px-6 py-3.5 font-medium text-ink"
          >
            <Download size={18} />
            Resume
          </motion.a>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mt-12 flex items-center justify-center gap-3"
        >
          {socialLinks.map(({ href, label, Icon }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={label}
              whileHover={{ y: -4, scale: 1.12, rotate: 3 }}
              whileTap={{ scale: 0.92 }}
              className="glass glass-hover flex h-11 w-11 cursor-pointer items-center justify-center text-ink-muted hover:text-accent-bright"
            >
              <Icon size={19} />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        aria-hidden
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-9 w-5 rounded-full border border-ink-muted/40 p-1"
        >
          <div className="mx-auto h-2 w-1 rounded-full bg-accent-bright" />
        </motion.div>
      </motion.div>
    </section>
  );
}
