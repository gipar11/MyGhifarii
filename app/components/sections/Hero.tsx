"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowRight, Download, User, Mail } from "lucide-react";
import { dictionary } from "@/app/data/dictionary";
import { useRef } from "react";

export default function Hero({ lang }: { lang: "ID" | "EN" }) {
  const t = dictionary[lang].hero;

  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 120, damping: 20 });
  const sy = useSpring(y, { stiffness: 120, damping: 20 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-5, 5]);
  const translateX = useTransform(sx, [-0.5, 0.5], [-8, 8]);
  const translateY = useTransform(sy, [-0.5, 0.5], [-8, 8]);

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }
  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <section
      id="beranda"
      className="relative min-h-screen flex items-center pt-28 pb-0 overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-cyan-500/10 rounded-full blur-[150px] -z-10" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-[120px] -z-10" />

      {/* Grid halus */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 w-full relative pb-0">

        {/* ===== BACKDROP KOTAK KACA DI BELAKANG FOTO ===== */}
        <div className="relative md:absolute md:left-1/2 md:-translate-x-1/2 md:bottom-0 z-0 hidden md:block">
          {/* Kotak kaca besar belakang kiri */}
          <div className="absolute -left-[220px] bottom-[80px] w-[420px] h-[300px] rounded-3xl glass-card opacity-60" />
          {/* Kotak kaca belakang kanan */}
          <div className="absolute left-[60px] bottom-[40px] w-[280px] h-[360px] rounded-3xl glass-card opacity-50" />
          {/* Kubus/aksen garis cyan tipis */}
          <div className="absolute -left-[190px] bottom-[110px] w-24 h-24 rounded-xl border border-cyan-400/30 rotate-12" />
        </div>

        {/* ===== FOTO TENGAH (di depan backdrop, belakang panel) ===== */}
        <motion.div
          initial={{ opacity: 0, scale: 1.06, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.1, delay: 2.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative md:absolute md:left-1/2 md:-translate-x-1/2 md:bottom-0 z-10 flex justify-center"
        >
          <motion.div
            ref={ref}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            style={{ rotateX, rotateY, transformPerspective: 1000 }}
            className="relative w-[340px] md:w-[460px] h-[420px] md:h-[600px] cursor-pointer"
          >
            <motion.div
              style={{ x: translateX, y: translateY }}
              className="absolute inset-0"
            >
              <img
                src="/foto-ghifar.png"
                alt="Foto Ghifari"
                className="w-full h-full object-contain object-bottom drop-shadow-[0_0_60px_rgba(0,229,200,0.35)]"
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* ===== OVERLAP PANELS (di depan foto) ===== */}
        <div className="relative z-20 grid md:grid-cols-12 gap-6 items-end">

          {/* PANEL KIRI */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 2.5 }}
            className="md:col-span-5"
          >
            <div className="glass-card relative p-6 md:p-8 rounded-3xl md:mr-[-140px]">
              <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent" />
              <div className="absolute top-6 left-0 w-px h-24 bg-gradient-to-b from-cyan-400/60 to-transparent" />

              <p className="text-cyan-300/90 font-medium mb-3 text-xs tracking-widest uppercase">
                {t.greeting}
              </p>

              <h1 className="text-4xl md:text-5xl font-heading font-bold leading-[1.05] mb-4 text-textMain">
                Muhammad{" "}
                <span className="text-cyan-300 glow-text">Ghifari</span>
                <br />
                Ar Rozaq
              </h1>

              <p className="text-textMuted text-sm md:text-base mb-4">{t.role}</p>
              <p className="text-textMuted/80 max-w-xs mb-6 text-xs md:text-sm">
                {t.desc}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-cyan-200 border border-cyan-400/60 bg-cyan-400/5 hover:bg-cyan-400/15 hover:shadow-[0_0_20px_rgba(0,229,200,0.35)] transition-all"
                >
                  {t.btnProject} <ArrowRight size={16} />
                </a>

                <a
                  href="/CV Muhammad Ghifari Ar Rozaq.pdf"
                  target="_blank"
                  className="glass-card flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-textMain hover:border-cyan-400/50 transition-all"
                >
                  {t.btnCv} <Download size={16} />
                </a>
              </div>
            </div>
          </motion.div>

          <div className="hidden md:block md:col-span-2" />

                    {/* PANEL KANAN: About + Contact compact */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 2.9 }}
            className="md:col-span-5 flex flex-col gap-4 max-w-sm md:ml-10 md:translate-x-16"
          >
            <div className="glass-card p-4 rounded-2xl">
              <div className="flex items-center gap-2 mb-2">
                <User size={14} className="text-cyan-300" />
                <span className="text-[11px] uppercase tracking-wider text-cyan-200/90">
                  About
                </span>
              </div>
              <p className="text-xs text-textMuted leading-relaxed mb-3">
                Fullstack Web • UI/UX • Data Analyst. Building digital solutions
                with clean code and sharp design.
              </p>
              <a
                href="#projects"
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-cyan-200 border border-cyan-400/40 rounded-full px-3 py-1 hover:bg-cyan-400/10 transition"
              >
                VIEW PROJECTS <ArrowRight size={12} />
              </a>
            </div>

            <div className="glass-card-strong p-4 rounded-2xl">
              <div className="flex items-center gap-2 mb-2">
                <Mail size={14} className="text-cyan-300" />
                <span className="text-[11px] uppercase tracking-wider text-cyan-200/90">
                  Contact
                </span>
              </div>
              <p className="text-xs text-textMuted mb-2 truncate">
                jirikilukashi@gmail.com
              </p>
              <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-2/3 bg-gradient-to-r from-cyan-400 to-blue-400" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}