"use client";

import { ReactNode } from "react";

interface AnimatedBorderProps {
  children: ReactNode;
  className?: string;
  speed?: "slow" | "normal" | "fast";
}

export function AnimatedBorder({ children, className = "", speed = "normal" }: AnimatedBorderProps) {
  const speedClasses = {
    slow: "animate-gradient-slow",
    normal: "animate-gradient",
    fast: "animate-gradient-fast",
  };

  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-0 rounded-inherit">
        <div
          className={`absolute inset-0 rounded-inherit bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-75 ${speedClasses[speed]}`}
          style={{
            padding: "2px",
            background: "linear-gradient(90deg, #3b82f6, #8b5cf6, #ec4899, #06b6d4, #3b82f6)",
            backgroundSize: "400% 400%",
            animation: "gradient-shift 8s ease infinite",
          }}
        />
      </div>
      <div className="relative rounded-inherit bg-white dark:bg-neutral-950">
        {children}
      </div>
    </div>
  );
}
