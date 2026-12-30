"use client";

import { motion } from "framer-motion";
import {
  Globe,
  AppWindow,
  Cpu,
  Palette,
  ShoppingBag,
  Cloud,
  Check,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";
import { SERVICES, type ServiceItem } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

const ICON_MAP: Record<ServiceItem["iconName"], React.ElementType> = {
  Globe,
  AppWindow,
  Cpu,
  Palette,
  ShoppingBag,
  Cloud,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative bg-[#050b1a]/60 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Our Services"
          title="End-to-End Digital Solutions Built for Growth"
          subtitle="From high-converting business websites to custom SaaS platforms, we deliver tailored software engineered for speed, security, and scale."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                whileHover={{ y: -6 }}
                className="glass-card glass-card-hover group flex flex-col justify-between rounded-3xl p-7"
              >
                <div>
                  <div
                    className={`inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br ${service.accent} p-0.5 shadow-lg shadow-blue-950/50`}
                  >
                    <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-[#070d1f]">
                      <Icon className="h-6 w-6 text-white transition-transform duration-300 group-hover:scale-110" />
                    </div>
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-slate-800/80 pt-5">
                    {service.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2.5 text-sm text-slate-300"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/15 text-cyan-400">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-2">
                  <Link
                    href={`#contact?service=${encodeURIComponent(service.title)}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 transition-colors hover:text-cyan-300"
                  >
                    Discuss {service.title}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
