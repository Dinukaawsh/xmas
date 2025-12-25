"use client";

import { useEffect, useState } from "react";
import ChristmasTree from "./components/ChristmasTree";

export default function Home() {
  const [snowflakes, setSnowflakes] = useState<
    Array<{
      id: number;
      left: number;
      delay: number;
      duration: number;
      size?: number;
    }>
  >([]);
  const [enhancedSnow, setEnhancedSnow] = useState(false);
  const [fallingGifts, setFallingGifts] = useState<
    Array<{
      id: number;
      left: number;
      delay: number;
      duration: number;
    }>
  >([]);

  useEffect(() => {
    // Generate snowflakes - more visible with varying sizes
    const flakes = Array.from({ length: 80 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 4,
      size: Math.random() * 0.5 + 0.8, // Varying sizes between 0.8 and 1.3
    }));
    setSnowflakes(flakes);
  }, []);

  const handleSnowClick = () => {
    // Double the snowflakes
    setEnhancedSnow(true);

    // Generate additional snowflakes
    const additionalFlakes = Array.from({ length: 80 }, (_, i) => ({
      id: 1000 + i, // Use high ID to avoid conflicts
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 2 + Math.random() * 3,
      size: Math.random() * 0.5 + 0.8,
    }));
    setSnowflakes((prev) => [...prev, ...additionalFlakes]);

    // Generate falling gift boxes
    const gifts = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.5,
      duration: 2 + Math.random() * 1,
    }));
    setFallingGifts(gifts);

    // Reset after 2 seconds
    setTimeout(() => {
      setEnhancedSnow(false);
      setSnowflakes((prev) => prev.filter((f) => f.id < 1000));
      setFallingGifts([]);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center relative overflow-hidden">
      {/* Snow Icon Button - Right Middle Corner */}
      <button
        onClick={handleSnowClick}
        className="fixed right-4 top-1/2 -translate-y-1/2 z-50 bg-white/20 backdrop-blur-md rounded-full p-4 shadow-2xl border-2 border-white/30 hover:bg-white/30 hover:scale-110 transition-all duration-300 active:scale-95"
        aria-label="Enhance snow effect"
      >
        <div className="text-4xl animate-twinkle drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]">
          ❄️
        </div>
      </button>

      {/* Snowflakes */}
      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="absolute top-0 text-white pointer-events-none animate-snow drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] filter brightness-150"
          style={{
            left: `${flake.left}%`,
            animationDelay: `${flake.delay}s`,
            animationDuration: `${flake.duration}s`,
            fontSize: `${(flake.size || 1) * 2}rem`,
            opacity: enhancedSnow ? 1 : 0.9,
          }}
        >
          ❄
        </div>
      ))}

      {/* Falling Gift Boxes */}
      {fallingGifts.map((gift) => (
        <div
          key={gift.id}
          className="absolute top-0 pointer-events-none animate-fall-gift"
          style={{
            left: `${gift.left}%`,
            animationDelay: `${gift.delay}s`,
            animationDuration: `${gift.duration}s`,
            fontSize: "3rem",
          }}
        >
          🎁
        </div>
      ))}

      {/* Main Content */}
      <div className="z-10 flex flex-col items-center justify-center px-4 py-8">
        {/* Name */}
        <h1
          className="text-4xl md:text-6xl lg:text-7xl font-normal text-white mb-4 text-center drop-shadow-[0_0_30px_rgba(255,255,255,1)]"
          style={{ fontFamily: "var(--font-great-vibes)" }}
        >
          Wish you all merry christmas and happy new year
          <br />
          <span className="text-3xl md:text-5xl lg:text-6xl">from </span>
          <span className="text-3xl md:text-5xl lg:text-6xl">
            Dinuka Wickramarathna
          </span>
        </h1>

        {/* Christmas Tree */}
        <ChristmasTree />

        {/* Wish Message */}
        <div className="mt-12 max-w-2xl mx-auto text-center px-4">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border-2 border-white/20 shadow-2xl animate-fade-in-delayed">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 drop-shadow-lg">
              🎄 Merry Christmas! 🎄
            </h2>
            <p className="text-xl md:text-2xl text-white leading-relaxed drop-shadow-md">
              May this Christmas season bring you joy, peace, and happiness.
              Wishing you and your loved ones a wonderful holiday filled with
              love, laughter, and beautiful memories. May the new year ahead be
              filled with success, prosperity, and endless opportunities!
            </p>
            <p className="text-2xl md:text-3xl text-white mt-6 font-semibold drop-shadow-lg">
              🎅 Happy Holidays! 🎅
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
