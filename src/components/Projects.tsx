"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Folder, Sparkles } from "lucide-react";
import { projects } from "@/lib/data";
import { enter3d, stagger, viewportOnce } from "@/lib/motion";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-10">
      <SectionHeading eyebrow="GET /projects" title="Things I've Built" />

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        style={{ perspective: 1400 }}
        className="grid gap-6 md:grid-cols-2"
      >
        {projects.map((project) => (
          <motion.article key={project.name} variants={enter3d} className="h-full">
            <TiltCard max={7} className="h-full">
              <div className="glass glass-hover flex h-full flex-col p-6 sm:p-8">
            <div className="flex items-start justify-between">
              <span className="glass flex h-11 w-11 items-center justify-center text-accent-bright">
                {project.featured ? <Sparkles size={20} /> : <Folder size={20} />}
              </span>
              <span className="font-mono text-xs text-ink-muted">
                {project.period}
              </span>
            </div>

            <h3 className="mt-5 text-xl font-semibold text-ink">
              {project.name}
              <span className="ml-2 text-sm font-normal text-ink-muted">
                — {project.subtitle}
              </span>
            </h3>
            <p className="mt-1 text-sm font-medium text-accent-bright">
              {project.role}
            </p>

            <ul className="mt-4 flex-1 space-y-2.5">
              {project.points.map((point) => (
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

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-ink-muted"
                >
                  {tag}
                </span>
              ))}
            </div>

            {project.links && project.links.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-5">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-xs text-accent-bright transition-colors duration-200 hover:border-accent-bright/40 hover:bg-accent/10"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={13}
                      className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    />
                  </a>
                ))}
              </div>
            )}
              </div>
            </TiltCard>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
