import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

// Interface for report data
interface ReportData {
  title: string;
  period: string;
  summary: Record<string, string | number>;
  details: Record<string, any>[];
}

// Interface for user data
interface UserData {
  first_name: string;
  last_name: string;
}

const Reports = () => {
  const [selectedReport, setSelectedReport] = useState('water-quality');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isLoadingUser, setIsLoadingUser] = useState(true);
  const location = useLocation(); // Add this to track current location

  // Function to check if current path matches the nav item
  const isActiveNavItem = (path: string) => {
    return location.pathname === path;
  };

  // Function to fetch user data (same as dashboard)
  const fetchUserData = async () => {
    try {
      setIsLoadingUser(true);
      const response = await fetch('/api/user/profile', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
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
    
    if (firstName && lastName) {
      return firstName;
    } else if (firstName) {
      return firstName;
    } else if (lastName) {
      return lastName;
    }
    return 'User';
  };

  // AquaLuminus system reports data
  const reportData: Record<string, ReportData> = {
    'water-quality': {
      title: 'Water Quality Analysis Report',
      period: 'Last 30 Days',
      summary: {
        avgTemperature: '24.3°C',
        waterClarity: '92%',
        avgPH: '7.4',
        oxygenLevel: '7.2 mg/L'
      },
      details: [
        { date: 'Aug 25, 2025', temperature: '24.5°C', clarity: '92%', pH: '7.4', oxygen: '7.2 mg/L', status: 'Optimal' },
        { date: 'Aug 24, 2025', temperature: '24.2°C', clarity: '91%', pH: '7.3', oxygen: '7.1 mg/L', status: 'Good' },
        { date: 'Aug 23, 2025', temperature: '24.8°C', clarity: '89%', pH: '7.5', oxygen: '6.9 mg/L', status: 'Good' },
        { date: 'Aug 22, 2025', temperature: '24.1°C', clarity: '94%', pH: '7.2', oxygen: '7.4 mg/L', status: 'Optimal' },
        { date: 'Aug 21, 2025', temperature: '24.6°C', clarity: '90%', pH: '7.3', oxygen: '7.0 mg/L', status: 'Good' }
      ]
    },
    'uv-performance': {
      title: 'UV Sterilizer Performance Report',
      period: 'Last 7 Days',
      summary: {
        totalRuntime: '29.3 hours',
        avgEffectiveness: '94.7%',
        energyUsed: '73.2 kWh',
        cycles: '28 cycles'
      },
      details: [
        { day: 'Monday', runtime: '4.2h', effectiveness: '95%', energy: '10.5 kWh', cycles: 4 },
        { day: 'Tuesday', runtime: '3.8h', effectiveness: '94%', energy: '9.5 kWh', cycles: 4 },
        { day: 'Wednesday', runtime: '4.5h', effectiveness: '96%', energy: '11.2 kWh', cycles: 5 },
        { day: 'Thursday', runtime: '4.0h', effectiveness: '93%', energy: '10.0 kWh', cycles: 4 },
        { day: 'Friday', runtime: '4.3h', effectiveness: '95%', energy: '10.7 kWh', cycles: 4 },
        { day: 'Saturday', runtime: '3.9h', effectiveness: '94%', energy: '9.7 kWh', cycles: 3 },
        { day: 'Sunday', runtime: '4.1h', effectiveness: '95%', energy: '10.2 kWh', cycles: 4 }
      ]
    },
    'energy-consumption': {
      title: 'Energy Consumption Report',
      period: 'Current Month',
      summary: {
        totalConsumption: '186.5 kWh',
        avgDailyUsage: '7.4 kWh',
        estimatedCost: '₱2,331',
        efficiency: '+8.2%'
      },
      details: [
        { component: 'UV Sterilizer', consumption: '73.2 kWh', percentage: '39.2%', cost: '₱915', status: 'Normal' },
        { component: 'Water Pump', consumption: '45.8 kWh', percentage: '24.5%', cost: '₱573', status: 'Normal' },
        { component: 'Monitoring System', consumption: '28.4 kWh', percentage: '15.2%', cost: '₱355', status: 'Normal' },
        { component: 'Control Panel', consumption: '21.3 kWh', percentage: '11.4%', cost: '₱266', status: 'Normal' },
        { component: 'Sensors', consumption: '17.8 kWh', percentage: '9.5%', cost: '₱223', status: 'Normal' }
      ]
    },
    'system-maintenance': {
      title: 'System Maintenance Report',
      period: 'Last 90 Days',
      summary: {
        totalChecks: '12 checks',
        uptime: '99.8%',
        filterLife: '78%',
        nextMaintenance: '22 days'
      },
      details: [
        { date: 'Aug 20, 2025', type: 'Scheduled Check', component: 'UV Lamp', status: 'Completed', notes: 'Optimal performance' },
        { date: 'Aug 15, 2025', type: 'Filter Inspection', component: 'Main Filter', status: 'Completed', notes: '78% life remaining' },
        { date: 'Aug 10, 2025', type: 'Sensor Calibration', component: 'pH Sensor', status: 'Completed', notes: 'Recalibrated successfully' },
        { date: 'Aug 05, 2025', type: 'System Update', component: 'Control Software', status: 'Completed', notes: 'Updated to v2.1.3' },
        { date: 'Jul 30, 2025', type: 'Deep Clean', component: 'Water Tank', status: 'Completed', notes: 'Full system sanitization' }
      ]
    }
  };

  const currentReport = reportData[selectedReport];

  // Get report icon based on type
  const getReportIcon = (reportType: string) => {
    switch (reportType) {
      case 'water-quality': return '💧';
      case 'uv-performance': return '☀️';
      case 'energy-consumption': return '⚡';
      case 'system-maintenance': return '🔧';
      default: return '📊';
    }
  };

  // Real-time updates
  useEffect(() => {
    fetchUserData();
    
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearInterval(timeInterval);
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

  // Function to generate and download PDF
  const downloadPDF = () => {
    const printWindow = window.open('', '_blank');
    const reportHTML = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>${currentReport.title}</title>
          <style>
            body {
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              margin: 40px;
              color: #1f2937;
              line-height: 1.6;
              background: #f8fafc;
            }
            .header {
              text-align: center;
              margin-bottom: 40px;
              border-bottom: 3px solid #0ea5e9;
              padding-bottom: 20px;
              background: white;
              padding: 30px;
              border-radius: 16px;
              box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
            }
            .header h1 {
              color: #0f172a;
              font-size: 32px;
              margin: 0 0 10px 0;
              font-weight: 700;
            }
            .header .subtitle {
              color: #0ea5e9;
              font-size: 18px;
              margin: 5px 0 15px 0;
              font-weight: 600;
            }
            .header .period {
              color: #64748b;
              font-size: 16px;
            }
            .aqua-logo {
              display: flex;
              align-items: center;
              justify-content: center;
              gap: 15px;
              margin-bottom: 20px;
            }
            .summary {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
              gap: 20px;
              margin-bottom: 40px;
            }
            .summary-card {
              background: linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%);
              padding: 25px;
              border-radius: 16px;
              border: 2px solid #0ea5e9;
              text-align: center;
              box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            }
            .summary-card h3 {
              color: #0f172a;
              font-size: 28px;
              margin: 0 0 8px 0;
              font-weight: 700;
            }
            .summary-card p {
              color: #0369a1;
              font-size: 14px;
              margin: 0;
              text-transform: uppercase;
              font-weight: 600;
              letter-spacing: 0.5px;
            }
            .details {
              margin-top: 30px;
              background: white;
              border-radius: 16px;
              overflow: hidden;
              box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
            }
            .details h2 {
              color: #0f172a;
              padding: 25px;
              margin: 0;
              background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
              border-bottom: 2px solid #e2e8f0;
              font-size: 24px;
              display: flex;
              align-items: center;
              gap: 10px;
            }
            table {
              width: 100%;
              border-collapse: collapse;
            }
            th, td {
              padding: 16px 25px;
              text-align: left;
              border-bottom: 1px solid #e2e8f0;
            }
            th {
              background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
              font-weight: 600;
              color: #374151;
              font-size: 14px;
              text-transform: uppercase;
              letter-spacing: 0.5px;
            }
            td {
              color: #374151;
              font-size: 15px;
            }
            .status-optimal { color: #059669; font-weight: 600; }
            .status-good { color: #0ea5e9; font-weight: 600; }
            .status-normal { color: #0ea5e9; font-weight: 600; }
            .status-completed { color: #059669; font-weight: 600; }
            .footer {
              margin-top: 40px;
              text-align: center;
              color: #64748b;
              font-size: 12px;
              border-top: 2px solid #e2e8f0;
              padding-top: 20px;
              background: white;
              padding: 25px;
              border-radius: 16px;
              box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            }
            .generated-info {
              background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
              color: #1e40af;
              padding: 20px;
              border-radius: 12px;
              margin-bottom: 20px;
              text-align: center;
              font-weight: 600;
              border: 2px solid #3b82f6;
            }
            @media print {
              body { margin: 20px; background: white; }
              .summary { grid-template-columns: repeat(2, 1fr); }
              .header, .details, .footer { box-shadow: none; }
            }
          </style>
        </head>
        <body>
          <div class="generated-info">
            💧 AquaLuminus System Report • Generated on ${new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </div>
          
          <div class="header">
            <div class="aqua-logo">
              <div style="font-size: 48px;">${getReportIcon(selectedReport)}</div>
              <div>
                <h1>${currentReport.title}</h1>
                <div class="subtitle">AquaLuminus Water Treatment System</div>
              </div>
            </div>
            <p class="period"><strong>Report Period:</strong> ${currentReport.period}</p>
          </div>
          
          <div class="summary">
            ${Object.entries(currentReport.summary).map(([key, value]) => `
              <div class="summary-card">
                <h3>${value}</h3>
                <p>${key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</p>
              </div>
            `).join('')}
          </div>
          
          <div class="details">
            <h2>${getReportIcon(selectedReport)} Detailed Analysis</h2>
            <table>
              <thead>
                <tr>
                  ${Object.keys(currentReport.details[0]).map(key => `
                    <th>${key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</th>
                  `).join('')}
                </tr>
              </thead>
              <tbody>
                ${currentReport.details.map(row => `
                  <tr>
                    ${Object.values(row).map(value => {
                      let cellClass = '';
                      const valueStr = String(value).toLowerCase();
                      if (valueStr.includes('optimal')) cellClass = 'status-optimal';
                      else if (valueStr.includes('good') || valueStr.includes('normal')) cellClass = 'status-good';
                      else if (valueStr.includes('completed')) cellClass = 'status-completed';
                      return `<td class="${cellClass}">${value}</td>`;
                    }).join('')}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          
          <div class="footer">
            <p><strong>🔒 AquaLuminus System Report</strong> • Generated automatically by the monitoring system</p>
            <p>For technical support or inquiries, contact your system administrator</p>
            <p style="margin-top: 10px; font-size: 10px; color: #94a3b8;">This report contains confidential system data. Handle according to your organization's data protection policies.</p>
          </div>
        </body>
      </html>
    `;
    
    if (printWindow) {
      printWindow.document.write(reportHTML);
      printWindow.document.close();
      
      setTimeout(() => {
        printWindow.print();
        printWindow.close();
      }, 500);
    } else {
      alert('Unable to open print window. Please check your browser settings.');
    }
  };

  // Card component matching dashboard style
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
      ${hover ? 'hover:scale-105 transition-transform duration-300' : ''} 
      ${className}
    `}>
      {children}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 via-blue-600 to-blue-400 text-white">
      {/* Header - Same as Dashboard */}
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
                AquaLuminus Reports
              </h1>
              <p className="text-sm text-slate-400">System Performance & Analytics Dashboard</p>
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

          {/* User Section */}
          <div className="flex items-center gap-4">
            <button
              onClick={downloadPDF}
              className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-6 py-3 rounded-lg transition-all duration-200 shadow-lg hover:shadow-cyan-500/25"
            >
              <span className="text-lg">📥</span>
              <span className="font-medium">Download PDF</span>
            </button>
            <div className="flex items-center gap-2 px-4 py-2 bg-cyan-400/10 border border-cyan-400 rounded-full">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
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

      {/* Navigation Bar - FIXED */}
      <nav className="bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-600 px-8 py-4">
        <div className="flex items-center justify-center">
          <div className="flex items-center space-x-6">
            <Link 
              to="/dashboard" 
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                isActiveNavItem('/dashboard') 
                  ? 'bg-blue-400/10 border border-blue-400/30 text-blue-400 hover:bg-blue-400/20' 
                  : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
              }`}
            >
              <span>🏠</span>
              <span className="text-sm font-medium">Dashboard</span>
            </Link>
            <Link 
              to="/alerts" 
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                isActiveNavItem('/alerts') 
                  ? 'bg-orange-400/10 border border-orange-400/30 text-orange-400 hover:bg-orange-400/20' 
                  : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
              }`}
            >
              <span>🚨</span>
              <span className="text-sm font-medium">Alerts</span>
            </Link>
            <Link 
              to="/report" 
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                isActiveNavItem('/report') 
                  ? 'bg-blue-400/10 border border-blue-400/30 text-blue-400 hover:bg-blue-400/20' 
                  : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
              }`}
            >
              <span>📊</span>
              <span className="text-sm font-medium">Reports</span>
            </Link>
            <Link 
              to="/users" 
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                isActiveNavItem('/users') 
                  ? 'bg-blue-400/10 border border-blue-400/30 text-blue-400 hover:bg-blue-400/20' 
                  : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
              }`}
            >
              <span>👥</span>
              <span className="text-sm font-medium">Users</span>
            </Link>
            <Link 
              to="/activity-logs" 
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                isActiveNavItem('/activity-logs') 
                  ? 'bg-blue-400/10 border border-blue-400/30 text-blue-400 hover:bg-blue-400/20' 
                  : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
              }`}
            >
              <span>📋</span>
              <span className="text-sm font-medium">Activity Logs</span>
            </Link>
            <a 
              href="#settings" 
              className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-700/50 hover:text-white transition-all duration-300"
            >
              <span>⚙️</span>
              <span className="text-sm font-medium">Settings</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Back Button */}
      <div className="px-8 py-4">
        <button
          onClick={() => window.history.back()}
          className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 border border-slate-600 rounded-lg transition-colors duration-200 group"
        >
          <svg 
            className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span className="text-slate-400 group-hover:text-white transition-colors text-sm">Back</span>
        </button>
      </div>

      <div className="w-full max-w-[1800px] mx-auto p-8">
        {/* Report Type Selection */}
        <Card className="mb-8">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-white mb-1 flex items-center gap-3">
              <span className="text-2xl">📊</span>
              Select Report Type
            </h2>
            <p className="text-sm text-slate-400">Choose from available system reports</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(reportData).map(([key, report]) => (
              <button
                key={key}
                onClick={() => setSelectedReport(key)}
                className={`p-4 rounded-xl transition-all duration-300 flex flex-col items-center gap-3 ${
                  selectedReport === key
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/25'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600 border border-slate-600 hover:border-cyan-400/50'
                }`}
              >
                <span className="text-3xl">{getReportIcon(key)}</span>
                <div className="text-center">
                  <div className="font-medium text-sm">{report.title.split(' ')[0]} {report.title.split(' ')[1]}</div>
                  <div className="text-xs opacity-75">{report.period}</div>
                </div>
              </button>
            ))}
          </div>
        </Card>

        {/* Report Content */}
        <Card className="mb-8">
          <div className="mb-6 border-b border-slate-600 pb-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                  <span className="text-3xl">{getReportIcon(selectedReport)}</span>
                  {currentReport.title}
                </h2>
                <p className="text-slate-400">{currentReport.period}</p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-green-400/10 border border-green-400/30 rounded-full">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-green-400">Live Data</span>
              </div>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {Object.entries(currentReport.summary).map(([key, value]) => (
              <div key={key} className="bg-gradient-to-br from-slate-700 to-slate-600 p-6 rounded-xl border border-slate-500">
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-400 mb-2">{value}</div>
                  <div className="text-sm text-slate-400 uppercase tracking-wide">
                    {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Detailed Table */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <span>📋</span>
              Detailed Analysis
            </h3>
            <div className="bg-slate-700 rounded-lg overflow-hidden border border-slate-600">
              <table className="w-full">
                <thead className="bg-slate-600">
                  <tr>
                    {Object.keys(currentReport.details[0]).map((key) => (
                      <th key={key} className="px-6 py-4 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">
                        {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {currentReport.details.map((row, index) => (
                    <tr key={index} className={`${index % 2 === 0 ? 'bg-slate-700' : 'bg-slate-600/50'} hover:bg-slate-600/70 transition-colors duration-200`}>
                      {Object.values(row).map((value, cellIndex) => (
                        <td key={cellIndex} className="px-6 py-4 whitespace-nowrap text-sm text-slate-200">
                          {typeof value === 'string' && (value.includes('Optimal') || value.includes('Completed')) ? (
                            <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-400/10 border border-green-400/30 text-green-400 rounded-full text-xs">
                              ✅ {value}
                            </span>
                          ) : typeof value === 'string' && (value.includes('Good') || value.includes('Normal')) ? (
                            <span className="inline-flex items-center gap-1 px-2 py-1 bg-cyan-400/10 border border-cyan-400/30 text-cyan-400 rounded-full text-xs">
                              ℹ️ {value}
                            </span>
                          ) : (
                            value
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Reports;