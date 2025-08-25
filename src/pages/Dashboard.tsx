import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // Add this import
import { PieChart, Pie, Cell, Legend, ResponsiveContainer } from 'recharts';

// Interface for user data
interface UserData {
  first_name: string;
  last_name: string;
}

const AquaLuminusDashboard = () => {
  // State for user data
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isLoadingUser, setIsLoadingUser] = useState(true);

  // State for real-time data
  const [currentTemp, setCurrentTemp] = useState(24.5);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [waterLevel, setWaterLevel] = useState(85);
  const [oxygenLevel, setOxygenLevel] = useState(7.2);
  const [electricalConsumption, setElectricalConsumption] = useState(2.4);
  const [uvLampStatus, setUvLampStatus] = useState(true); // UV Lamp status (ON/OFF)

  // Function to fetch user data from sign_up table
  const fetchUserData = async () => {
    try {
      setIsLoadingUser(true);
      
      // Replace this URL with your actual API endpoint
      const response = await fetch('/api/user/profile', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          // Add authorization header if needed
          // 'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch user data');
      }

      const data = await response.json();
      setUserData({
        first_name: data.first_name || data.First_Name || '',
        last_name: data.last_name || data.Last_Name || ''
      });
    } catch (error) {
      console.error('Error fetching user data:', error);
      // Fallback to default name if fetch fails
      setUserData({
        first_name: 'User',
        last_name: ''
      });
    } finally {
      setIsLoadingUser(false);
    }
  };

  // Get display name
  const getDisplayName = () => {
    if (isLoadingUser) return 'Loading...';
    if (!userData) return 'User';
    
    const firstName = userData.first_name || '';
    const lastName = userData.last_name || '';
    
    // Return first name if available, otherwise full name, otherwise 'User'
    if (firstName && lastName) {
      return firstName; // Just show first name in header for cleaner look
    } else if (firstName) {
      return firstName;
    } else if (lastName) {
      return lastName;
    }
    return 'User';
  };

  // Get full name for other contexts if needed
  const getFullName = () => {
    if (isLoadingUser) return 'Loading...';
    if (!userData) return 'User';
    
    const firstName = userData.first_name || '';
    const lastName = userData.last_name || '';
    
    return `${firstName} ${lastName}`.trim() || 'User';
  };

  // Temperature history for visual representation
  const temperatureHistory = [24.2, 24.0, 24.3, 24.8, 24.7, 24.5, 24.5];
  const tempLabels = ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'];

  // System performance data for pie chart
  const systemPerformanceData = [
    { name: 'Optimal', value: 85, color: '#00ff88' },
    { name: 'Warning', value: 10, color: '#ffaa00' },
    { name: 'Error', value: 5, color: '#ff6b6b' }
  ];

  // UV performance data for visual bars
  const uvPerformanceData = [
    { day: 'Mon', runtime: 4.2, effectiveness: 95 },
    { day: 'Tue', runtime: 3.8, effectiveness: 94 },
    { day: 'Wed', runtime: 4.5, effectiveness: 96 },
    { day: 'Thu', runtime: 4.0, effectiveness: 93 },
    { day: 'Fri', runtime: 4.3, effectiveness: 95 },
    { day: 'Sat', runtime: 3.9, effectiveness: 94 },
    { day: 'Sun', runtime: 4.1, effectiveness: 95 }
  ];

  // Real-time updates
  useEffect(() => {
    // Fetch user data when component mounts
    fetchUserData();

    // Update current time every second for Philippine time
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Temperature updates every 10 seconds
    const tempInterval = setInterval(() => {
      setCurrentTemp(prev => {
        const newTemp = 24 + Math.random() * 1;
        return parseFloat(newTemp.toFixed(1));
      });
    }, 10000);

    // Water level monitoring (updates every 30 seconds)
    const waterLevelInterval = setInterval(() => {
      setWaterLevel(prev => {
        const newLevel = 80 + Math.random() * 15; // 80-95% range
        return parseFloat(newLevel.toFixed(1));
      });
    }, 30000);

    // Oxygen level monitoring (updates every 15 seconds)
    const oxygenInterval = setInterval(() => {
      setOxygenLevel(prev => {
        const newLevel = 6.5 + Math.random() * 1.5; // 6.5-8.0 mg/L range
        return parseFloat(newLevel.toFixed(1));
      });
    }, 15000);

    // Electrical consumption monitoring (updates every 60 seconds)
    const electricalInterval = setInterval(() => {
      setElectricalConsumption(prev => {
        const newConsumption = 2.0 + Math.random() * 1.0; // 2.0-3.0 kW range
        return parseFloat(newConsumption.toFixed(2));
      });
    }, 60000);

    // UV Lamp status updates (simulated every 120 seconds)
    const uvLampInterval = setInterval(() => {
      setUvLampStatus(prev => Math.random() > 0.1); // 90% chance to be ON
    }, 120000);

    return () => {
      clearInterval(timeInterval);
      clearInterval(tempInterval);
      clearInterval(waterLevelInterval);
      clearInterval(oxygenInterval);
      clearInterval(electricalInterval);
      clearInterval(uvLampInterval);
    };
  }, []);

  // Philippine Time Clock Component
  const PhilippineTimeClock = () => {
    const formatPhilippineTime = (date: Date) => {
      return new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Manila',
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      }).format(date);
    };

    const formatPhilippineDate = (date: Date) => {
      return new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Manila',
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }).format(date);
    };

    return (
      <div className="text-center">
        <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent mb-1">
          {formatPhilippineTime(currentTime)}
        </div>
        <div className="text-xs text-slate-400 uppercase tracking-wide">
          Philippine Time
        </div>
        <div className="text-xs text-slate-500 mt-1">
          {formatPhilippineDate(currentTime)}
        </div>
      </div>
    );
  };

  // Water Level Monitoring Component
  const WaterLevelMonitor = () => {
    const getWaterLevelStatus = (level: number) => {
      if (level >= 90) return { status: 'optimal', color: 'text-green-400', bg: 'bg-green-400' };
      if (level >= 80) return { status: 'good', color: 'text-cyan-400', bg: 'bg-cyan-400' };
      if (level >= 70) return { status: 'low', color: 'text-orange-400', bg: 'bg-orange-400' };
      return { status: 'critical', color: 'text-red-400', bg: 'bg-red-400' };
    };

    const levelStatus = getWaterLevelStatus(waterLevel);

    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-sm text-slate-400">Current Level</span>
          <span className={`text-sm font-semibold ${levelStatus.color}`}>
            {waterLevel.toFixed(1)}%
          </span>
        </div>
        
        {/* Water level visualization */}
        <div className="relative h-32 bg-slate-700 rounded-xl overflow-hidden border-2 border-slate-600">
          <div 
            className={`absolute bottom-0 left-0 right-0 ${levelStatus.bg} transition-all duration-1000 rounded-b-lg`}
            style={{ height: `${waterLevel}%` }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-white font-bold text-lg drop-shadow-lg">
              {waterLevel.toFixed(1)}%
            </div>
          </div>
          {/* Water ripple effect */}
          <div 
            className="absolute left-0 right-0 h-1 bg-white/30"
            style={{ bottom: `${waterLevel}%` }}
          />
        </div>

        <div className="flex justify-between text-xs text-slate-400">
          <span>Empty</span>
          <span className={levelStatus.color}>
            {levelStatus.status.toUpperCase()}
          </span>
          <span>Full</span>
        </div>
      </div>
    );
  };

  // Oxygen Level Monitoring Component
  const OxygenLevelMonitor = () => {
    const getOxygenStatus = (level: number) => {
      if (level >= 7.0) return { status: 'optimal', color: 'text-green-400' };
      if (level >= 6.0) return { status: 'adequate', color: 'text-cyan-400' };
      if (level >= 5.0) return { status: 'low', color: 'text-orange-400' };
      return { status: 'critical', color: 'text-red-400' };
    };

    const oxygenStatus = getOxygenStatus(oxygenLevel);

    return (
      <div className="space-y-4">
        <div className="text-center">
          <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent mb-2">
            {oxygenLevel.toFixed(1)}
          </div>
          <div className="text-sm text-slate-400">mg/L</div>
          <div className={`text-xs px-3 py-1 rounded-full ${oxygenStatus.color} bg-current bg-opacity-10 mt-2`}>
            {oxygenStatus.status.toUpperCase()}
          </div>
        </div>

        {/* Oxygen level bars */}
        <div className="space-y-2">
          {[8, 7, 6, 5, 4].map((level) => (
            <div key={level} className="flex items-center gap-2">
              <span className="text-xs text-slate-400 w-4">{level}</span>
              <div className="flex-1 bg-slate-700 rounded-full h-2">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    oxygenLevel >= level 
                      ? level >= 7 ? 'bg-green-400' : level >= 6 ? 'bg-cyan-400' : 'bg-orange-400'
                      : 'bg-transparent'
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // UV Lamp Status Component
  const UVLampStatusMonitor = () => {
    return (
      <div className="space-y-6">
        <div className="text-center">
          {/* Large Status Indicator */}
          <div className={`w-24 h-24 mx-auto mb-4 rounded-full flex items-center justify-center border-4 transition-all duration-500 ${
            uvLampStatus 
              ? 'bg-green-400/20 border-green-400 shadow-green-400/50 shadow-lg' 
              : 'bg-red-400/20 border-red-400 shadow-red-400/50 shadow-lg'
          }`}>
            <div className={`text-3xl ${uvLampStatus ? 'text-green-400' : 'text-red-400'}`}>
              {uvLampStatus ? '💡' : '🔴'}
            </div>
          </div>
          
          {/* Status Text */}
          <div className={`text-2xl font-bold mb-2 ${uvLampStatus ? 'text-green-400' : 'text-red-400'}`}>
            {uvLampStatus ? 'ON' : 'OFF'}
          </div>
          <div className="text-sm text-slate-400">UV Lamp Status</div>
          
          {/* Status Badge */}
          <div className={`inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold mt-3 ${
            uvLampStatus 
              ? 'bg-green-400/10 text-green-400 border border-green-400/30' 
              : 'bg-red-400/10 text-red-400 border border-red-400/30'
          }`}>
            <div className={`w-2 h-2 rounded-full mr-2 ${uvLampStatus ? 'bg-green-400' : 'bg-red-400'}`}></div>
            {uvLampStatus ? 'OPERATIONAL' : 'INACTIVE'}
          </div>
        </div>

        {/* Additional Status Information */}
        <div className="space-y-3">
          <div className="bg-slate-600/20 rounded-xl p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-slate-400">Last Status Change</span>
              <span className="text-sm text-white">{uvLampStatus ? '2 hours ago' : '30 mins ago'}</span>
            </div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-slate-400">Total Runtime Today</span>
              <span className="text-sm text-white">4.2 hours</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-400">Lamp Life Remaining</span>
              <span className="text-sm text-cyan-400">78%</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Electrical Consumption Monitoring Component
  const ElectricalConsumptionMonitor = () => {
    const dailyConsumption = electricalConsumption * 24; // kWh per day
    const monthlyCost = (dailyConsumption * 30 * 12.50).toFixed(2); // PHP 12.50 per kWh (approx Philippine rate)

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-slate-600/20 rounded-xl">
            <div className="text-2xl font-bold text-cyan-400 mb-1">
              {electricalConsumption.toFixed(2)}
            </div>
            <div className="text-xs text-slate-400">kW Current</div>
          </div>
          <div className="text-center p-4 bg-slate-600/20 rounded-xl">
            <div className="text-2xl font-bold text-green-400 mb-1">
              {dailyConsumption.toFixed(1)}
            </div>
            <div className="text-xs text-slate-400">kWh Daily</div>
          </div>
        </div>

        {/* Power consumption visualization */}
        <div className="relative">
          <div className="flex justify-between text-xs text-slate-400 mb-2">
            <span>0 kW</span>
            <span>Current: {electricalConsumption.toFixed(2)} kW</span>
            <span>5 kW</span>
          </div>
          <div className="h-4 bg-slate-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 transition-all duration-1000 rounded-full"
              style={{ width: `${(electricalConsumption / 5) * 100}%` }}
            />
          </div>
        </div>

        {/* Monthly cost estimate */}
        <div className="bg-slate-600/20 rounded-xl p-4 text-center">
          <div className="text-lg font-semibold text-yellow-400 mb-1">
            ₱{monthlyCost}
          </div>
          <div className="text-xs text-slate-400">Estimated Monthly Cost</div>
          <div className="text-xs text-slate-500 mt-1">
            Based on ₱12.50/kWh rate
          </div>
        </div>
      </div>
    );
  };

  // Reusable components
  const Card = ({
    children,
    className = "",
    hover = true
  }: {
    children: React.ReactNode;
    className?: string;
    hover?: boolean;
  }) => (
    <div className={`
      bg-gradient-to-br from-slate-800 to-slate-700 
      border border-slate-600 rounded-2xl p-6 backdrop-blur-sm
      shadow-xl
      ${hover ? 'hover:scale-105 transition-transform duration-300' : ''} no-pulse
      ${className}
    `}>
      {children}
    </div>
  );

  type MetricCardProps = {
    value: string | number;
    label: string;
    change: string;
    positive?: boolean;
  };

  const MetricCard = ({ value, label, change, positive = true }: MetricCardProps) => (
    <div className="bg-cyan-400/5 border border-cyan-400/20 rounded-xl p-5 text-center transition-all duration-300 hover:bg-cyan-400/10 hover:border-cyan-400">
      <div className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent">
        {value}
      </div>
      <div className="text-sm text-slate-400 uppercase tracking-wide mb-1">
        {label}
      </div>
      <div className={`text-xs px-2 py-1 rounded-lg ${
        positive ? 'bg-green-400/10 text-green-400' : 'bg-red-400/10 text-red-400'
      }`}>
        {change}
      </div>
    </div>
  );

  type StatusItemProps = {
    label: string;
    value: string;
    status?: 'online' | 'warning' | 'error';
  };

  const StatusItem = ({ label, value, status = 'online' }: StatusItemProps) => {
    const statusColors = {
      online: 'bg-green-400',
      warning: 'bg-orange-400',
      error: 'bg-red-400'
    };

    return (
      <div className="flex justify-between items-center p-4 bg-slate-600/30 border border-slate-600 rounded-lg">
        <div>
          <div className="text-sm text-slate-400">{label}</div>
          <div className="font-semibold text-white">{value}</div>
        </div>
        <div className={`w-2 h-2 rounded-full ${statusColors[status]}`}></div>
      </div>
    );
  };

  // Temperature Wave Visualization
  const TemperatureWave = () => {
    const maxTemp = Math.max(...temperatureHistory);
    const minTemp = Math.min(...temperatureHistory);
    const tempRange = maxTemp - minTemp || 1;

    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center text-sm text-slate-400">
          <span>00:00</span>
          <span>Current: {currentTemp}°C</span>
          <span>24:00</span>
        </div>
        
        {/* Wave-like temperature visualization */}
        <div className="relative h-32 bg-slate-700/50 rounded-lg overflow-hidden">
          <div className="absolute inset-0 flex items-end justify-between px-2">
            {temperatureHistory.map((temp, index) => {
              const height = ((temp - minTemp) / tempRange) * 100;
              return (
                <div key={index} className="flex flex-col items-center">
                  <div 
                    className="w-6 bg-gradient-to-t from-cyan-400 to-cyan-200 rounded-t-full transition-all duration-500"
                    style={{ height: `${Math.max(height, 10)}%` }}
                  />
                  <div className="text-xs text-slate-400 mt-1">{temp}°</div>
                </div>
              );
            })}
          </div>
          
          {/* Animated wave overlay */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 opacity-50">
            <div className="h-full bg-gradient-to-r from-transparent via-white to-transparent" />
          </div>
        </div>

        {/* Temperature range indicator */}
        <div className="flex justify-between text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <div className="w-2 h-2 bg-cyan-200 rounded-full" />
            High: {maxTemp}°C
          </span>
          <span className="flex items-center gap-1">
            <div className="w-2 h-2 bg-cyan-400 rounded-full" />
            Low: {minTemp}°C
          </span>
        </div>
      </div>
    );
  };

  // UV Performance Gauge
  const UVPerformanceGauge = () => {
    const avgRuntime = uvPerformanceData.reduce((sum, day) => sum + day.runtime, 0) / uvPerformanceData.length;
    const avgEffectiveness = uvPerformanceData.reduce((sum, day) => sum + day.effectiveness, 0) / uvPerformanceData.length;

    return (
      <div className="space-y-6">
        {/* Circular Progress Indicators */}
        <div className="flex justify-around">
          {/* Runtime Gauge */}
          <div className="text-center">
            <div className="relative w-24 h-24 mx-auto">
              <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" stroke="#374151" strokeWidth="2" fill="none" />
                <circle 
                  cx="12" 
                  cy="12" 
                  r="10" 
                  stroke="#00d4ff" 
                  strokeWidth="2" 
                  fill="none"
                  strokeDasharray={`${(avgRuntime / 5) * 62.83} 62.83`}
                  strokeLinecap="round"
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-lg font-bold text-cyan-400">{avgRuntime.toFixed(1)}h</div>
                </div>
              </div>
            </div>
            <div className="text-xs text-slate-400 mt-2">Avg Runtime</div>
          </div>

          {/* Effectiveness Gauge */}
          <div className="text-center">
            <div className="relative w-24 h-24 mx-auto">
              <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" stroke="#374151" strokeWidth="2" fill="none" />
                <circle 
                  cx="12" 
                  cy="12" 
                  r="10" 
                  stroke="#00ff88" 
                  strokeWidth="2" 
                  fill="none"
                  strokeDasharray={`${(avgEffectiveness / 100) * 62.83} 62.83`}
                  strokeLinecap="round"
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-lg font-bold text-green-400">{avgEffectiveness.toFixed(0)}%</div>
                </div>
              </div>
            </div>
            <div className="text-xs text-slate-400 mt-2">Effectiveness</div>
          </div>
        </div>

        {/* Weekly Performance Bars */}
        <div className="space-y-2">
          <div className="text-sm text-slate-400 mb-3">Weekly Performance</div>
          {uvPerformanceData.map((day, index) => (
            <div key={day.day} className="flex items-center gap-3">
              <div className="w-8 text-xs text-slate-400">{day.day}</div>
              <div className="flex-1 bg-slate-700 rounded-full h-2 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-1000"
                  style={{ width: `${(day.runtime / 5) * 100}%` }}
                />
              </div>
              <div className="text-xs text-slate-400 w-12 text-right">{day.runtime}h</div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 via-blue-600 to-blue-400 text-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-slate-800 to-slate-700 border-b border-slate-700 px-8 py-5">
        <div className="flex justify-between items-center">
       {/* Logo Section */}
<div className="flex items-center justify-center mb-1 -mt-4 gap-3">
  <img
    src="/AquaLuminusNoBG.png"
    alt="Logo"
    className="h-16 w-16 object-contain border-0 outline-none flex-shrink-0"
  />
  <div>
    <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent">
      AquaLuminus Dashboard
    </h1>
    <p className="text-sm text-slate-400">Real-time AquaLuminus System Monitoring Dashboard</p>
  </div>
</div>

          {/* Header Stats */}
          <div className="hidden lg:flex gap-8">
            <div className="text-center">
              <div className="text-xl font-bold text-cyan-400">99.8%</div>
              <div className="text-xs text-slate-400 uppercase tracking-wide">Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-cyan-400">4.2h</div>
              <div className="text-xs text-slate-400 uppercase tracking-wide">UV Runtime</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-cyan-400">12</div>
              <div className="text-xs text-slate-400 uppercase tracking-wide">Days Online</div>
            </div>
            {/* Philippine Time Clock */}
            <div className="border-l border-slate-600 pl-6">
              <PhilippineTimeClock />
            </div>
          </div>

          {/* User Section - Now Dynamic */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-cyan-400/10 border border-cyan-400 rounded-full">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-sm">Connected</span>
            </div>
            <div className="text-right">
              <div className="font-semibold">
                {getDisplayName()}
              </div>
              <div className="text-xs text-slate-400">Administrator</div>
            </div>
          </div>
        </div>
      </header>

        {/* Navigation Bar - Updated with React Router Links */}
        <nav className="bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-600 px-8 py-4">
          <div className="flex items-center justify-center">
            {/* Navigation Items - Centered */}
            <div className="flex items-center space-x-6">
              <Link to="/dashboard" className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-blue-400/10 border border-blue-400/30 text-blue-400 hover:bg-blue-400/20 transition-all duration-300">
                <span>🏠</span>
                <span className="text-sm font-medium">Dashboard</span>
              </Link>
              <Link to="/alerts" className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-700/50 hover:text-white transition-all duration-300">
                <span>🚨</span>
                <span className="text-sm font-medium">Alerts</span>
              </Link>
              <Link to="/report" className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-700/50 hover:text-white transition-all duration-300">
                <span>📊</span>
                <span className="text-sm font-medium">Reports</span>
              </Link>
              <Link to="/users" className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-700/50 hover:text-white transition-all duration-300">
                <span>👥</span>
                <span className="text-sm font-medium">Users</span>
              </Link>
              <Link to="/activity-logs" className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-700/50 hover:text-white transition-all duration-300">
                <span>📋</span>
                <span className="text-sm font-medium">Activity Logs</span>
              </Link>
              <a href="#settings" className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-700/50 hover:text-white transition-all duration-300">
                <span>⚙️</span>
                <span className="text-sm font-medium">Settings</span>
              </a>
            </div>
          </div>

        {/* Mobile Navigation Menu - Also updated */}
        <div className="md:hidden mt-4 pt-4 border-t border-slate-700">
          <div className="grid grid-cols-2 gap-2">
            <Link to="/dashboard" className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-blue-400/10 border border-blue-400/30 text-blue-400">
              <span>🏠</span>
              <span className="text-sm">Dashboard</span>
            </Link>
            <Link to="/alerts" className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-700/50">
              <span>🚨</span>
              <span className="text-sm">Alerts</span>
            </Link>
            <a href="#reports" className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-700/50">
              <span>📊</span>
              <span className="text-sm">Reports</span>
            </a>
            <a href="#users" className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-700/50">
              <span>👥</span>
              <span className="text-sm">Users</span>
            </a>
            <Link to="/activity-logs" className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-700/50">
              <span>📋</span>
              <span className="text-sm">Activity Logs</span>
            </Link>
            <a href="#settings" className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-700/50">
              <span>⚙️</span>
              <span className="text-sm">Settings</span>
            </a>
          </div>
        </div>
      </nav>

      <div className="w-full max-w-[1800px] mx-auto p-8">

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8 mb-8">
          {/* Charts Section */}
          <div className="xl:col-span-2 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Temperature Wave Visualization */}
            <Card>
              <div className="mb-5">
                <h3 className="text-lg font-semibold mb-1">Temperature Trend</h3>
                <p className="text-sm text-slate-400">Last 24 hours</p>
              </div>
              <TemperatureWave />
            </Card>

            {/* System Performance Chart */}
            <Card>
              <div className="mb-5">
                <h3 className="text-lg font-semibold mb-1">System Performance</h3>
                <p className="text-sm text-slate-400">Overall system status</p>
              </div>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={systemPerformanceData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                      animationBegin={0}
                      animationDuration={0}
                      isAnimationActive={false}
                    >
                      {systemPerformanceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>

          {/* Monitoring Functions Panel */}
          <div className="xl:col-span-1 space-y-6">
            {/* Water Level Monitor */}
            <Card>
              <div className="mb-5">
                <h3 className="text-lg font-semibold mb-1">Water Level</h3>
                <p className="text-sm text-slate-400">Tank capacity</p>
              </div>
              <WaterLevelMonitor />
            </Card>

            {/* Oxygen Level Monitor */}
            <Card>
              <div className="mb-5">
                <h3 className="text-lg font-semibold mb-1">Dissolved Oxygen</h3>
                <p className="text-sm text-slate-400">O₂ concentration</p>
              </div>
              <OxygenLevelMonitor />
            </Card>
          </div>

          {/* Metrics Panel */}
          <Card>
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-1">Current Metrics</h3>
              <p className="text-sm text-slate-400">Live sensor readings</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-4">
              <MetricCard 
                value={`${currentTemp}°C`}
                label="Temperature"
                change="+0.2°C from yesterday"
                positive={true}
              />
              <MetricCard 
                value={uvLampStatus ? "ON" : "OFF"}
                label="UV Lamp Status"
                change={uvLampStatus ? "Operating normally" : "Currently inactive"}
                positive={uvLampStatus}
              />
              <MetricCard 
                value="7.4"
                label="pH Level"
                change="Stable"
                positive={true}
              />
              <MetricCard 
                value="78%"
                label="Filter Life"
                change="Change in 22 days"
                positive={false}
              />
            </div>
          </Card>
        </div>

        {/* UV Performance Section */}
        <Card className="mb-8">
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-1">UV Sterilizer Performance</h3>
            <p className="text-sm text-slate-400">Runtime and effectiveness metrics</p>
          </div>
          <UVPerformanceGauge />
        </Card>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* UV Lamp Status Monitor */}
          <Card>
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-1">UV Lamp Status</h3>
              <p className="text-sm text-slate-400">Current lamp condition</p>
            </div>
            <UVLampStatusMonitor />
          </Card>

          {/* Electrical Consumption Monitor */}
          <Card>
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-1">Power Consumption</h3>
              <p className="text-sm text-slate-400">Energy monitoring</p>
            </div>
            <ElectricalConsumptionMonitor />
          </Card>

          {/* System Status */}
          <Card>
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-1">System Status</h3>
              <p className="text-sm text-slate-400">Component health</p>
            </div>
            <div className="grid grid-cols-1 gap-4">
              <StatusItem label="UV Lamp" value={uvLampStatus ? "ON" : "OFF"} status={uvLampStatus ? "online" : "error"} />
              <StatusItem label="Water Pump" value="Running" status="online" />
              <StatusItem label="Temperature Sensor" value="Active" status="online" />
              <StatusItem label="Oxygen Sensor" value="Active" status="online" />
            </div>
          </Card>

          {/* Alerts & Notifications */}
          <Card>
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-1">Alerts & Notifications</h3>
              <p className="text-sm text-slate-400">Recent system events</p>
            </div>
            <div className="space-y-4">
              <div className="bg-orange-400/10 border border-orange-400 rounded-xl p-4">
                <div className="flex items-center gap-2 font-semibold text-orange-400 mb-2">
                  <span>⚠️</span>
                  <span>Maintenance Reminder</span>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Filter replacement recommended in 22 days. Current efficiency at 78%.
                </p>
              </div>
              
              {uvLampStatus ? (
                <div className="bg-green-400/10 border border-green-400 rounded-xl p-4">
                  <div className="flex items-center gap-2 font-semibold text-green-400 mb-2">
                    <span>✅</span>
                    <span>UV Lamp Active</span>
                  </div>
                  <p className="text-sm text-slate-400">
                    UV sterilization in progress. System operating normally.
                  </p>
                </div>
              ) : (
                <div className="bg-red-400/10 border border-red-400 rounded-xl p-4">
                  <div className="flex items-center gap-2 font-semibold text-red-400 mb-2">
                    <span>🔴</span>
                    <span>UV Lamp Inactive</span>
                  </div>
                  <p className="text-sm text-slate-400">
                    UV lamp is currently OFF. Check system status or schedule.
                  </p>
                </div>
              )}
              
              <div className="bg-cyan-400/10 border border-cyan-400 rounded-xl p-4">
                <div className="flex items-center gap-2 font-semibold text-cyan-400 mb-2">
                  <span>ℹ️</span>
                  <span>Monitoring Active</span>
                </div>
                <p className="text-sm text-slate-400">
                  All monitoring functions operational. Water level: {waterLevel.toFixed(1)}%, O₂: {oxygenLevel.toFixed(1)}mg/L
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AquaLuminusDashboard;