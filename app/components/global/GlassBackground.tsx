"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

/* Titik node data */
const nodes = [
  { x: 8, y: 18 }, { x: 16, y: 42 }, { x: 22, y: 70 },
  { x: 35, y: 25 }, { x: 48, y: 55 }, { x: 55, y: 18 },
  { x: 62, y: 78 }, { x: 72, y: 35 }, { x: 80, y: 60 },
  { x: 88, y: 22 }, { x: 90, y: 78 }, { x: 12, y: 88 },
  { x: 40, y: 85 }, { x: 68, y: 12 }, { x: 30, y: 52 },
];

const edges: [number, number][] = [
  [0, 1], [1, 2], [0, 3], [3, 4], [3, 5], [4, 6],
  [5, 7], [7, 8], [7, 9], [8, 10], [2, 11], [4, 12],
  [5, 13], [1, 14], [14, 4], [8, 10], [6, 12], [9, 13],
];

const siIcons = [
  { label: "DB", x: "10%", y: "30%", delay: 0 },
  { label: "{ }", x: "84%", y: "40%", delay: 1.2 },
  { label: "SQL", x: "70%", y: "84%", delay: 0.6 },
  { label: "API", x: "26%", y: "12%", delay: 1.8 },
  { label: "∑", x: "52%", y: "88%", delay: 2.4 },
];

/* Helper: apakah titik dekat kursor → hitung offset repel */
function repelOffset(
  nodeX: number,
  nodeY: number,
  mouseX: number,
  mouseY: number,
  radius = 14,
  strength = 6
) {
  const dx = nodeX - mouseX;
  const dy = nodeY - mouseY;
  const dist = Math.sqrt(dx * dx + dy * dy);
  if (dist > radius || dist === 0) return { x: 0, y: 0 };
  const force = (1 - dist / radius) * strength;
  return { x: (dx / dist) * force, y: (dy / dist) * force };
}

export default function GlassBackground() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });

  // posisi kursor dalam % viewport (0-100) untuk repel node
  const [mousePct, setMousePct] = useState({ x: -999, y: -999 });

  const gridX = useTransform(sx, [-0.5, 0.5], [-18, 18]);
  const gridY = useTransform(sy, [-0.5, 0.5], [-18, 18]);
  const nodesX = useTransform(sx, [-0.5, 0.5], [-30, 30]);
  const nodesY = useTransform(sy, [-0.5, 0.5], [-30, 30]);
  const iconsX = useTransform(sx, [-0.5, 0.5], [-55, 55]);
  const iconsY = useTransform(sy, [-0.5, 0.5], [-55, 55]);
  const glowX = useTransform(sx, [-0.5, 0.5], [-120, 120]);
  const glowY = useTransform(sy, [-0.5, 0.5], [-120, 120]);

  useEffect(() => {
    function onMove(e: MouseEvent) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      mx.set(e.clientX / w - 0.5);
      my.set(e.clientY / h - 0.5);
      setMousePct({ x: (e.clientX / w) * 100, y: (e.clientY / h) * 100 });
    }
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[#050b10]" />

      {/* Glow ikut kursor */}
      <motion.div
        style={{ x: glowX, y: glowY }}
        className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[140px]"
      />

      {/* Grid */}
      <motion.div
        style={{ x: gridX, y: gridY }}
        className="absolute -inset-[10%] opacity-[0.07]"
      >
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,229,200,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,200,0.5) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
      </motion.div>

      {/* SVG Nodes + Edges + Partikel Mengalir */}
      <motion.svg
        style={{ x: nodesX, y: nodesY }}
        className="absolute -inset-[8%] h-[116%] w-[116%]"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {/* Edges */}
        {edges.map(([a, b], i) => (
          <line
            key={i}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke="rgba(0,229,200,0.18)"
            strokeWidth="0.12"
          />
        ))}

        {/* Partikel data mengalir di tiap edge */}
        {edges.map(([a, b], i) => (
          <motion.circle
            key={`p-${i}`}
            r="0.38"
            fill="#00E5C8"
            opacity="0.9"
            initial={{ cx: nodes[a].x, cy: nodes[a].y }}
            animate={{
              cx: [nodes[a].x, nodes[b].x, nodes[a].x],
              cy: [nodes[a].y, nodes[b].y, nodes[a].y],
              opacity: [0, 0.9, 0],
            }}
            transition={{
              duration: 4 + (i % 4),
              delay: i * 0.35,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Nodes (dengan repel kursor) */}
        {nodes.map((n, i) => {
          const off = repelOffset(n.x, n.y, mousePct.x, mousePct.y, 12, 4);
          return (
            <g
              key={`n-${i}`}
              style={{
                transform: `translate(${off.x}px, ${off.y}px)`,
                transition: "transform 0.35s cubic-bezier(0.22,1,0.36,1)",
              }}
            >
              <motion.circle
                cx={n.x}
                cy={n.y}
                r="1.6"
                fill="none"
                stroke="rgba(0,229,200,0.35)"
                strokeWidth="0.1"
                animate={{ r: [1.6, 2.1, 1.6], opacity: [0.5, 0.9, 0.5] }}
                transition={{
                  duration: 3 + (i % 3),
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <circle cx={n.x} cy={n.y} r="0.55" fill="#00E5C8" opacity="0.85" />
            </g>
          );
        })}
      </motion.svg>

      {/* Ikon SI mengambang + repel */}
      <motion.div
        style={{ x: iconsX, y: iconsY }}
        className="absolute inset-0"
      >
        {siIcons.map((icon) => {
          const ix = parseFloat(icon.x);
          const iy = parseFloat(icon.y);
          const off = repelOffset(ix, iy, mousePct.x, mousePct.y, 16, 8);
          return (
            <motion.div
              key={icon.label}
              className="absolute flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/5 text-[11px] font-mono font-bold text-cyan-300/80 backdrop-blur-sm shadow-[0_0_25px_rgba(0,229,200,0.15)]"
              style={{
                left: icon.x,
                top: icon.y,
                transform: `translate(${off.x}px, ${off.y}px)`,
                transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1)",
              }}
              animate={{ y: [0, -12, 0], rotate: [0, 6, 0] }}
              transition={{
                duration: 9,
                delay: icon.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {icon.label}
            </motion.div>
          );
        })}

        {/* Circuit lines */}
        <svg
          className="absolute bottom-[8%] left-[4%] h-28 w-40 opacity-40"
          viewBox="0 0 160 100"
          fill="none"
        >
          <path
            d="M0 80 H40 V40 H90 V10 H160"
            stroke="rgba(0,229,200,0.6)"
            strokeWidth="1.5"
          />
          <circle cx="40" cy="40" r="3" fill="#00E5C8" />
          <circle cx="90" cy="10" r="3" fill="#00E5C8" />
        </svg>
        <svg
          className="absolute right-[6%] top-[12%] h-24 w-40 opacity-40"
          viewBox="0 0 160 100"
          fill="none"
        >
          <path
            d="M160 80 H110 V30 H60 V10 H0"
            stroke="rgba(0,229,200,0.6)"
            strokeWidth="1.5"
          />
          <circle cx="110" cy="30" r="3" fill="#00E5C8" />
          <circle cx="60" cy="10" r="3" fill="#00E5C8" />
        </svg>
      </motion.div>
    </div>
  );
}