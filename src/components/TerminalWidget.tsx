"use client";

import React, { useState, useEffect, useRef } from "react";
import { Terminal, ShieldAlert } from "lucide-react";

interface TerminalLine {
  text: string;
  type: "input" | "output" | "error" | "system";
}

const COMMAND_RESPONSES: Record<string, string[]> = {
  whoami: ["Anuj Singh", "Cybersecurity & Software Engineering Student", "Undergrad building secure applications and backend nodes."],
  specialization: ["Cybersecurity (Ethical Hacking, Network & Web Security)", "Backend Systems Design (FastAPI, SQL, RESTful APIs)", "DSA & Algorithm Optimization"],
  current_status: ["Status: ACTIVE", "Current Task: Learning & building modern backend solutions.", "Current Focus: Deepening Cryptographic & Blockchain concepts."],
  leetcode: ["Problems Solved: 185+ Tasks", "Max LeetCode Rating: 1531+", "Key Focus: Arrays, Trees, Dynamic Programming, Graphs"],
  skills: [
    "--- Technologies Stack ---",
    "Programming: C++, Python, JavaScript, SQL",
    "Cybersecurity: Wireshark, Burp Suite, Nmap, Ethical Hacking, OSINT",
    "Backend & Tools: FastAPI, PostgreSQL, Tomcat, Git, Docker, Next.js"
  ],
  help: [
    "Available commands:",
    "  whoami          - Short profile summary",
    "  specialization  - Focus and domain expertise",
    "  current_status  - Active endeavors and targets",
    "  leetcode        - Competitive programming metrics",
    "  skills          - Language & tooling index",
    "  clear           - Wipe terminal scroll history",
    "  help            - Display this manual page"
  ]
};

export default function TerminalWidget() {
  const [history, setHistory] = useState<TerminalLine[]>([
    { text: "Security Node OS v4.11.0 active.", type: "system" },
    { text: "Establishing secure handshake... DONE.", type: "system" },
    { text: "Type 'help' to see authorized protocols.", type: "system" },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTypingSim, setIsTypingSim] = useState(true);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto scroll to bottom of terminal
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  // Command simulation on startup
  useEffect(() => {
    const runSimulation = async () => {
      await sleep(1000);
      await typeCommand("whoami");
      await sleep(800);
      await typeCommand("specialization");
      await sleep(800);
      setIsTypingSim(false);
    };

    runSimulation();
  }, []);

  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  const typeCommand = async (cmd: string) => {
    // Type out the characters
    let currentText = "";
    for (let i = 0; i < cmd.length; i++) {
      currentText += cmd[i];
      setInputValue(currentText);
      await sleep(100);
    }
    await sleep(250);
    executeCommand(cmd);
    setInputValue("");
  };

  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    const newHistory = [...history, { text: `> ${cmd}`, type: "input" as const }];

    if (trimmed === "clear") {
      setHistory([]);
      return;
    }

    if (trimmed in COMMAND_RESPONSES) {
      const responseLines = COMMAND_RESPONSES[trimmed].map((line) => ({
        text: line,
        type: "output" as const,
      }));
      setHistory([...newHistory, ...responseLines]);
    } else {
      setHistory([
        ...newHistory,
        { text: `bash: command not found: ${cmd}. Type 'help' for instructions.`, type: "error" as const }
      ]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isTypingSim) return;
    executeCommand(inputValue);
    setInputValue("");
  };

  const focusTerminal = () => {
    if (!isTypingSim) {
      inputRef.current?.focus();
    }
  };

  return (
    <div
      onClick={focusTerminal}
      className="w-full h-[380px] bg-cyber-bg/90 rounded-xl border border-cyber-primary/20 hover:border-cyber-primary/45 shadow-[0_20px_50px_rgba(0,0,0,0.6)] font-mono text-xs overflow-hidden flex flex-col cursor-text relative group transition-all duration-300"
    >
      {/* Terminal Top Window Bar */}
      <div className="bg-cyber-surface px-4 py-3 flex items-center justify-between border-b border-white/5 select-none">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <div className="flex items-center gap-1.5 text-cyber-text-secondary text-[11px] font-semibold tracking-wide">
          <Terminal className="w-3.5 h-3.5 text-cyber-primary" />
          <span>anuj@security-node: ~</span>
        </div>
        <div className="w-12" /> {/* spacer for visual symmetry */}
      </div>

      {/* Terminal Terminal Logs Output Area */}
      <div className="flex-1 p-5 overflow-y-auto space-y-2.5 scrollbar-thin scrollbar-thumb-cyber-primary/20">
        {history.map((line, idx) => (
          <div
            key={idx}
            className={`whitespace-pre-wrap leading-relaxed ${
              line.type === "input"
                ? "text-white font-semibold"
                : line.type === "system"
                ? "text-cyber-secondary"
                : line.type === "error"
                ? "text-red-400 flex items-start gap-1"
                : "text-cyber-text-secondary"
            }`}
          >
            {line.type === "error" && <ShieldAlert className="w-3.5 h-3.5 mt-0.5 shrink-0" />}
            <span>{line.text}</span>
          </div>
        ))}

        {/* Input line */}
        <form onSubmit={handleSubmit} className="flex items-center gap-1.5 pt-1">
          <span className="text-cyber-primary font-bold">{">"}</span>
          <div className="flex-1 relative flex items-center">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isTypingSim}
              className="w-full bg-transparent text-white border-0 outline-none p-0 focus:ring-0 focus:outline-none placeholder-white/20 select-text"
              autoFocus
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck="false"
              placeholder={isTypingSim ? "" : "run command..."}
            />
            {/* Blinking cursor emulation */}
            {inputValue === "" && (
              <span className="absolute left-0 w-1.5 h-3.5 bg-cyber-primary animate-pulse" />
            )}
          </div>
        </form>
        <div ref={terminalEndRef} />
      </div>

      {/* Subtle scanline grid lines layer */}
      <div className="absolute inset-0 pointer-events-none opacity-5 bg-gradient-to-b from-transparent to-cyber-primary/20" />
    </div>
  );
}
