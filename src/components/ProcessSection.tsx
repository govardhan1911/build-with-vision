"use client";

import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

export function ProcessSection() {
  return (
    <section id="process" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Our Development Process"
          title="A Transparent Roadmap From Idea to Launch"
          subtitle="Every project follows a structured, collaborative workflow so you always know what we are building and what comes next."
        />

        <div className="relative mt-16">
          {/* Desktop Vertical Connector Line */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-6 hidden w-px bg-gradient-to-b from-blue-500/60 via-purple-500/60 to-cyan-500/20 md:left-1/2 md:block"
          />

          <div className="space-y-8 md:space-y-12">
            {PROCESS_STEPS.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className={`relative flex flex-col md:flex-row md:items-center ${
                    isEven ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  {/* Step Node */}
                  <div className="mb-3 flex items-center gap-3 md:absolute md:left-1/2 md:mb-0 md:-translate-x-1/2">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-blue-400/50 bg-[#070d1f] text-sm font-bold text-cyan-300 shadow-lg shadow-blue-600/25">
                      {item.step}
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-blue-300 md:hidden">
                      Step {item.step}
                    </span>
                  </div>

                  {/* Step Card */}
                  <div
                    className={`glass-card glass-card-hover w-full rounded-3xl p-6 sm:p-7 md:w-[45%] ${
                      isEven ? "md:mr-auto" : "md:ml-auto"
                    }`}
                  >
                    <span className="hidden text-xs font-semibold uppercase tracking-wider text-cyan-400 md:inline-block">
                      Step {item.step}
                    </span>
                    <h3 className="mt-1 text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
