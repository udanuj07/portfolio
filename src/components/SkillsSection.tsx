"use client";

import React from "react";
import { Code2, ShieldAlert, Database, Cpu, Command } from "lucide-react";

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: string[];
  color: string; // for hover accents
}

const skillCategories: SkillCategory[] = [
  {
    title: "Programming",
    icon: <Code2 className="w-5 h-5" />,
    skills: ["C++", "Python", "JavaScript", "SQL"],
    color: "group-hover:border-cyber-primary/45 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.15)]",
  },
  {
    title: "Cybersecurity",
    icon: <ShieldAlert className="w-5 h-5" />,
    skills: [
      "Ethical Hacking",
      "Network Security",
      "Web Security",
      "Linux",
      "OSINT",
      "Secure System Design",
    ],
    color: "group-hover:border-rose-500/40 group-hover:shadow-[0_0_20px_rgba(244,63,94,0.15)]",
  },
  {
    title: "Backend & Dev",
    icon: <Database className="w-5 h-5" />,
    skills: ["FastAPI", "PostgreSQL", "REST APIs", "Tailwind CSS", "React", "Next.js"],
    color: "group-hover:border-cyber-secondary/45 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]",
  },
  {
    title: "Tools & Utilities",
    icon: <Cpu className="w-5 h-5" />,
    skills: ["GitHub", "VS Code", "Wireshark", "Burp Suite", "Nmap", "Docker"],
    color: "group-hover:border-emerald-500/40 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]",
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 relative bg-cyber-bg/50 cyber-grid-fine scroll-reveal">
      {/* Decorative glows */}
      <div className="absolute top-10 right-1/4 w-[300px] h-[300px] bg-cyber-secondary/5 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-[300px] h-[300px] bg-cyber-primary/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-primary/10 border border-cyber-primary/20 text-xs font-semibold text-cyber-accent mb-4 uppercase tracking-widest">
            <Command className="w-3.5 h-3.5" />
            <span>Capability Deck</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-black text-white tracking-tight">
            Technical Skillset
          </h2>
          <p className="text-sm text-cyber-text-secondary mt-2 max-w-md">
            Syllabus of languages, secure systems engineering, backend infrastructure, and analysis frameworks.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-primary to-cyber-secondary rounded-full mt-4" />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((cat, idx) => (
            <div
              key={idx}
              className={`glass-card p-6 rounded-xl border border-white/5 flex flex-col h-full group transition-all duration-500 ${cat.color}`}
            >
              {/* Card Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-white group-hover:text-cyber-accent group-hover:bg-cyber-primary/10 group-hover:border-cyber-primary/20 transition-all duration-300">
                  {cat.icon}
                </div>
                <h3 className="text-lg font-sans font-extrabold text-white group-hover:text-cyber-accent transition-colors duration-300">
                  {cat.title}
                </h3>
              </div>

              {/* Glowing horizontal divider */}
              <div className="h-[1px] bg-white/5 group-hover:bg-gradient-to-r group-hover:from-cyber-primary/20 group-hover:to-cyber-secondary/20 transition-all duration-500 mb-6" />

              {/* Skills List */}
              <ul className="flex-1 space-y-3">
                {cat.skills.map((skill, sIdx) => (
                  <li
                    key={sIdx}
                    className="flex items-center gap-2.5 text-sm text-cyber-text-secondary group-hover:text-white/90 transition-colors duration-300"
                  >
                    {/* Security Node bullet point */}
                    <span className="w-1.5 h-1.5 rounded-full bg-cyber-secondary/40 group-hover:bg-cyber-primary/80 transition-all duration-300" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
