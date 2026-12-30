"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X, CheckCircle2, Sparkles } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Our Projects"
          title="Sample Portfolio & Solution Showcases"
          subtitle="Explore realistic sample projects that illustrate our engineering quality, UI craft, and architecture across industries. Live client case studies will be added here as projects launch."
        />

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-card glass-card-hover group flex flex-col overflow-hidden rounded-3xl"
            >
              {/* Project Preview Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-800/80 bg-[#050b1a]">
                <Image
                  src={project.image}
                  alt={`${project.name} preview`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                  {project.isSample && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-purple-400/40 bg-[#070d1f]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-purple-300 backdrop-blur-md">
                      <Sparkles className="h-3 w-3" />
                      Sample Project
                    </span>
                  )}
                  <span className="rounded-full border border-blue-400/30 bg-[#070d1f]/85 px-3 py-1 text-[11px] font-medium text-cyan-300 backdrop-blur-md">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {project.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {project.shortDescription}
                  </p>

                  {/* Tech Stack */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-slate-800/80 pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600/90 to-purple-600/90 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:from-blue-500 hover:to-purple-500"
                  >
                    View Project
                    <ExternalLink className="h-4 w-4" />
                  </button>
                  <Link
                    href="#contact"
                    className="text-xs font-semibold text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    Request Similar Build →
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-900/80 text-slate-300 transition-colors hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center gap-2 pr-10">
                {selectedProject.isSample && (
                  <span className="rounded-full border border-purple-400/40 bg-purple-500/15 px-3 py-1 text-xs font-semibold text-purple-300">
                    Sample Project Showcase
                  </span>
                )}
                <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
                  {selectedProject.category}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-4 text-2xl font-bold text-white"
              >
                {selectedProject.name}
              </h3>

              <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-800">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.name}
                  fill
                  className="object-cover"
                />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {selectedProject.fullDescription}
              </p>

              <div className="mt-6">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                  Key Capabilities Demonstrated
                </h4>
                <ul className="mt-3 space-y-2">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-medium text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 border-t border-slate-800 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-xl border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-300 transition-colors hover:bg-slate-800"
                >
                  Close
                </button>
                <Link
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25"
                >
                  Build Something Similar
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
