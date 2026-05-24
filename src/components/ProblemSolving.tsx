"use client";

import React from "react";
import { motion } from "framer-motion";
import { Trophy, Code2, LineChart, CheckCircle2, ChevronRight, Activity } from "lucide-react";

interface DsaTopic {
  name: string;
  progress: number; // percentage
  solvedCount: number;
}

const dsaTopics: DsaTopic[] = [
  { name: "Arrays & Hashing", progress: 85, solvedCount: 42 },
  { name: "Trees & Graphs", progress: 65, solvedCount: 31 },
  { name: "Dynamic Programming", progress: 50, solvedCount: 22 },
  { name: "Binary Search", progress: 70, solvedCount: 18 },
  { name: "Recursion & Backtracking", progress: 55, solvedCount: 15 },
];

// Seeded PRNG (mulberry32) — deterministic on server & client, no hydration mismatch
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Mock Contribution Heatmap (15 weeks × 7 days)
const heatmapWeeks = 15;
const heatmapDays = 7;
const generateHeatmap = () => {
  const rand = mulberry32(0xdeadbeef); // fixed seed → same output every time
  const intensities = [0.05, 0.15, 0.35, 0.6, 0.85];
  const grid = [];
  for (let w = 0; w < heatmapWeeks; w++) {
    const week = [];
    for (let d = 0; d < heatmapDays; d++) {
      const r = rand();
      let intensity = intensities[0];
      if (r > 0.85) intensity = intensities[4];
      else if (r > 0.65) intensity = intensities[3];
      else if (r > 0.4) intensity = intensities[2];
      else if (r > 0.15) intensity = intensities[1];
      week.push(intensity);
    }
    grid.push(week);
  }
  return grid;
};

const heatmapData = generateHeatmap();

export default function ProblemSolving() {
  return (
    <section id="achievements" className="py-24 relative bg-cyber-bg/40 cyber-grid scroll-reveal">
      {/* Decorative backdrop light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-cyber-primary/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-secondary/10 border border-cyber-secondary/20 text-xs font-semibold text-cyber-secondary mb-4 uppercase tracking-widest">
            <Activity className="w-3.5 h-3.5 animate-pulse" />
            <span>Telemetry Board</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-black text-white tracking-tight">
            Problem Solving & Competitive Programming
          </h2>
          <p className="text-sm text-cyber-text-secondary mt-2 max-w-lg">
            Consistently practicing algorithmic problem solving through coding platforms and technical challenges.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-primary to-cyber-secondary rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Stats and Rating Telemetry */}
          <div className="lg:col-span-4 space-y-6">
            {/* Stat Box 1: LeetCode rating */}
            <div className="glass-card p-6 rounded-xl border border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyber-secondary/5 rounded-full blur-2xl group-hover:bg-cyber-secondary/10 transition-all" />
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-cyber-text-secondary uppercase">
                    LeetCode Contest Rating
                  </p>
                  <p className="text-4xl font-sans font-black text-white text-glow-purple mt-2">
                    1531+
                  </p>
                </div>
                <div className="p-3 bg-cyber-primary/10 rounded-lg border border-cyber-primary/20 text-cyber-primary">
                  <Trophy className="w-5 h-5" />
                </div>
              </div>
              {/* Telemetry status bar */}
              <div className="mt-4 flex items-center justify-between text-[11px] font-semibold text-cyber-text-secondary">
                <span>Percentile: Top 15%</span>
                <span className="text-cyber-secondary">Rank: Active Knight</span>
              </div>
            </div>

            {/* Stat Box 2: Problems Solved */}
            <div className="glass-card p-6 rounded-xl border border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyber-primary/5 rounded-full blur-2xl group-hover:bg-cyber-primary/10 transition-all" />
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-cyber-text-secondary uppercase">
                    LeetCode Solved
                  </p>
                  <p className="text-4xl font-sans font-black text-white text-glow-blue mt-2">
                    185+
                  </p>
                </div>
                <div className="p-3 bg-cyber-secondary/10 rounded-lg border border-cyber-secondary/20 text-cyber-secondary">
                  <Code2 className="w-5 h-5" />
                </div>
              </div>
              {/* Telemetry breakdown */}
              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[10px] font-bold">
                <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 py-1 rounded">
                  Easy: 65
                </div>
                <div className="bg-amber-500/10 border border-amber-500/20 text-amber-400 py-1 rounded">
                  Medium: 105
                </div>
                <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 py-1 rounded">
                  Hard: 15
                </div>
              </div>
            </div>

            {/* Small Line Chart telemetric overlay */}
            <div className="glass-card p-6 rounded-xl border border-white/5 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-white flex items-center gap-1.5">
                  <LineChart className="w-4 h-4 text-cyber-primary" />
                  RATING SLOPE
                </span>
                <span className="text-emerald-400 font-bold">+184pts (Quarter)</span>
              </div>
              {/* Simple visual bar chart mock */}
              <div className="h-16 flex items-end gap-1.5 pt-2">
                {[30, 45, 38, 55, 62, 70, 65, 82, 90, 85, 95, 100].map((h, i) => (
                  <div key={i} className="flex-1 bg-white/5 rounded-t relative group/bar cursor-help">
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: `${h}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.05 }}
                      className="absolute bottom-0 left-0 w-full rounded-t bg-gradient-to-t from-cyber-primary to-cyber-secondary group-hover/bar:brightness-125 transition-all"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Heatmap and DSA Topic List */}
          <div className="lg:col-span-8 glass-card p-6 sm:p-8 rounded-xl border border-white/5 space-y-8">
            {/* Heatmap Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <h3 className="font-sans font-extrabold text-white flex items-center gap-2">
                  <Activity className="w-4.5 h-4.5 text-cyber-secondary" />
                  PROBLEM-SOLVING VELOCITY LOG
                </h3>
                <span className="text-cyber-text-secondary text-[11px] font-semibold">
                  Consistent submissions (Updated hourly)
                </span>
              </div>

              {/* Grid heatmap scrollbox */}
              <div className="overflow-x-auto pb-2 scrollbar-thin">
                <div className="flex gap-[4px] min-w-[340px]">
                  {heatmapData.map((week, wIdx) => (
                    <div key={wIdx} className="flex flex-col gap-[4px]">
                      {week.map((intensity, dIdx) => (
                        <div
                          key={dIdx}
                          style={{
                            backgroundColor: `rgba(139, 92, 246, ${intensity})`,
                            boxShadow: intensity > 0.4 ? `0 0 8px rgba(139, 92, 246, ${intensity * 0.4})` : "none",
                          }}
                          className="w-[12px] h-[12px] rounded-[2px] transition-all hover:scale-120 cursor-crosshair border border-white/[0.02]"
                          title={`Intensity metric: ${intensity}`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* DSA Topics Progress Bars */}
            <div className="space-y-5">
              <h3 className="text-sm font-sans font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
                <CheckCircle2 className="w-4.5 h-4.5 text-cyber-primary" />
                Active Knowledge Journey
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {dsaTopics.map((topic, idx) => (
                  <div key={idx} className="space-y-2 group/topic">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-cyber-text-secondary group-hover/topic:text-white transition-colors duration-300">
                        {topic.name}
                      </span>
                      <span className="font-bold text-white">
                        {topic.solvedCount} Solved ({topic.progress}%)
                      </span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/[0.02] relative">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${topic.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-cyber-primary to-cyber-secondary relative"
                      >
                        <div className="absolute inset-0 bg-white/10 animate-[pulse_2s_infinite]" />
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
