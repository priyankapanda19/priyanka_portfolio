"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Server,
  Wrench,
} from "lucide-react";
import { skillGroups } from "@/lib/data";
import { enter3d, stagger, viewportOnce } from "@/lib/motion";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";

const groupIcons = [Code2, Server, BrainCircuit, Database, Cloud, Wrench];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-10">
      <SectionHeading eyebrow="GET /skills" title="What I Work With" />

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        style={{ perspective: 1200 }}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {skillGroups.map((group, i) => {
          const Icon = groupIcons[i % groupIcons.length];
          return (
            <motion.div key={group.title} variants={enter3d} className="h-full">
              <TiltCard max={9} className="h-full">
                <div className="glass glass-hover h-full p-6">
                  <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent-bright">
                  <Icon size={19} />
                </span>
                <h3 className="font-semibold text-ink">{group.title}</h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-ink-muted transition-colors duration-200 hover:border-accent-bright/40 hover:text-ink"
                  >
                    {skill}
                  </span>
                ))}
              </div>
                </div>
              </TiltCard>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
