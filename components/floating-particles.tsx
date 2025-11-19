"use client";

import { useEffect, useState } from "react";
import { useScrollY, useMousePosition } from "@/hooks/use-scroll-animation";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  color: string;
}

export function FloatingParticles() {
  const scrollY = useScrollY();
  const mousePosition = useMousePosition();
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate particles
    const newParticles: Particle[] = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 4 + 2,
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: (Math.random() - 0.5) * 0.5,
      opacity: Math.random() * 0.5 + 0.2,
      color: ["#3b82f6", "#8b5cf6", "#ec4899", "#06b6d4"][
        Math.floor(Math.random() * 4)
      ],
    }));

    setParticles(newParticles);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setParticles((prev) =>
        prev.map((particle) => {
          let newX = particle.x + particle.speedX;
          let newY = particle.y + particle.speedY;

          // Wrap around screen
          if (newX < 0) newX = window.innerWidth;
          if (newX > window.innerWidth) newX = 0;
          if (newY < 0) newY = window.innerHeight;
          if (newY > window.innerHeight) newY = 0;

          return { ...particle, x: newX, y: newY };
        })
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size,
            backgroundColor: particle.color,
            opacity: particle.opacity,
            boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
            transform: `translateY(${scrollY * 0.1}px)`,
            transition: "transform 0.1s ease-out",
          }}
        />
      ))}

      {/* Gradient Orbs */}
      <div
        className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(59, 130, 246, 0.5) 0%, transparent 70%)",
          left: mousePosition.x * 0.1,
          top: mousePosition.y * 0.1,
          transform: `translate(${mousePosition.x * 0.05}px, ${scrollY * 0.05}px)`,
          transition: "all 0.3s ease-out",
        }}
      />
      <div
        className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(139, 92, 246, 0.5) 0%, transparent 70%)",
          right: mousePosition.x * 0.1,
          bottom: mousePosition.y * 0.1,
          transform: `translate(-${mousePosition.x * 0.05}px, ${scrollY * 0.05}px)`,
          transition: "all 0.3s ease-out",
        }}
      />
    </div>
  );
}
