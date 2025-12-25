"use client";

import { useEffect, useState } from "react";

export default function ChristmasTree() {
  // Sparkles around the tree
  const sparkles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    angle: (i * 360) / 12,
    distance: 80 + Math.random() * 40,
    delay: i * 0.2,
  }));

  // Snowflakes for tree area
  const [treeSnowflakes, setTreeSnowflakes] = useState<
    Array<{
      id: number;
      left: number;
      delay: number;
      duration: number;
      size?: number;
    }>
  >([]);

  useEffect(() => {
    // Generate snowflakes specifically for tree area
    const flakes = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 4,
      size: Math.random() * 0.5 + 0.8,
    }));
    setTreeSnowflakes(flakes);
  }, []);

  return (
    <div className="relative my-8 flex flex-col items-center justify-center">
      {/* Star on top */}
      <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 z-30">
        <div className="relative">
          <div className="absolute inset-0 text-6xl animate-pulse opacity-50 blur-md">
            ⭐
          </div>
        </div>
      </div>

      {/* Main Christmas Tree GIF/WebP with Multiple Animations */}
      <div className="relative z-20 overflow-visible">
        {/* Snowflakes falling on tree */}
        {treeSnowflakes.map((flake) => (
          <div
            key={flake.id}
            className="absolute text-white pointer-events-none animate-snow drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] filter brightness-150 z-40"
            style={{
              left: `${flake.left}%`,
              top: "-100px",
              animationDelay: `${flake.delay}s`,
              animationDuration: `${flake.duration}s`,
              fontSize: `${(flake.size || 1) * 1.5}rem`,
              opacity: 0.9,
            }}
          >
            ❄
          </div>
        ))}

        {/* Main tree - no animations */}
        <div className="relative flex items-center justify-center z-20">
          <img
            src="/13-46-48-414_512.webp"
            alt="Christmas tree"
            className="w-[400px] md:w-[500px] lg:w-[600px] h-auto select-none"
            style={{
              imageRendering: "auto",
              mixBlendMode: "normal",
              objectFit: "contain",
              background: "transparent",
            }}
          />
        </div>

        {/* Sparkles around tree */}
        {sparkles.map((sparkle) => (
          <div
            key={sparkle.id}
            className="absolute text-3xl md:text-4xl animate-sparkle pointer-events-none z-30"
            style={{
              top: "50%",
              left: "50%",
              transform: `translate(calc(-50% + ${
                Math.cos((sparkle.angle * Math.PI) / 180) *
                (sparkle.distance + 50)
              }px), calc(-50% + ${
                Math.sin((sparkle.angle * Math.PI) / 180) *
                (sparkle.distance + 50)
              }px))`,
              animationDelay: `${sparkle.delay}s`,
            }}
          >
            ✨
          </div>
        ))}
      </div>

      {/* Shadow under tree */}
      <div className="absolute top-[60%] left-1/2 transform -translate-x-1/2 w-[400px] h-24 bg-black/30 rounded-full blur-3xl -z-10"></div>
      <div className="absolute top-[65%] left-1/2 transform -translate-x-1/2 w-[300px] h-16 bg-black/20 rounded-full blur-2xl -z-10"></div>
    </div>
  );
}
