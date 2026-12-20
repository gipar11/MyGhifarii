"use client";
import { motion } from "motion/react";
import { Mail, ArrowRight } from "lucide-react";
import { FaWhatsapp, FaLinkedin, FaGithub } from "react-icons/fa";
import { dictionary } from "@/app/data/dictionary";
import { useState } from "react";

export default function Contact({ lang }: { lang: "ID" | "EN" }) {
  const t = dictionary[lang].contact;
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");

    const formData = new FormData(event.currentTarget);
    formData.append("access_key", "d8872d56-ac99-4778-b01a-0ba792d8edfe");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: json,
      });
      const result = await response.json();

      if (result.success) {
        setStatus("success");
        (event.target as HTMLFormElement).reset();
        setTimeout(() => setStatus("idle"), 3000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="py-24 relative z-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">

        <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-6 bg-cyan-300 rounded-full shadow-[0_0_12px_#00E5C8]" />
            <span className="text-cyan-300 font-medium tracking-wide">{lang === "ID" ? "Kontak" : "Contact"}</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 leading-tight">{t.title}</h2>
          <p className="text-textMuted text-lg mb-8 max-w-sm">{t.desc}</p>

          <div className="flex flex-col gap-4 mb-8">
            <a href="mailto:jirikilukashi@gmail.com" className="flex items-center gap-4 text-textMuted hover:text-cyan-300 transition-colors group">
              <div className="glass-card w-10 h-10 rounded-full flex items-center justify-center group-hover:border-cyan-400/50 transition-colors"><Mail size={18} /></div>
              <span className="font-medium">jirikilukashi@gmail.com</span>
            </a>

            <a href="https://wa.me/6285210151369" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-textMuted hover:text-green-400 transition-colors group">
              <div className="glass-card w-10 h-10 rounded-full flex items-center justify-center group-hover:border-green-400/50 transition-colors"><FaWhatsapp size={18} /></div>
              <span className="font-medium">+62 852-1015-1369</span>
            </a>

            <a href="https://www.linkedin.com/in/muhammad-ghifari-ar-rozaq/" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-textMuted hover:text-blue-400 transition-colors group">
              <div className="glass-card w-10 h-10 rounded-full flex items-center justify-center group-hover:border-blue-400/50 transition-colors"><FaLinkedin size={18} /></div>
              <span className="font-medium">muhammad-ghifari-ar-rozaq</span>
            </a>

            <a href="https://github.com/gipar11" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-textMuted hover:text-cyan-300 transition-colors group">
              <div className="glass-card w-10 h-10 rounded-full flex items-center justify-center group-hover:border-cyan-400/50 transition-colors"><FaGithub size={18} /></div>
              <span className="font-medium">github.com/gipar11</span>
            </a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="glass-card-strong p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-sm font-medium text-textMuted mb-1.5 block">{t.name}</label>
              <input type="text" name="name" required className="glass-input" />
            </div>
            <div>
              <label className="text-sm font-medium text-textMuted mb-1.5 block">{t.email}</label>
              <input type="email" name="email" required className="glass-input" />
            </div>
            <div>
              <label className="text-sm font-medium text-textMuted mb-1.5 block">{t.message}</label>
              <textarea name="message" required rows={4} className="glass-input resize-none"></textarea>
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="mt-2 w-full py-3 rounded-xl flex items-center justify-center gap-2 font-semibold text-cyan-200 border border-cyan-400/60 bg-cyan-400/10 hover:bg-cyan-400/20 hover:shadow-[0_0_25px_rgba(0,229,200,0.35)] transition-all disabled:opacity-50"
            >
              {status === "loading" ? "Mengirim..." : status === "success" ? "Pesan Terkirim!" : status === "error" ? "Gagal, Coba Lagi" : t.btnSend}
              <ArrowRight size={18} />
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
}