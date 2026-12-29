"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export default function SectionHeading({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="mb-12"
    >
      <motion.p variants={fadeUp} className="eyebrow mb-3">
        {eyebrow}
      </motion.p>
      <motion.h2
        variants={fadeUp}
        className="text-gradient font-display text-3xl font-bold tracking-tight sm:text-4xl"
      >
        {title}
      </motion.h2>
      <motion.div
        variants={fadeUp}
        className="shimmer-line mt-4 h-[3px] w-24 rounded-full"
      />
    </motion.div>
  );
}
