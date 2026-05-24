"use client";

import React, { useState } from "react";
import { Mail, Trophy, Send, ShieldCheck, Terminal, AlertCircle } from "lucide-react";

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

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

interface SocialLink {
  label: string;
  href: string;
  icon: React.ReactNode;
  value: string;
}

const socials: SocialLink[] = [
  {
    label: "Email",
    href: "mailto:anuj.singh@example.com",
    icon: <Mail className="w-5 h-5" />,
    value: "anuj.singh@example.com",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: <LinkedinIcon className="w-5 h-5" />,
    value: "linkedin.com/in/anuj-singh",
  },
  {
    label: "GitHub",
    href: "https://github.com",
    icon: <GithubIcon className="w-5 h-5" />,
    value: "github.com/anuj-singh",
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com",
    icon: <Trophy className="w-5 h-5" />,
    value: "leetcode.com/anuj-singh",
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: <InstagramIcon className="w-5 h-5" />,
    value: "@anuj_singh",
  },
];

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    // Simulate secure network delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setStatus("success");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 relative bg-cyber-bg cyber-grid-fine scroll-reveal">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-primary/10 border border-cyber-primary/20 text-xs font-semibold text-cyber-accent mb-4 uppercase tracking-widest">
            <Mail className="w-3.5 h-3.5" />
            <span>Secure Port</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-black text-white tracking-tight">
            Initiate Handshake
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-primary to-cyber-secondary rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          {/* Left Column: Contact Coordinates */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-lg font-sans font-extrabold text-white uppercase tracking-wider mb-4">
              Security Coordinates
            </h3>

            <div className="space-y-4">
              {socials.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-cyber-surface/40 hover:border-cyber-primary/30 hover:bg-cyber-primary/5 transition-all duration-300 group focus-visible:outline-2 focus-visible:outline-cyber-primary"
                >
                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-cyber-text-secondary group-hover:text-cyber-accent group-hover:border-cyber-primary/20 transition-all duration-300">
                    {social.icon}
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-cyber-text-secondary uppercase tracking-wider">
                      {social.label}
                    </p>
                    <p className="text-sm font-semibold text-white/90 group-hover:text-white transition-colors duration-300">
                      {social.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Encrypted Message Terminal */}
          <div className="lg:col-span-7 glass-card p-6 sm:p-8 rounded-xl border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyber-primary/5 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center gap-2 mb-6 text-xs text-cyber-secondary font-mono">
              <Terminal className="w-4 h-4" />
              <span>MESSAGE-PORT: SECURE ENCRYPTED CHANNEL</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div className="space-y-2">
                <label htmlFor="name" className="text-xs font-bold text-cyber-text-secondary uppercase tracking-wider">
                  Sender Alias (Name)
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter alias"
                  className="w-full bg-cyber-bg/60 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-white/20 outline-none focus:border-cyber-primary/50 focus:shadow-[0_0_15px_rgba(139,92,246,0.15)] transition-all duration-300"
                />
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <label htmlFor="email" className="text-xs font-bold text-cyber-text-secondary uppercase tracking-wider">
                  Contact Endpoint (Email)
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email endpoint"
                  className="w-full bg-cyber-bg/60 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-white/20 outline-none focus:border-cyber-primary/50 focus:shadow-[0_0_15px_rgba(139,92,246,0.15)] transition-all duration-300"
                />
              </div>

              {/* Message Field */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-bold text-cyber-text-secondary uppercase tracking-wider">
                  Transmission Payload (Message)
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Type message content..."
                  rows={4}
                  className="w-full bg-cyber-bg/60 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-white/20 outline-none focus:border-cyber-primary/50 focus:shadow-[0_0_15px_rgba(139,92,246,0.15)] transition-all duration-300 resize-none"
                />
              </div>

              {/* Submission Feedback */}
              {status === "success" && (
                <div className="flex items-center gap-2 p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg text-xs font-bold font-mono">
                  <ShieldCheck className="w-4.5 h-4.5 shrink-0" />
                  <span>TRANSMISSION ENCRYPTED AND DELIVERED. DISPATCH COMPLETE!</span>
                </div>
              )}

              {status === "error" && (
                <div className="flex items-center gap-2 p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-lg text-xs font-bold font-mono">
                  <AlertCircle className="w-4.5 h-4.5 shrink-0" />
                  <span>ERROR: INVALID PAYLOAD DATA. ALL FIELDS REQUIRED.</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-gradient-to-r from-cyber-primary to-cyber-secondary hover:brightness-110 text-white font-bold text-sm tracking-wider uppercase transition-all duration-300 shadow-[0_0_15px_rgba(139,92,246,0.2)] disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-cyber-primary"
              >
                {status === "sending" ? (
                  <>
                    <span className="w-4.5 h-4.5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    TRANSMITTING DATA...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    SEND SECURE TRANSMISSION
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Footer Block */}
        <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-semibold text-cyber-text-secondary select-none">
          <p className="font-mono text-[10px] tracking-wider text-cyber-secondary">
            ANUJ SINGH SECURITY PROTOCOLS © {new Date().getFullYear()} // ALL RIGHTS RESERVED
          </p>
          <p className="max-w-xs text-center md:text-right leading-relaxed font-sans">
            Building secure and scalable digital systems through continuous learning and innovation.
          </p>
        </div>
      </div>
    </section>
  );
}
