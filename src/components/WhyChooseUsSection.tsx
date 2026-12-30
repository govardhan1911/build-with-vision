"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Sliders,
  Smartphone,
  ShieldCheck,
  Users,
  Headphones,
} from "lucide-react";
import { WHY_CHOOSE_US, type WhyChooseItem } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

const ICON_MAP: Record<WhyChooseItem["iconName"], React.ElementType> = {
  Sparkles,
  Sliders,
  Smartphone,
  ShieldCheck,
  Users,
  Headphones,
};

export function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="relative bg-[#050b1a]/60 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Why Choose Us"
          title="Engineering Reliability Meets Creative Precision"
          subtitle="We partner closely with founders, institutions, and growing businesses to build software that is easy to use, effortless to maintain, and built to last."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((benefit, idx) => {
            const Icon = ICON_MAP[benefit.iconName];
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-card glass-card-hover rounded-3xl p-7"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-blue-400 ring-1 ring-blue-500/30">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">
                  {benefit.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
