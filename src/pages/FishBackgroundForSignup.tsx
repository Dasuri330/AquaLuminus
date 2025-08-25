import { useEffect, useState } from "react";

type Fish = {
  id: number;
  x: number;
  y: number;
  speed: number;
  size: number;
  direction: number;
  type: string;
};

export default function FishBackgroundForSignup() {
  const [fish, setFish] = useState<Fish[]>([]);

  useEffect(() => {
    const screenWidth =
      typeof window !== "undefined" ? window.innerWidth : 1200;
    const screenHeight =
      typeof window !== "undefined" ? window.innerHeight : 800;

    const fishTypes = ["nemo", "goldfish", "bluefish", "guppy", "zebra"];

    // Create many fish
    const fishArray: Fish[] = Array.from({ length: 20 }, (_, i) => {
      const startX = Math.random() * screenWidth;
      const startY = Math.random() * screenHeight;
      const direction = Math.random() * Math.PI * 2;

      return {
        id: i,
        x: startX,
        y: startY,
        speed: Math.random() * 1.5 + 0.8,
        size: Math.random() * 0.4 + 0.6,
        direction,
        type: fishTypes[Math.floor(Math.random() * fishTypes.length)],
      };
    });

    setFish(fishArray);

    const animateFish = () => {
      setFish((prevFish) =>
        prevFish.map((fishItem) => {
          let newX = fishItem.x + Math.cos(fishItem.direction) * fishItem.speed;
          let newY = fishItem.y + Math.sin(fishItem.direction) * fishItem.speed;

          // Wrap fish around screen instead of respawning
          if (newX < -60) newX = screenWidth + 60;
          if (newX > screenWidth + 60) newX = -60;
          if (newY < -40) newY = screenHeight + 40;
          if (newY > screenHeight + 40) newY = -40;

          return { ...fishItem, x: newX, y: newY };
        })
      );
    };

    const interval = setInterval(animateFish, 50);
    return () => clearInterval(interval);
  }, []);

  // Different fish types
  const FishSVG = ({ fish }: { fish: Fish }) => {
    const rotation = (fish.direction * 180) / Math.PI;

    return (
      <div
        className="absolute pointer-events-none transition-all duration-100 ease-linear"
        style={{
          left: `${fish.x}px`,
          top: `${fish.y}px`,
          transform: `scale(${fish.size}) rotate(${rotation}deg) scaleX(-1)`,
          transformOrigin: "center center",
        }}
      >
        {fish.type === "nemo" && (
          <svg
            width="60"
            height="40"
            viewBox="0 0 60 40"
            className="drop-shadow-md"
          >
            <ellipse cx="30" cy="20" rx="18" ry="12" fill="#FF6B35" />
            <ellipse cx="22" cy="20" rx="3" ry="12" fill="white" />
            <ellipse cx="35" cy="20" rx="2" ry="10" fill="white" />
            <ellipse cx="20" cy="20" rx="1" ry="12" fill="black" />
            <ellipse cx="25" cy="20" rx="1" ry="12" fill="black" />
            <ellipse cx="33" cy="20" rx="1" ry="10" fill="black" />
            <ellipse cx="37" cy="20" rx="1" ry="10" fill="black" />
            <path d="M 48 20 L 58 15 L 58 25 Z" fill="#FF6B35" />
            <path d="M 25 8 L 30 4 L 35 8 Z" fill="#FF8C69" />
            <path d="M 25 32 L 30 36 L 35 32 Z" fill="#FF8C69" />
            <circle cx="22" cy="16" r="4" fill="white" />
            <circle cx="23" cy="16" r="2.5" fill="black" />
          </svg>
        )}
        {fish.type === "goldfish" && (
          <svg width="60" height="40" viewBox="0 0 60 40">
            <ellipse cx="30" cy="20" rx="18" ry="12" fill="#FFD700" />
            <path d="M 48 20 L 58 10 L 58 30 Z" fill="#FFD700" />
            <circle cx="20" cy="18" r="3" fill="white" />
            <circle cx="21" cy="18" r="2" fill="black" />
          </svg>
        )}
        {fish.type === "bluefish" && (
          <svg width="60" height="40" viewBox="0 0 60 40">
            <ellipse cx="30" cy="20" rx="18" ry="12" fill="#1E90FF" />
            <path d="M 48 20 L 58 12 L 58 28 Z" fill="#1E90FF" />
            <circle cx="20" cy="18" r="3" fill="white" />
            <circle cx="21" cy="18" r="2" fill="black" />
          </svg>
        )}
        {fish.type === "guppy" && (
          <svg width="60" height="40" viewBox="0 0 60 40">
            <ellipse cx="30" cy="20" rx="15" ry="10" fill="#8A2BE2" />
            <path d="M 45 20 L 58 10 L 58 30 Z" fill="#9370DB" />
            <circle cx="20" cy="18" r="3" fill="white" />
            <circle cx="21" cy="18" r="2" fill="black" />
          </svg>
        )}
        {fish.type === "zebra" && (
          <svg width="60" height="40" viewBox="0 0 60 40">
            <ellipse
              cx="30"
              cy="20"
              rx="18"
              ry="12"
              fill="white"
              stroke="black"
              strokeWidth="2"
            />
            <path
              d="M 48 20 L 58 10 L 58 30 Z"
              fill="white"
              stroke="black"
              strokeWidth="2"
            />
            <circle cx="20" cy="18" r="3" fill="black" />
          </svg>
        )}
      </div>
    );
  };

  return (
    <>
      {/* UV Light at the Top */}
      <div className="absolute top-0 left-0 w-full h-16 bg-gradient-to-b from-cyan-300/70 to-transparent animate-uvGlow z-20"></div>

      {/* Fish */}
      <div className="absolute inset-0 pointer-events-none">
        {fish.map((fishItem) => (
          <FishSVG key={fishItem.id} fish={fishItem} />
        ))}
      </div>

      {/* Bubbles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 25 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white opacity-15"
            style={{
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 12 + 4}px`,
              height: `${Math.random() * 12 + 4}px`,
              animation: `bubbleFloat ${
                Math.random() * 12 + 6
              }s linear infinite`,
              animationDelay: `${Math.random() * 8}s`,
            }}
          />
        ))}
      </div>

      {/* Animations */}
      <style>{`
        @keyframes bubbleFloat {
          0% { transform: translateY(100vh) scale(0); opacity: 0; }
          10% { opacity: 0.2; }
          90% { opacity: 0.2; }
          100% { transform: translateY(-100px) scale(1); opacity: 0; }
        }
        @keyframes uvGlow {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        .animate-uvGlow {
          animation: uvGlow 2s ease-in-out infinite;
        }
      `}</style>
    </>
  );
}
