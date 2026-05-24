"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Menu, X, Download } from "lucide-react";

interface NavLink {
  label: string;
  href: string;
}

const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Monitor scroll for visual navbar style shifts
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll spy observer to highlight active navigation link
  useEffect(() => {
    const sections = navLinks.map((link) => link.href.substring(1));
    const observers = sections.map((sectionId) => {
      const el = document.getElementById(sectionId);
      if (!el) return null;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(sectionId);
            }
          });
        },
        { rootMargin: "-30% 0px -60% 0px" } // trigger when section occupies middle viewport
      );
      observer.observe(el);
      return { observer, el };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, []);

  // Handle smooth scroll clicks
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // height of sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setMobileMenuOpen(false);
    }
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-cyber-bg/75 border-b border-cyber-primary/20 shadow-[0_4px_30px_rgba(0,0,0,0.3)] backdrop-blur-md py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => scrollTo(e, "#home")}
          className="flex items-center gap-2 group cursor-pointer focus-visible:outline-2 focus-visible:outline-cyber-secondary focus-visible:outline-offset-4 rounded-md"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-cyber-primary/45 blur-md rounded-full group-hover:bg-cyber-secondary/45 transition-colors duration-300" />
            <Shield className="w-6 h-6 text-cyber-primary group-hover:text-cyber-secondary relative z-10 transition-colors duration-300" />
          </div>
          <span className="font-sans font-bold tracking-wider text-xl bg-clip-text text-transparent bg-gradient-to-r from-white to-cyber-text-secondary group-hover:from-cyber-primary group-hover:to-cyber-secondary transition-all duration-300">
            ANUJ SINGH
          </span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isLinkActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollTo(e, link.href)}
                className={`relative py-1 font-medium text-sm tracking-wide transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-cyber-primary focus-visible:outline-offset-4 rounded-md ${
                  isLinkActive ? "text-white" : "text-cyber-text-secondary hover:text-white"
                }`}
              >
                {link.label}
                {isLinkActive && (
                  <motion.span
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyber-primary to-cyber-secondary"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions (Desktop) */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="/resume.pdf"
            download
            className="flex items-center gap-2 px-4 py-2 border border-white/10 rounded-lg hover:border-cyber-primary/40 hover:bg-cyber-primary/10 text-xs font-semibold tracking-wider text-white transition-all duration-300 focus-visible:outline-2 focus-visible:outline-cyber-primary focus-visible:outline-offset-2"
          >
            <Download className="w-3.5 h-3.5 text-cyber-secondary" />
            RESUME
          </a>
          <a
            href="#contact"
            onClick={(e) => scrollTo(e, "#contact")}
            className="relative group overflow-hidden px-4 py-2 rounded-lg bg-cyber-primary/10 border border-cyber-primary/30 hover:border-cyber-secondary/50 text-xs font-semibold tracking-wider text-white transition-all duration-300 focus-visible:outline-2 focus-visible:outline-cyber-secondary focus-visible:outline-offset-2"
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-cyber-primary/20 to-cyber-secondary/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <span className="relative z-10 text-glow-purple group-hover:text-glow-blue transition-all duration-300">
              SECURE CONNECT
            </span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle Navigation Menu"
          className="md:hidden p-2 text-cyber-text-secondary hover:text-white hover:bg-white/5 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-cyber-primary"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-cyber-bg/95 border-b border-white/5 backdrop-blur-lg overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => scrollTo(e, link.href)}
                  className={`py-2 text-base font-semibold tracking-wide border-b border-white/5 ${
                    activeSection === link.href.substring(1)
                      ? "text-cyber-primary"
                      : "text-cyber-text-secondary hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <div className="flex flex-col gap-3 pt-2 pb-4">
                <a
                  href="/resume.pdf"
                  download
                  className="flex items-center justify-center gap-2 py-2.5 border border-white/10 rounded-lg hover:border-cyber-primary/40 text-sm font-semibold tracking-wider text-white"
                >
                  <Download className="w-4 h-4 text-cyber-secondary" />
                  DOWNLOAD RESUME
                </a>
                <a
                  href="#contact"
                  onClick={(e) => scrollTo(e, "#contact")}
                  className="flex items-center justify-center py-2.5 bg-gradient-to-r from-cyber-primary/20 to-cyber-secondary/20 border border-cyber-primary/30 rounded-lg text-sm font-semibold tracking-wider text-white"
                >
                  SECURE CONNECT
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
