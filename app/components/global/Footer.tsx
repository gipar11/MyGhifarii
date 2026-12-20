import { dictionary } from "@/app/data/dictionary";

export default function Footer({ lang }: { lang: "ID" | "EN" }) {
  const t = dictionary[lang].footer;

  return (
    <footer className="relative z-10 pt-8 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="glass-card flex flex-col md:flex-row items-center justify-between gap-4 px-6 py-5 rounded-2xl text-sm text-textMuted">
          <p>© 2026 GHIFARI {t}</p>

          <div className="flex items-center gap-4">
            <a href="mailto:jirikilukashi@gmail.com" className="hover:text-primary transition-colors">
              Email
            </a>
            <a href="https://github.com/gipar11" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/muhammad-ghifari-ar-rozaq/" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}