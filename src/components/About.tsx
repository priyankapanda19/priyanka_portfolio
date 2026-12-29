"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import { education, profile, stats } from "@/lib/data";
import { enter3d, fadeUp, stagger, viewportOnce } from "@/lib/motion";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";
import CountUp from "./CountUp";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-10">
      <SectionHeading eyebrow="GET /about" title="Who I Am" />

      <div className="grid gap-12 lg:grid-cols-5">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="lg:col-span-3"
        >
          <motion.p
            variants={fadeUp}
            className="text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            I&apos;m a backend engineer who likes building the part of the
            product nobody sees but everybody relies on. Across four years and
            several teams I&apos;ve shipped Node.js and TypeScript services —
            JWT-secured APIs for a legal marketplace, real-time backends for
            live slot games, and content APIs for an e-learning platform.
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            I&apos;m comfortable across the data layer — MongoDB, PostgreSQL,
            MySQL — and on AWS with S3 and Lambda. Lately I&apos;ve been wiring
            LLMs (Groq Mixtral, Llama, GPT) into product backends and using
            Socket.io to make them feel instant.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-ink-muted"
          >
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-accent-bright" />
              {profile.location}
            </span>
            <span className="inline-flex items-center gap-2">
              <GraduationCap size={16} className="text-accent-bright" />
              {education.degree}, {education.school}
              {education.grade ? ` · ${education.grade}` : ""}
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          style={{ perspective: 1000 }}
          className="grid grid-cols-2 gap-4 self-start lg:col-span-2"
        >
          {stats.map((stat) => (
            <motion.div key={stat.label} variants={enter3d}>
              <TiltCard max={14} className="h-full">
                <div className="glass glass-hover h-full p-5 text-center">
                  <CountUp
                    value={stat.value}
                    className="text-gradient-accent font-mono text-3xl font-semibold"
                  />
                  <div className="mt-1.5 text-xs leading-snug text-ink-muted">
                    {stat.label}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
