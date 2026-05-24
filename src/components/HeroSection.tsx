"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, ExternalLink, Shield, Terminal, ArrowRight, FileText } from "lucide-react";
import TerminalWidget from "./TerminalWidget";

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

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const typingRoles = [
  "Cybersecurity Enthusiast",
  "Problem Solver",
  "Backend Developer",
  "Future Security Engineer",
];

const stats = [
  { value: "185+", label: "LeetCode Solved" },
  { value: "1531+", label: "LeetCode Rating" },
  { value: "Team Lead", label: "Full-Stack Experience" },
  { value: "Security", label: "Cyber & Blockchain" },
];

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing effect loop
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const role = typingRoles[roleIndex];
    const typingSpeed = isDeleting ? 30 : 80;

    if (!isDeleting && currentText === role) {
      // Pause at full text
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % typingRoles.length);
    } else {
      timer = setTimeout(() => {
        setCurrentText((prev) =>
          isDeleting ? role.substring(0, prev.length - 1) : role.substring(0, prev.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex]);

  const handleScrollToProjects = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.getElementById("projects");
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen relative flex items-center justify-center pt-24 pb-16 overflow-hidden cyber-grid dot-grid"
    >
      {/* Background Animated Moving Glowing Streaks */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-cyber-primary/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-cyber-secondary/10 rounded-full blur-[120px] animate-pulse [animation-duration:8s]" />
        <div className="absolute top-10 right-10 w-96 h-96 bg-purple-600/5 rounded-full blur-[90px] animate-bounce [animation-duration:12s]" />
      </div>

      {/* Cyber Grid/Fine Pattern Overlays */}
      <div className="absolute inset-0 cyber-grid-fine opacity-50 z-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-cyber-bg/0 via-cyber-bg/80 to-cyber-bg z-0" />

      {/* Main Container */}
      <div className="max-w-7xl w-full mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Profile Content & Text */}
        <div className="lg:col-span-7 space-y-8 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            {/* Status indicator */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-primary/10 border border-cyber-primary/20 text-xs font-semibold text-cyber-accent">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>ACTIVE SECURITY NODE</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-sans font-black tracking-tight text-white leading-tight">
              ANUJ SINGH
            </h1>

            <div className="h-8 flex items-center">
              <span className="text-lg sm:text-2xl font-mono text-cyber-secondary font-bold tracking-wide">
                {currentText}
                <span className="inline-block w-1.5 h-5 bg-cyber-secondary ml-1 animate-pulse" />
              </span>
            </div>

            <p className="text-base text-cyber-text-secondary max-w-xl leading-relaxed">
              Building secure applications, solving algorithmic problems, and exploring modern backend systems through hands-on projects and continuous learning.
            </p>
          </motion.div>

          {/* Socials & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              onClick={handleScrollToProjects}
              className="flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-cyber-primary to-cyber-secondary hover:brightness-110 text-white font-semibold text-sm transition-all duration-300 shadow-[0_0_20px_rgba(139,92,246,0.3)] focus-visible:outline-2 focus-visible:outline-cyber-primary focus-visible:outline-offset-2"
            >
              Explore Projects
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-2 px-6 py-3 rounded-lg border border-white/10 hover:border-cyber-primary/40 hover:bg-cyber-primary/10 text-white font-semibold text-sm transition-all duration-300 focus-visible:outline-2 focus-visible:outline-cyber-secondary focus-visible:outline-offset-2"
            >
              <FileText className="w-4 h-4 text-cyber-secondary" />
              Download Resume
            </a>

            {/* Social Grid */}
            <div className="flex items-center gap-3 pl-2 sm:pl-4 border-l border-white/10">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2 text-cyber-text-secondary hover:text-white hover:bg-white/5 rounded-lg transition-all focus-visible:outline-2 focus-visible:outline-cyber-primary"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2 text-cyber-text-secondary hover:text-white hover:bg-white/5 rounded-lg transition-all focus-visible:outline-2 focus-visible:outline-cyber-primary"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
              {/* LeetCode SVG */}
              <a
                href="https://leetcode.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode Profile"
                className="p-2 text-cyber-text-secondary hover:text-white hover:bg-white/5 rounded-lg transition-all focus-visible:outline-2 focus-visible:outline-cyber-primary"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M13.483 0a1.374 1.374 0 0 0-.961.414l-9.177 9.13a1.38 1.38 0 0 0-.006 1.956l.006.005a1.38 1.38 0 0 0 1.951.006l9.162-9.117a1.38 1.38 0 0 0-1.975-1.979L4.322 9.53a.262.262 0 0 1-.371-.005l-.005-.005a.262.262 0 0 1 .005-.371l9.176-9.13A1.364 1.364 0 0 0 13.483 0zm5.986 4.708a1.374 1.374 0 0 0-.961.414L9.33 14.25a1.38 1.38 0 0 0-.006 1.956l.006.005a1.38 1.38 0 0 0 1.951.006l9.162-9.117a1.38 1.38 0 0 0-1.975-1.979l-9.162 9.117a.262.262 0 0 1-.371-.005l-.005-.005a.262.262 0 0 1 .005-.371l9.176-9.13a1.365 1.365 0 0 0-.174-1.892 1.369 1.369 0 0 0-.961-.414zM22.08 11.23a1.375 1.375 0 0 0-.961.414L12.92 20.774a1.38 1.38 0 0 0-.006 1.956l.006.005a1.38 1.38 0 0 0 1.951.006l9.162-9.117a1.38 1.38 0 0 0-1.975-1.979l-9.162 9.117a.262.262 0 0 1-.371-.005l-.005-.005a.262.262 0 0 1 .005-.371l9.176-9.13a1.365 1.365 0 0 0-.174-1.892 1.37 1.37 0 0 0-.961-.414z" />
                </svg>
              </a>
              {/* HackerRank SVG */}
              <a
                href="https://hackerrank.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="HackerRank Profile"
                className="p-2 text-cyber-text-secondary hover:text-white hover:bg-white/5 rounded-lg transition-all focus-visible:outline-2 focus-visible:outline-cyber-primary"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12.012 0L2.946 5.234v10.468L12.012 21l9.066-5.298V5.234L12.012 0zm5.664 13.916l-5.664 3.31-5.664-3.31V8.084l5.664-3.31 5.664 3.31v5.832z" />
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4"
          >
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="glass-card p-4 rounded-xl text-center relative overflow-hidden group/stat transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-cyber-primary/5 to-transparent opacity-0 group-hover/stat:opacity-100 transition-opacity duration-300" />
                <p className="text-xl sm:text-2xl font-sans font-black text-white text-glow-purple group-hover/stat:text-glow-blue transition-all duration-300">
                  {stat.value}
                </p>
                <p className="text-[10px] sm:text-xs font-semibold tracking-wide text-cyber-text-secondary mt-1 uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Side: Futuristic Terminal widget */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 w-full"
        >
          <TerminalWidget />
        </motion.div>
      </div>

      {/* Futuristic bottom light bar */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyber-primary/20 to-transparent" />
    </section>
  );
}
