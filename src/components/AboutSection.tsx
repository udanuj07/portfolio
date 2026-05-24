"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Code, Trophy, ShieldCheck, Terminal } from "lucide-react";

interface CounterProps {
  value: number;
  suffix?: string;
  label: string;
  icon: React.ReactNode;
}

function CounterCard({ value, suffix = "", label, icon }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    const duration = 2; // 2 seconds animation
    const incrementTime = Math.max(Math.floor((duration * 1000) / end), 20);

    const timer = setInterval(() => {
      start += Math.ceil(end / (2000 / incrementTime));
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <div
      ref={ref}
      className="glass-card p-5 rounded-xl border border-white/5 flex flex-col items-center justify-center text-center transition-all duration-300 relative group overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyber-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="p-3 rounded-lg bg-cyber-primary/10 border border-cyber-primary/20 text-cyber-primary group-hover:text-cyber-secondary group-hover:bg-cyber-secondary/10 group-hover:border-cyber-secondary/20 transition-all duration-300 mb-3">
        {icon}
      </div>
      <p className="text-3xl font-sans font-black text-white text-glow-purple group-hover:text-glow-blue transition-colors duration-300">
        {count}
        {suffix}
      </p>
      <p className="text-xs font-semibold text-cyber-text-secondary mt-1 tracking-wider uppercase">
        {label}
      </p>
    </div>
  );
}

export default function AboutSection() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-cyber-bg scroll-reveal">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-secondary/10 border border-cyber-secondary/20 text-xs font-semibold text-cyber-secondary mb-4 uppercase tracking-widest">
            <Terminal className="w-3.5 h-3.5" />
            <span>Identity Protocol</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-black text-white tracking-tight">
            About Anuj Singh
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-primary to-cyber-secondary rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Side: Circular glowing profile image */}
          <div className="lg:col-span-5 flex justify-center relative">
            {/* Spinning decorative halo rings */}
            <div className="absolute w-[300px] h-[300px] rounded-full border border-dashed border-cyber-primary/30 animate-[spin_40s_linear_infinite]" />
            <div className="absolute w-[320px] h-[320px] rounded-full border border-dashed border-cyber-secondary/20 animate-[spin_60s_linear_infinite_reverse]" />
            <div className="absolute w-[340px] h-[340px] rounded-full border border-white/5 animate-pulse" />

            <div className="relative w-[280px] h-[280px] rounded-full p-2 bg-gradient-to-tr from-cyber-primary via-transparent to-cyber-secondary shadow-[0_0_50px_rgba(139,92,246,0.25)] hover:shadow-[0_0_60px_rgba(59,130,246,0.4)] transition-all duration-500">
              <div className="w-full h-full rounded-full overflow-hidden border border-cyber-bg relative">
                <Image
                  src="/anuj_avatar.png"
                  alt="Anuj Singh Professional Portrait"
                  fill
                  sizes="280px"
                  priority
                  className="object-cover"
                />
              </div>

              {/* Float shield check mark */}
              <div className="absolute bottom-2 right-6 bg-cyber-bg border border-cyber-secondary/50 rounded-full p-3 shadow-lg shadow-black/50 text-cyber-secondary animate-bounce [animation-duration:3s]">
                <ShieldCheck className="w-6 h-6 text-glow-blue" />
              </div>
            </div>
          </div>

          {/* Right Side: Copy & Stats */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h3 className="text-xl sm:text-2xl font-sans font-extrabold text-white">
                Focused on secure nodes, backend systems, and solving algorithms.
              </h3>
              <p className="text-base text-cyber-text-secondary leading-relaxed">
                I am a Cybersecurity and Software Engineering student focused on secure systems, backend development, and problem solving. I enjoy building technical projects, exploring cybersecurity concepts, and continuously improving through hands-on learning, coding challenges, and modern technologies.
              </p>
            </div>

            {/* Glowing Divider Line */}
            <div className="h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            {/* Stats Counter Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <CounterCard
                value={12}
                suffix="+"
                label="Projects Built"
                icon={<Code className="w-5 h-5" />}
              />
              <CounterCard
                value={185}
                suffix="+"
                label="LeetCode Solved"
                icon={<Trophy className="w-5 h-5" />}
              />
              <CounterCard
                value={5}
                label="Certifications"
                icon={<ShieldCheck className="w-5 h-5" />}
              />
              <CounterCard
                value={18}
                suffix="+"
                label="Tech Stack"
                icon={<Terminal className="w-5 h-5" />}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
