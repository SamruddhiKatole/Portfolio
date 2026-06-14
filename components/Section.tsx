"use client";

import { motion } from "framer-motion";

export default function Section({
  id,
  index,
  eyebrow,
  title,
  children,
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mb-12"
      >
        <div className="mb-3 flex items-center gap-3">
          <span className="font-mono text-xs text-amber">{index}</span>
          <span className="h-px w-10 bg-amber/40" />
          <span className="eyebrow">{eyebrow}</span>
        </div>
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
          {title}
        </h2>
      </motion.div>
      {children}
    </section>
  );
}
