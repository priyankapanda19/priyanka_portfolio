"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { profile, socials } from "@/lib/data";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { GithubIcon, LinkedinIcon } from "./icons";

const contactSocials = [
  { href: socials.github, label: "GitHub", Icon: GithubIcon },
  { href: socials.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
];

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-10">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="glass relative overflow-hidden p-10 text-center sm:p-16"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-accent/15 blur-3xl"
        />

        <motion.p variants={fadeUp} className="eyebrow relative mb-4">
          POST /contact
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="text-gradient relative font-display text-3xl font-bold tracking-tight sm:text-5xl"
        >
          Let&apos;s Build Something
        </motion.h2>
        <motion.p
          variants={fadeUp}
          className="relative mx-auto mt-5 max-w-xl text-ink-muted"
        >
          I&apos;m open to backend engineering roles and interesting projects.
          Whether you have a question, an opportunity, or just want to say hi —
          my inbox is open.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="relative mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-accent px-6 py-3.5 font-medium text-deep shadow-[0_0_28px_rgba(45,212,191,0.35)] transition-all duration-300 hover:bg-accent-bright hover:shadow-[0_0_40px_rgba(45,212,191,0.5)]"
          >
            <Mail size={18} />
            {profile.email}
          </a>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="relative mt-9 flex items-center justify-center gap-3"
        >
          {contactSocials.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="glass glass-hover flex h-11 w-11 cursor-pointer items-center justify-center text-ink-muted hover:text-accent-bright"
            >
              <Icon size={19} />
            </a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
