"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "@/lib/data";
import { enterSwing, stagger, viewportOnce } from "@/lib/motion";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl scroll-mt-24 px-6 py-10"
    >
      <SectionHeading eyebrow="GET /experience" title="Where I've Worked" />

      <motion.ol
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        style={{ perspective: 1200 }}
        className="relative space-y-10 border-l border-line pl-8 sm:pl-10"
      >
        {experience.map((job) => (
          <motion.li key={job.company} variants={enterSwing} className="relative">
            <span className="absolute -left-[41px] flex h-6 w-6 items-center justify-center rounded-full border border-accent/50 bg-elevated shadow-[0_0_14px_rgba(45,212,191,0.45)] sm:-left-[49px]">
              <Briefcase size={12} className="text-accent-bright" />
            </span>

            <div className="glass glass-hover p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-semibold text-ink">
                  {job.company}
                </h3>
                <span className="font-mono text-xs text-ink-muted">
                  {job.period}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-accent-bright">
                {job.role} · {job.location}
              </p>
              <ul className="mt-4 space-y-2.5">
                {job.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 text-sm leading-relaxed text-ink-muted"
                  >
                    <span
                      aria-hidden
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-bright/70"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </motion.li>
        ))}
      </motion.ol>
    </section>
  );
}
