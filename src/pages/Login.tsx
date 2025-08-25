import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

type Fish = {
  id: number;
  x: number;
  y: number;
  speed: number;
  size: number;
  direction: number;
  type: string;
};

export default function Login() {
  const navigate = useNavigate();
  const [fish, setFish] = useState<Fish[]>([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Login function
  const handleLogin = async () => {
    // Clear previous errors
    setError("");
    
    // Validate inputs
    if (!email.trim() || !password.trim()) {
      setError("Please fill in all fields");
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);

    try {
      // Make API call to your backend (port 5000)
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password: password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Login successful
        console.log('Login successful:', data);
        
        // Store user data in localStorage
        if (data.user) {
          localStorage.setItem('user', JSON.stringify(data.user));
        }
        
        // Store authentication token if provided
        if (data.token) {
          localStorage.setItem('authToken', data.token);
        }
        
        // Navigate to dashboard
        navigate('/dashboard');
        
      } else {
        // Login failed
        setError(data.message || 'Login failed. Please check your credentials.');
      }
      
    } catch (error) {
      console.error('Login error:', error);
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Enter key press
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isLoading) {
      handleLogin();
    }
  };

  // Toggle password visibility
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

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
    <div className="relative flex items-center justify-center min-h-screen bg-gradient-to-b from-[#0a1f44] via-[#1E40AF] to-[#3B82F6] overflow-hidden">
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

      {/* Login Card */}
      <div className="relative z-30 w-full max-w-md bg-white bg-opacity-95 backdrop-blur-sm rounded-2xl shadow-2xl p-8">
        {/* Logo Section */}
        <div className="flex justify-center mb-1 -mt-4">
          <img
            src="/AquaLuminus.png"
            alt="Logo"
            className="max-h-40 max-w-40 object-contain border-0 outline-none"
          />
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-center mb-4 -mt-2 text-gray-800">
          Login
        </h2>

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* Form */}
        <div className="space-y-4" onKeyPress={handleKeyPress}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border border-black rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            required
            disabled={isLoading}
            autoComplete="email"
          />
          
          {/* Password Input with Eye Toggle */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 pr-12 border border-black rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
              disabled={isLoading}
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
              disabled={isLoading}
            >
              <FontAwesomeIcon 
                icon={showPassword ? faEyeSlash : faEye} 
                className="w-5 h-5"
              />
            </button>
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center space-x-2">
              <input type="checkbox" className="h-4 w-4 text-blue-600" />
              <span>Remember me</span>
            </label>
            <a
              href="/forgot-password"
              className="text-blue-600 hover:underline"
            >
              Forgot password?
            </a>
          </div>

          <button
            type="button"
            onClick={handleLogin}
            disabled={isLoading || !email.trim() || !password.trim()}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed transition transform hover:scale-105 disabled:transform-none"
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
          
        </div>

        {/* Signup link */}
        <p className="text-center text-sm mt-4 text-black-600">
          Don't have an account?{" "}
          <a href="/signup" className="text-blue-600 hover:underline font-medium">
            Sign up
          </a>
        </p>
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
    </div>
  );
}