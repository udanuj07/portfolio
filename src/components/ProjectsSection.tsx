"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Terminal, ShieldAlert, Award } from "lucide-react";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

interface Project {
  title: string;
  description: string;
  image: string;
  tech: string[];
  features: string[];
  githubUrl: string;
  demoUrl?: string;
}

const projects: Project[] = [
  {
    title: "ResolveIt — Smart Complaint Management Platform",
    description:
      "Role-based complaint management platform featuring real-time tracking, administrative dashboard analytics, secure SHA-256 password hashing authentication, and multi-user workflow coordination.",
    image: "/resolveit_preview.png",
    tech: ["Java", "JavaFX", "JDBC", "Apache Tomcat", "MySQL"],
    features: [
      "Role-based access controls",
      "Complaint lifecycle tracking",
      "Interactive analytics panel",
      "Encrypted authentication protocol",
      "Collaborative dispatcher tools",
    ],
    githubUrl: "https://github.com",
    demoUrl: "https://github.com",
  },
  {
    title: "SAISE — Smart Agriculture Ecosystem",
    description:
      "AI-powered agriculture dashboard analyzing crop configurations, soil attributes, local weather parameters, and multilingual speech assistance. Optimizes productivity through predictive telemetry.",
    image: "/saise_preview.png",
    tech: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Tailwind CSS"],
    features: [
      "AI crop recommendations",
      "Multilingual voice assistant",
      "Soil moisture tracker telemetry",
      "Predictive yield insights",
      "High-fidelity responsive UI",
    ],
    githubUrl: "https://github.com",
    demoUrl: "https://github.com",
  },
  {
    title: "Cyber Security Portfolio Website",
    description:
      "Digital command center website showing software engineering and security metrics. Implements an interactive terminal widget, dynamic LeetCode performance dashboards, and smooth scroll transitions.",
    image: "/cyber_network.png",
    tech: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "TypeScript"],
    features: [
      "Interactive shell emulator",
      "LeetCode stats analytics",
      "Responsive glassmorphism UI",
      "Scroll-driven layout transitions",
      "Optimized load performance",
    ],
    githubUrl: "https://github.com",
    demoUrl: "https://github.com",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 relative bg-cyber-bg scroll-reveal">
      {/* Visual lighting streaks */}
      <div className="absolute top-1/3 left-10 w-[500px] h-[300px] bg-cyber-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-[500px] h-[300px] bg-cyber-secondary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-primary/10 border border-cyber-primary/20 text-xs font-semibold text-cyber-accent mb-4 uppercase tracking-widest">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Project Registry</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-black text-white tracking-tight">
            Featured Projects
          </h2>
          <p className="text-sm text-cyber-text-secondary mt-2 max-w-md">
            Production nodes, AI-assisted telemetry boards, and secure full-stack software deployments.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-primary to-cyber-secondary rounded-full mt-4" />
        </div>

        {/* Projects Cards Column */}
        <div className="space-y-20">
          {projects.map((project, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                  isEven ? "" : "lg:flex-row-reverse"
                }`}
              >
                {/* Visual Preview Side */}
                <div
                  className={`lg:col-span-6 relative group overflow-hidden rounded-xl border border-white/5 bg-cyber-surface/30 p-2 shadow-2xl transition-all duration-500 hover:border-cyber-primary/30 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="relative aspect-video rounded-lg overflow-hidden">
                    {/* Shadow overlay */}
                    <div className="absolute inset-0 bg-black/10 z-10 group-hover:bg-transparent transition-all duration-500" />
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 scale-100 group-hover:scale-102"
                      sizes="(max-w-720px) 100vw, 50vw"
                    />
                  </div>
                </div>

                {/* Details Copy Side */}
                <div
                  className={`lg:col-span-6 space-y-6 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="space-y-2">
                    <h3 className="text-xl sm:text-2xl font-sans font-black text-white hover:text-cyber-accent transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-sm text-cyber-text-secondary leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Feature Bullets */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {project.features.map((feat, fIdx) => (
                      <div
                        key={fIdx}
                        className="flex items-center gap-2 text-xs text-cyber-text-secondary"
                      >
                        <Award className="w-3.5 h-3.5 text-cyber-secondary shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Badges */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tech.map((badge, bIdx) => (
                      <span
                        key={bIdx}
                        className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[10px] sm:text-xs font-semibold text-white/80 transition-all hover:bg-cyber-primary/10 hover:border-cyber-primary/30 hover:text-cyber-accent"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-4 pt-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 hover:border-cyber-primary/30 hover:bg-cyber-primary/10 rounded-lg text-xs font-semibold tracking-wider text-white transition-all duration-300 focus-visible:outline-2 focus-visible:outline-cyber-primary"
                    >
                      <GithubIcon className="w-4 h-4 text-cyber-primary" />
                      SOURCE CODE
                    </a>
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyber-primary/10 to-cyber-secondary/10 border border-cyber-primary/30 hover:border-cyber-secondary hover:bg-cyber-secondary/20 rounded-lg text-xs font-semibold tracking-wider text-white transition-all duration-300 focus-visible:outline-2 focus-visible:outline-cyber-secondary"
                      >
                        <ExternalLink className="w-4 h-4 text-cyber-secondary" />
                        LIVE PREVIEW
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
