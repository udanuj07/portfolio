"use client";

import React from "react";
import { Award, Calendar, BadgeCheck, Shield } from "lucide-react";

interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
}

const certifications: Certification[] = [
  {
    title: "Digital Application Fundamentals (STEM)",
    issuer: "STEM Academy / Credentialing Body",
    date: "2024",
    credentialId: "DAF-902341",
  },
  {
    title: "Database Programming with SQL",
    issuer: "Oracle Academy",
    date: "2024",
    credentialId: "SQL-DB-88120",
  },
  {
    title: "Data Structures using C",
    issuer: "NPTEL / IIT",
    date: "2025",
    credentialId: "NPTEL-DSA-0012",
  },
  {
    title: "Mastering MySQL",
    issuer: "Udemy Professional",
    date: "2025",
    credentialId: "MYSQL-MA-4482",
  },
  {
    title: "Java Collections Framework",
    issuer: "Oracle Certified Path / Coursera",
    date: "2025",
    credentialId: "JAVA-COLL-3091",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 relative bg-cyber-bg scroll-reveal">
      {/* Background decorations */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-cyber-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-cyber-secondary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-primary/10 border border-cyber-primary/20 text-xs font-semibold text-cyber-accent mb-4 uppercase tracking-widest">
            <Shield className="w-3.5 h-3.5" />
            <span>Credentials Ledger</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-black text-white tracking-tight">
            Professional Certifications
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-primary to-cyber-secondary rounded-full mt-4" />
        </div>

        {/* Timeline Line (Desktop Only) */}
        <div className="relative hidden lg:block h-[2px] bg-gradient-to-r from-cyber-primary/20 via-cyber-secondary/30 to-cyber-primary/20 top-36 w-[88%] mx-auto z-0" />

        {/* Timeline Content */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {certifications.map((cert, idx) => (
            <div key={idx} className="relative group flex flex-col items-center">
              {/* Timeline Node dot (Desktop Only) */}
              <div className="hidden lg:flex w-10 h-10 rounded-full bg-cyber-bg border-2 border-cyber-primary/40 group-hover:border-cyber-secondary items-center justify-center relative z-20 mb-8 transition-colors duration-300 shadow-[0_0_15px_rgba(139,92,246,0.2)] group-hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]">
                <BadgeCheck className="w-5 h-5 text-cyber-primary group-hover:text-cyber-secondary transition-colors duration-300" />
              </div>

              {/* Glass Card */}
              <div className="glass-card w-full p-5 rounded-xl border border-white/5 flex flex-col h-full hover:scale-102 transition-all duration-300">
                <div className="flex items-start justify-between gap-2 mb-4">
                  <div className="p-2 rounded-lg bg-cyber-primary/10 border border-cyber-primary/20 text-cyber-primary group-hover:text-cyber-secondary group-hover:bg-cyber-secondary/10 group-hover:border-cyber-secondary/20 transition-all duration-300">
                    <Award className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-bold text-cyber-text-secondary uppercase">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{cert.date}</span>
                  </div>
                </div>

                <h3 className="text-sm font-sans font-extrabold text-white group-hover:text-cyber-accent transition-colors duration-300 line-clamp-2">
                  {cert.title}
                </h3>
                <p className="text-xs text-cyber-text-secondary mt-2">
                  {cert.issuer}
                </p>

                {cert.credentialId && (
                  <div className="mt-auto pt-4 flex items-center justify-between border-t border-white/5 text-[10px] font-mono text-cyber-text-secondary">
                    <span>ID: {cert.credentialId}</span>
                    <span className="text-cyber-secondary font-semibold uppercase tracking-wider group-hover:text-cyber-primary transition-colors">
                      VERIFIED
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
