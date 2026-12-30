"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Layers, Code2, Cpu } from "lucide-react";
import { COMPANY_INFO } from "@/data/site";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#030712] pt-28 pb-20 sm:pt-32"
    >
      {/* Animated Tech Grid */}
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-70" />

      {/* Animated Glowing Gradient Orbs */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.35, 0.5, 0.35],
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-28 -left-28 h-[420px] w-[420px] rounded-full bg-blue-600/30 blur-[120px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1, 1.18, 1],
          opacity: [0.3, 0.45, 0.3],
          x: [0, -30, 0],
          y: [0, 30, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-0 -bottom-24 h-[460px] w-[460px] rounded-full bg-purple-600/30 blur-[130px]"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Content */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-blue-300 uppercase sm:text-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            <span>{COMPANY_INFO.brandBanner}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]"
          >
            Turning Your Vision Into{" "}
            <span className="text-gradient">Powerful Digital Solutions.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg lg:text-xl"
          >
            We transform ideas into innovative websites, web applications and
            software solutions that help businesses grow.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <Link
              href="#services"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-md transition-all hover:border-blue-500/60 hover:bg-slate-800/80"
            >
              Explore Our Services
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:scale-[1.02] hover:from-blue-500 hover:to-purple-500 hover:shadow-blue-500/45"
            >
              Start Your Project
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          {/* Target Audience Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-10 border-t border-slate-800/80 pt-6"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Built for startups, SMBs, hospitality, education & global businesses
            </p>
          </motion.div>
        </div>

        {/* Right Visual Card with Official Logo & Floating Tech Elements */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative lg:col-span-5"
        >
          <div className="glass-card relative mx-auto max-w-md rounded-3xl p-6 sm:p-8">
            <div className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br from-blue-500/20 via-transparent to-purple-500/20" />

            <div className="relative flex flex-col items-center text-center">
              <div className="relative overflow-hidden rounded-2xl border border-blue-400/30 bg-white p-2 shadow-2xl shadow-blue-500/20">
                <Image
                  src={COMPANY_INFO.logoPath}
                  alt={`${COMPANY_INFO.name} Official Logo`}
                  width={220}
                  height={220}
                  priority
                  className="h-44 w-44 rounded-xl object-contain sm:h-52 sm:w-52"
                />
              </div>

              <h2 className="mt-6 text-xl font-bold text-white">
                {COMPANY_INFO.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-cyan-300">
                {COMPANY_INFO.tagline}
              </p>

              <div className="mt-6 grid w-full grid-cols-3 gap-3 text-left">
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                  <Code2 className="h-4 w-4 text-blue-400" />
                  <p className="mt-2 text-xs font-semibold text-white">Web Apps</p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                  <Cpu className="h-4 w-4 text-purple-400" />
                  <p className="mt-2 text-xs font-semibold text-white">Software</p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                  <Layers className="h-4 w-4 text-cyan-400" />
                  <p className="mt-2 text-xs font-semibold text-white">SaaS & UI</p>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Badge 1 */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="glass-card absolute -top-4 -right-2 hidden rounded-2xl px-4 py-2.5 sm:block"
          >
            <p className="text-xs font-semibold text-cyan-300">Next.js & TypeScript</p>
          </motion.div>

          {/* Floating Badge 2 */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="glass-card absolute -bottom-4 -left-2 hidden rounded-2xl px-4 py-2.5 sm:block"
          >
            <p className="text-xs font-semibold text-purple-300">Custom Digital Solutions</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
