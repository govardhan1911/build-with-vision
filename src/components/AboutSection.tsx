"use client";

import { motion } from "framer-motion";
import { Compass, Eye, CheckCircle2 } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="About Us"
          title={ABOUT_CONTENT.heading}
          subtitle={ABOUT_CONTENT.description}
        />

        {/* Mission & Vision */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="glass-card glass-card-hover rounded-3xl p-7 sm:p-8"
          >
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600/30 to-cyan-500/20 text-cyan-300 ring-1 ring-blue-500/30">
              <Compass className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-2xl font-bold text-white">Our Mission</h3>
            <p className="mt-3 leading-relaxed text-slate-300">
              {ABOUT_CONTENT.mission}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card glass-card-hover rounded-3xl p-7 sm:p-8"
          >
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600/30 to-indigo-500/20 text-purple-300 ring-1 ring-purple-500/30">
              <Eye className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-2xl font-bold text-white">Our Vision</h3>
            <p className="mt-3 leading-relaxed text-slate-300">
              {ABOUT_CONTENT.vision}
            </p>
          </motion.div>
        </div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-10 glass-card rounded-3xl p-7 sm:p-10"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <h3 className="text-2xl font-bold text-white">Our Values</h3>
            <p className="text-sm text-slate-400">
              Principles that guide every line of code and client conversation
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {ABOUT_CONTENT.values.map((val, index) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-5 transition-colors hover:border-blue-500/40"
              >
                <CheckCircle2 className="h-5 w-5 text-cyan-400" />
                <h4 className="mt-3 text-base font-bold text-white">
                  {val.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {val.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
