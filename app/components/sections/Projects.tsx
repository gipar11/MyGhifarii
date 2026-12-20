"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, ArrowRight, X, Calendar, UserRound } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projectsData, type Project } from "@/app/data/projects";

const filters = ["All", "Web", "Mobile", "UI/UX"] as const;

export default function Projects() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof filters)[number]>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered =
    activeFilter === "All"
      ? projectsData
      : projectsData.filter((p: Project) => p.type === activeFilter);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setSelected(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selected ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-1 h-5 bg-cyan-300 rounded-full shadow-[0_0_12px_#00E5C8]" />
              <span className="text-cyan-300 font-medium tracking-wide text-sm">
                My Projects
              </span>
            </div>
            <h2 className="text-4xl font-heading font-bold mb-2">
              Some of My Works
            </h2>
            <p className="text-textMuted max-w-md">
              A collection of projects I&apos;ve built, from academic assignments
              to personal projects.
            </p>
          </motion.div>

          <div className="glass-card flex gap-2 p-1.5 rounded-full">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  activeFilter === filter
                    ? "bg-cyan-400/15 text-cyan-200 border border-cyan-400/50"
                    : "text-textMuted hover:text-cyan-200"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <motion.button
                key={project.title}
                layout
                type="button"
                onClick={() => setSelected(project)}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="glass-card group text-left overflow-hidden hover:border-cyan-400/50 hover:shadow-[0_0_30px_rgba(0,229,200,0.2)] transition-all cursor-pointer flex flex-col"
              >
                <div
                  className={`h-48 ${project.imgColor} relative flex items-center justify-center border-b border-white/10 overflow-hidden`}
                >
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-3/4 h-3/4 bg-[#050b10]/80 rounded-t-lg border border-white/10 shadow-2xl flex flex-col p-2 gap-2">
                      <div className="w-full h-4 bg-white/10 rounded flex items-center px-2 gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                        <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                      </div>
                      <div className="flex gap-2 h-full">
                        <div className="w-1/4 h-full bg-white/10 rounded" />
                        <div className="w-3/4 h-full bg-white/10 rounded" />
                      </div>
                    </div>
                  )}

                  <div className="absolute top-4 right-4 bg-[#050b10]/80 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 border border-cyan-400/30">
                    <ExternalLink size={16} className="text-cyan-300" />
                  </div>

                  <span className="absolute top-4 left-4 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#050b10]/80 border border-cyan-400/30 text-cyan-200">
                    {project.type}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <span className="text-xs font-medium text-cyan-300 mb-2 block">
                    {project.tech}
                  </span>
                  <h3 className="text-xl font-bold font-heading mb-2 group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-textMuted">{project.desc}</p>

                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-cyan-200/90 group-hover:gap-2 transition-all">
                    Lihat detail <ArrowRight size={14} />
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-12 flex justify-start">
          <a
            href="https://github.com/gipar11"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-cyan-200 border border-cyan-400/60 bg-cyan-400/5 hover:bg-cyan-400/15 hover:shadow-[0_0_20px_rgba(0,229,200,0.35)] transition-all"
          >
            View All Projects <ArrowRight size={18} />
          </a>
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setSelected(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card-strong relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#050b10]/80 border border-white/15 text-textMuted hover:text-cyan-300 hover:border-cyan-400/50 transition-all"
                aria-label="Tutup"
              >
                <X size={18} />
              </button>

              <div
                className={`relative h-56 md:h-72 w-full ${selected.imgColor} flex items-center justify-center overflow-hidden rounded-t-3xl border-b border-white/10`}
              >
                {selected.image ? (
                  <img
                    src={selected.image}
                    alt={selected.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-2/3 h-2/3 bg-[#050b10]/80 rounded-t-lg border border-white/10 shadow-2xl flex flex-col p-3 gap-2">
                    <div className="w-full h-5 bg-white/10 rounded flex items-center px-2 gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-red-500" />
                      <div className="w-2 h-2 rounded-full bg-yellow-500" />
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                    </div>
                    <div className="flex gap-2 h-full">
                      <div className="w-1/4 h-full bg-white/10 rounded" />
                      <div className="w-3/4 h-full bg-white/10 rounded" />
                    </div>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050b10] via-transparent to-transparent" />
              </div>

              <div className="p-6 md:p-8">
                <span className="text-xs font-medium text-cyan-300 block mb-2">
                  {selected.tech}
                </span>
                <h3 className="text-2xl md:text-3xl font-heading font-bold mb-4">
                  {selected.title}
                </h3>

                <div className="flex flex-wrap gap-4 mb-5 text-xs text-textMuted">
                  {selected.year && (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={14} className="text-cyan-300" />
                      {selected.year}
                    </span>
                  )}
                  {selected.role && (
                    <span className="inline-flex items-center gap-1.5">
                      <UserRound size={14} className="text-cyan-300" />
                      {selected.role}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-cyan-400/30 bg-cyan-400/5 text-cyan-200">
                    {selected.type}
                  </span>
                </div>

                <p className="text-textMuted leading-relaxed mb-6">
                  {selected.detail}
                </p>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={selected.link}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-cyan-200 border border-cyan-400/60 bg-cyan-400/10 hover:bg-cyan-400/20 hover:shadow-[0_0_25px_rgba(0,229,200,0.35)] transition-all"
                  >
                    Lihat Hasil Project <ExternalLink size={16} />
                  </a>

                  {selected.repo && (
                    <a
                      href={selected.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="glass-card flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-textMain hover:border-cyan-400/50 transition-all"
                    >
                      <FaGithub size={16} /> Repository
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}