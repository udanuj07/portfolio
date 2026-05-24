"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Server, Layers, Code, GitCommit } from "lucide-react";

interface Milestone {
  phase: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  tags: string[];
}

const milestones: Milestone[] = [
  {
    phase: "Phase 01",
    title: "Started Programming Journey",
    description: "Initiated syntax exploration, beginning with standard programming principles and procedural languages.",
    icon: <Code className="w-5 h-5" />,
    tags: ["C++", "Logic", "Compilation"],
  },
  {
    phase: "Phase 02",
    title: "Learned DSA Fundamentals",
    description: "Mastered core data structures and algorithms, writing custom structures for sorting, hashing, and tree search optimizations.",
    icon: <Layers className="w-5 h-5" />,
    tags: ["Arrays", "Trees", "Big-O Notation"],
  },
  {
    phase: "Phase 03",
    title: "Explored Backend Systems",
    description: "Built connections to database query engines, configured Tomcat, and drafted secure API configurations.",
    icon: <Server className="w-5 h-5" />,
    tags: ["Apache Tomcat", "FastAPI", "PostgreSQL"],
  },
  {
    phase: "Phase 04",
    title: "Built Full-Stack Projects",
    description: "Coordinated application frameworks including smart agriculture dashboards and complaint management systems.",
    icon: <Layers className="w-5 h-5" />,
    tags: ["Next.js", "JavaFX", "Full-Stack Dev"],
  },
  {
    phase: "Phase 05",
    title: "Practicing Cybersecurity Concepts",
    description: "Auditing network packets, scanning hosts, studying cryptography, and building secure-by-default codebases.",
    icon: <ShieldCheck className="w-5 h-5" />,
    tags: ["Ethical Hacking", "Wireshark", "OSINT"],
  },
  {
    phase: "Phase 06",
    title: "Improving Problem Solving Skills",
    description: "Consistently practicing competitive program tasks on LeetCode to improve performance optimization.",
    icon: <GitCommit className="w-5 h-5" />,
    tags: ["LeetCode", "Dynamic Programming", "Graphs"],
  },
];

export default function JourneyTimeline() {
  return (
    <section id="journey" className="py-24 relative bg-cyber-bg/50 cyber-grid-fine scroll-reveal">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-primary/10 border border-cyber-primary/20 text-xs font-semibold text-cyber-accent mb-4 uppercase tracking-widest">
            <GitCommit className="w-3.5 h-3.5" />
            <span>Milestones Ledger</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-black text-white tracking-tight">
            Journey & milestones
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-primary to-cyber-secondary rounded-full mt-4" />
        </div>

        {/* Timeline Line Container */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical Glowing Pipeline line */}
          <div className="absolute left-[29px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-cyber-primary via-cyber-secondary to-cyber-primary opacity-30" />

          {/* Milestone Cards Stack */}
          <div className="space-y-12">
            {milestones.map((milestone, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative flex items-start gap-8 group"
              >
                {/* Timeline Circle Node */}
                <div className="w-[60px] h-[60px] rounded-full bg-cyber-bg border-2 border-cyber-primary/40 group-hover:border-cyber-secondary flex items-center justify-center relative z-10 shrink-0 transition-colors duration-300 shadow-[0_0_15px_rgba(139,92,246,0.15)] group-hover:shadow-[0_0_20px_rgba(59,130,246,0.35)]">
                  <div className="text-cyber-primary group-hover:text-cyber-secondary transition-colors duration-300">
                    {milestone.icon}
                  </div>
                </div>

                {/* Milestone Detail Card */}
                <div className="glass-card p-6 rounded-xl border border-white/5 flex-1 relative overflow-hidden transition-all duration-300">
                  {/* Decorative slide glow */}
                  <div className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-cyber-primary to-cyber-secondary" />

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-bold tracking-wider text-cyber-secondary uppercase">
                      {milestone.phase}
                    </span>
                    <h3 className="text-base sm:text-lg font-sans font-extrabold text-white group-hover:text-cyber-accent transition-colors duration-300">
                      {milestone.title}
                    </h3>
                  </div>

                  <p className="text-sm text-cyber-text-secondary leading-relaxed mb-4">
                    {milestone.description}
                  </p>

                  {/* Badge tags */}
                  <div className="flex flex-wrap gap-2">
                    {milestone.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-semibold text-white/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
