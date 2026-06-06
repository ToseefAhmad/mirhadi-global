"use client";

import { motion } from "framer-motion";

export function DotMapPattern({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <motion.svg
        className="h-full w-full opacity-[0.15]"
        viewBox="0 0 800 400"
        preserveAspectRatio="xMidYMid slice"
        initial={false}
        animate={{ opacity: [0.1, 0.18, 0.1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <defs>
          <pattern id="dots" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="currentColor" className="text-aqua" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" />
        {/* Abstract continent shapes */}
        <ellipse cx="200" cy="180" rx="80" ry="50" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-teal/30" />
        <ellipse cx="400" cy="150" rx="60" ry="40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-teal/20" />
        <ellipse cx="580" cy="200" rx="90" ry="55" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-teal/25" />
        <ellipse cx="650" cy="120" rx="40" ry="30" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-aqua/20" />
      </motion.svg>
    </div>
  );
}
