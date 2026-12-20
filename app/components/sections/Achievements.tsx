"use client";
import { motion } from "motion/react";
import { ArrowRight, Award, Trophy, Medal } from "lucide-react";

const achievementsData = [
  {
    title: "Web Development Certificate",
    date: "Dec 2024",
    icon: <Award className="text-yellow-400 w-8 h-8" />,
    color: "bg-yellow-500/10 border-yellow-500/30",
  },
  {
    title: "UI/UX Design Certificate",
    date: "Aug 2024",
    icon: <Trophy className="text-orange-400 w-8 h-8" />,
    color: "bg-orange-500/10 border-orange-500/30",
  },
  {
    title: "Data Analytics Certificate",
    date: "Jun 2024",
    icon: <Medal className="text-cyan-300 w-8 h-8" />,
    color: "bg-cyan-400/10 border-cyan-400/30",
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 relative z-10">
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
              <span className="text-cyan-300 font-medium tracking-wide text-sm">Achievements</span>
            </div>
            <h2 className="text-4xl font-heading font-bold mb-2">My Certificates<br />& Achievements</h2>
            <p className="text-textMuted max-w-md">A showcase of my learning journey and accomplishments.</p>
          </motion.div>

          <div className="glass-card flex gap-2 p-1.5 rounded-full self-start md:self-auto">
            {["Sertifikat", "Organisasi", "Kompetisi"].map((filter, i) => (
              <button
                key={filter}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  i === 0
                    ? "bg-cyan-400/15 text-cyan-200 border border-cyan-400/50"
                    : "text-textMuted hover:text-cyan-200"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievementsData.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card group p-6 flex flex-col items-center text-center hover:border-cyan-400/50 hover:shadow-[0_0_25px_rgba(0,229,200,0.2)] transition-all cursor-pointer"
            >
              <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-4 border ${item.color} group-hover:scale-110 transition-transform`}>
                {item.icon}
              </div>
              <h3 className="text-lg font-bold font-heading mb-2 text-textMain">{item.title}</h3>
              <p className="text-sm text-textMuted mb-4">{item.date}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex justify-start">
          <button className="glass-card flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-cyan-200 hover:border-cyan-400/50 transition-all">
            View All <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
}