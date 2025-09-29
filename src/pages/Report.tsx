import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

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
  const [selectedReport, setSelectedReport] = useState("ph-monitor");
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
      const response = await fetch("/api/user/profile", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch user data");
      }

      const data = await response.json();
      setUserData({
        first_name: data.first_name || data.First_Name || "",
        last_name: data.last_name || data.Last_Name || "",
      });
    } catch (error) {
      console.error("Error fetching user data:", error);
      setUserData({
        first_name: "User",
        last_name: "",
      });
    } finally {
      setIsLoadingUser(false);
    }
  };

  // Get display name
  const getDisplayName = () => {
    if (isLoadingUser) return "Loading...";
    if (!userData) return "User";

    const firstName = userData.first_name || "";
    const lastName = userData.last_name || "";

    if (firstName && lastName) {
      return firstName;
    } else if (firstName) {
      return firstName;
    } else if (lastName) {
      return lastName;
    }
    return "User";
  };

  // AquaLuminus system reports data
  const reportData: Record<string, ReportData> = {
    "ph-monitor": {
      title: "pH Level Monitoring Report",
      period: "Last 30 Days",
      summary: {
        avgPH: "7.4",
        phRange: "6.8 - 7.8",
        stabilityRating: "94.2%",
        optimalDays: "26 days",
        phTrend: "+0.1",
        bufferStatus: "Active",
      },
      details: [
        {
          date: "Aug 25, 2025",
          pH: "7.4",
          minPH: "7.2",
          maxPH: "7.6",
          bufferStatus: "Active",
          stability: "98%",
          acidityLevel: "Neutral",
          rating: "Excellent",
        },
        {
          date: "Aug 24, 2025",
          pH: "7.3",
          minPH: "7.1",
          maxPH: "7.5",
          bufferStatus: "Active",
          stability: "96%",
          acidityLevel: "Neutral",
          rating: "Excellent",
        },
        {
          date: "Aug 23, 2025",
          pH: "7.5",
          minPH: "7.3",
          maxPH: "7.7",
          bufferStatus: "Active",
          stability: "94%",
          acidityLevel: "Neutral",
          rating: "Good",
        },
        {
          date: "Aug 22, 2025",
          pH: "7.2",
          minPH: "7.0",
          maxPH: "7.4",
          bufferStatus: "Active",
          stability: "97%",
          acidityLevel: "Neutral",
          rating: "Excellent",
        },
        {
          date: "Aug 21, 2025",
          pH: "7.6",
          minPH: "7.4",
          maxPH: "7.8",
          bufferStatus: "Active",
          stability: "93%",
          acidityLevel: "Slightly Basic",
          rating: "Good",
        },
        {
          date: "Aug 20, 2025",
          pH: "7.3",
          minPH: "7.1",
          maxPH: "7.5",
          bufferStatus: "Active",
          stability: "95%",
          acidityLevel: "Neutral",
          rating: "Excellent",
        },
        {
          date: "Aug 19, 2025",
          pH: "7.1",
          minPH: "6.9",
          maxPH: "7.3",
          bufferStatus: "Active",
          stability: "92%",
          acidityLevel: "Neutral",
          rating: "Good",
        },
      ],
    },
    "water-level": {
      title: "Water Level & Tank Capacity Report",
      period: "Last 7 Days",
      summary: {
        avgWaterLevel: "87.2%",
        maxCapacity: "5,000L",
        currentVolume: "4,360L",
        dailyConsumption: "180L",
        refillFrequency: "2.3 days",
        lowLevelAlerts: "0 alerts",
      },
      details: [
        {
          day: "Monday",
          level: "89%",
          volume: "4,450L",
          consumption: "165L",
          refills: 0,
          status: "Normal",
        },
        {
          day: "Tuesday",
          level: "86%",
          volume: "4,300L",
          consumption: "175L",
          refills: 0,
          status: "Normal",
        },
        {
          day: "Wednesday",
          level: "88%",
          volume: "4,400L",
          consumption: "155L",
          refills: 1,
          status: "Refilled",
        },
        {
          day: "Thursday",
          level: "85%",
          volume: "4,250L",
          consumption: "190L",
          refills: 0,
          status: "Normal",
        },
        {
          day: "Friday",
          level: "87%",
          volume: "4,350L",
          consumption: "170L",
          refills: 0,
          status: "Normal",
        },
        {
          day: "Saturday",
          level: "90%",
          volume: "4,500L",
          consumption: "145L",
          refills: 1,
          status: "Refilled",
        },
        {
          day: "Sunday",
          level: "88%",
          volume: "4,400L",
          consumption: "160L",
          refills: 0,
          status: "Normal",
        },
      ],
    },
    "water-temperature": {
      title: "Water Temperature Report",
      period: "Last 14 Days",
      summary: {
        avgTemperature: "25.2°C",
        temperatureRange: "23.8°C - 26.5°C",
        stabilityRating: "96.8%",
        optimalDays: "13 days",
        temperatureTrend: "+0.8°C",
        heaterStatus: "Auto",
      },
      details: [
        {
          date: "Aug 25, 2025",
          temperature: "25.4°C",
          minTemp: "24.9°C",
          maxTemp: "25.8°C",
          heaterStatus: "Auto",
          stability: "98%",
          rating: "Excellent",
        },
        {
          date: "Aug 24, 2025",
          temperature: "25.1°C",
          minTemp: "24.6°C",
          maxTemp: "25.7°C",
          heaterStatus: "Auto",
          stability: "97%",
          rating: "Excellent",
        },
        {
          date: "Aug 23, 2025",
          temperature: "24.8°C",
          minTemp: "24.2°C",
          maxTemp: "25.3°C",
          heaterStatus: "Auto",
          stability: "95%",
          rating: "Good",
        },
        {
          date: "Aug 22, 2025",
          temperature: "25.6°C",
          minTemp: "25.1°C",
          maxTemp: "26.0°C",
          heaterStatus: "Auto",
          stability: "99%",
          rating: "Excellent",
        },
        {
          date: "Aug 21, 2025",
          temperature: "25.3°C",
          minTemp: "24.8°C",
          maxTemp: "25.9°C",
          heaterStatus: "Auto",
          stability: "97%",
          rating: "Excellent",
        },
        {
          date: "Aug 20, 2025",
          temperature: "25.0°C",
          minTemp: "24.5°C",
          maxTemp: "25.6°C",
          heaterStatus: "Auto",
          stability: "96%",
          rating: "Excellent",
        },
        {
          date: "Aug 19, 2025",
          temperature: "24.9°C",
          minTemp: "24.3°C",
          maxTemp: "25.4°C",
          heaterStatus: "Auto",
          stability: "94%",
          rating: "Good",
        },
      ],
    },
    "uv-performance": {
      title: "UV Sterilizer Performance Report",
      period: "Last 7 Days",
      summary: {
        totalRuntime: "29.3 hours",
        avgEffectiveness: "94.7%",
        energyUsed: "73.2 kWh",
        cycles: "28 cycles",
        waterClarity: "2.1 NTU",
        waterLevel: "87%",
      },
      details: [
        {
          day: "Monday",
          runtime: "4.2h",
          effectiveness: "95%",
          energy: "10.5 kWh",
          cycles: 4,
          clarity: "2.0 NTU",
          level: "89%",
        },
        {
          day: "Tuesday",
          runtime: "3.8h",
          effectiveness: "94%",
          energy: "9.5 kWh",
          cycles: 4,
          clarity: "2.3 NTU",
          level: "86%",
        },
        {
          day: "Wednesday",
          runtime: "4.5h",
          effectiveness: "96%",
          energy: "11.2 kWh",
          cycles: 5,
          clarity: "2.5 NTU",
          level: "88%",
        },
        {
          day: "Thursday",
          runtime: "4.0h",
          effectiveness: "93%",
          energy: "10.0 kWh",
          cycles: 4,
          clarity: "1.8 NTU",
          level: "85%",
        },
        {
          day: "Friday",
          runtime: "4.3h",
          effectiveness: "95%",
          energy: "10.7 kWh",
          cycles: 4,
          clarity: "2.2 NTU",
          level: "87%",
        },
        {
          day: "Saturday",
          runtime: "3.9h",
          effectiveness: "94%",
          energy: "9.7 kWh",
          cycles: 3,
          clarity: "2.1 NTU",
          level: "90%",
        },
        {
          day: "Sunday",
          runtime: "4.1h",
          effectiveness: "95%",
          energy: "10.2 kWh",
          cycles: 4,
          clarity: "2.4 NTU",
          level: "88%",
        },
      ],
    },

    "system-maintenance": {
      title: "System Maintenance Report",
      period: "Last 90 Days",
      summary: {
        totalChecks: "12 checks",
        uptime: "99.8%",
        filterLife: "78%",
        nextMaintenance: "22 days",
        waterClarity: "2.1 NTU",
        tankCapacity: "87%",
      },
      details: [
        {
          date: "Aug 20, 2025",
          type: "Scheduled Check",
          component: "UV Lamp",
          status: "Completed",
          waterLevel: "88%",
          turbidity: "2.0 NTU",
          notes: "Optimal performance",
        },
        {
          date: "Aug 15, 2025",
          type: "Filter Inspection",
          component: "Main Filter",
          status: "Completed",
          waterLevel: "86%",
          turbidity: "2.3 NTU",
          notes: "78% life remaining",
        },
        {
          date: "Aug 10, 2025",
          type: "Sensor Calibration",
          component: "pH Sensor",
          status: "Completed",
          waterLevel: "89%",
          turbidity: "1.9 NTU",
          notes: "Recalibrated successfully",
        },
        {
          date: "Aug 05, 2025",
          type: "System Update",
          component: "Control Software",
          status: "Completed",
          waterLevel: "87%",
          turbidity: "2.1 NTU",
          notes: "Updated to v2.1.3",
        },
        {
          date: "Jul 30, 2025",
          type: "Deep Clean",
          component: "Water Tank",
          status: "Completed",
          waterLevel: "85%",
          turbidity: "1.8 NTU",
          notes: "Full system sanitization",
        },
      ],
    },
    "uv-light-status": {
      title: "UV Light Status Report",
      period: "Last 90 Days",
      summary: {
        lampLifeRemaining: "78%",
        totalOperatingHours: "2,340 hours",
        uvIntensity: "95.2%",
        replacementDue: "22 days",
        sterilizationRate: "99.4%",
        lampStatus: "Operational",
      },
      details: [
        {
          date: "Aug 20, 2025",
          lampStatus: "Operational",
          uvIntensity: "96.2%",
          operatingHours: "8.5 hours",
          sterilizationRate: "99.6%",
          lampTemperature: "42°C",
          notes: "Optimal performance",
        },
        {
          date: "Aug 15, 2025",
          lampStatus: "Operational",
          uvIntensity: "95.8%",
          operatingHours: "7.2 hours",
          sterilizationRate: "99.3%",
          lampTemperature: "41°C",
          notes: "Normal operation",
        },
        {
          date: "Aug 10, 2025",
          lampStatus: "Maintenance",
          uvIntensity: "94.1%",
          operatingHours: "0 hours",
          sterilizationRate: "0%",
          lampTemperature: "24°C",
          notes: "Lamp cleaning performed",
        },
        {
          date: "Aug 05, 2025",
          lampStatus: "Operational",
          uvIntensity: "95.5%",
          operatingHours: "9.1 hours",
          sterilizationRate: "99.4%",
          lampTemperature: "43°C",
          notes: "High efficiency mode",
        },
        {
          date: "Jul 30, 2025",
          lampStatus: "Operational",
          uvIntensity: "93.7%",
          operatingHours: "6.8 hours",
          sterilizationRate: "99.1%",
          lampTemperature: "40°C",
          notes: "Intensity slightly decreased",
        },
        {
          date: "Jul 25, 2025",
          lampStatus: "Operational",
          uvIntensity: "96.0%",
          operatingHours: "8.3 hours",
          sterilizationRate: "99.5%",
          lampTemperature: "42°C",
          notes: "Excellent performance",
        },
        {
          date: "Jul 20, 2025",
          lampStatus: "Scheduled Off",
          uvIntensity: "0%",
          operatingHours: "0 hours",
          sterilizationRate: "0%",
          lampTemperature: "24°C",
          notes: "Scheduled maintenance window",
        },
      ],
    },
  };

  const currentReport = reportData[selectedReport];

  // Get report icon based on type
  const getReportIcon = (reportType: string) => {
    switch (reportType) {
      case "water-temperature":
        return "🌡️";
      case "water-level":
        return "📊";
      case "ph-monitor":
        return "⚗️";
      case "uv-performance":
        return "☀️";
      case "system-maintenance":
        return "🔧";
      case "uv-light-status":
        return "💡";
      default:
        return "📊";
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
      return new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Manila",
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(date);
    };

    const formatPhilippineDate = (date: Date) => {
      return new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Manila",
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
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
    const printWindow = window.open("", "_blank");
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
            .status-excellent { color: #059669; font-weight: 600; }
            .status-refilled { color: #0ea5e9; font-weight: 600; }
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
            💧 AquaLuminus System Report • Generated on ${new Date().toLocaleDateString(
              "en-US",
              {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              }
            )}
          </div>
          
          <div class="header">
            <div class="aqua-logo">
              <div style="font-size: 48px;">${getReportIcon(
                selectedReport
              )}</div>
              <div>
                <h1>${currentReport.title}</h1>
                <div class="subtitle">AquaLuminus Water Treatment System</div>
              </div>
            </div>
            <p class="period"><strong>Report Period:</strong> ${
              currentReport.period
            }</p>
          </div>
          
          <div class="summary">
            ${Object.entries(currentReport.summary)
              .map(
                ([key, value]) => `
              <div class="summary-card">
                <h3>${value}</h3>
                <p>${key
                  .replace(/([A-Z])/g, " $1")
                  .replace(/^./, (str) => str.toUpperCase())}</p>
              </div>
            `
              )
              .join("")}
          </div>
          
          <div class="details">
            <h2>${getReportIcon(selectedReport)} Detailed Analysis</h2>
            <table>
              <thead>
                <tr>
                  ${Object.keys(currentReport.details[0])
                    .map(
                      (key) => `
                    <th>${key
                      .replace(/([A-Z])/g, " $1")
                      .replace(/^./, (str) => str.toUpperCase())}</th>
                  `
                    )
                    .join("")}
                </tr>
              </thead>
              <tbody>
                ${currentReport.details
                  .map(
                    (row) => `
                  <tr>
                    ${Object.values(row)
                      .map((value) => {
                        let cellClass = "";
                        const valueStr = String(value).toLowerCase();
                        if (valueStr.includes("optimal"))
                          cellClass = "status-optimal";
                        else if (
                          valueStr.includes("good") ||
                          valueStr.includes("normal")
                        )
                          cellClass = "status-good";
                        else if (valueStr.includes("completed"))
                          cellClass = "status-completed";
                        else if (valueStr.includes("excellent"))
                          cellClass = "status-excellent";
                        else if (valueStr.includes("refilled"))
                          cellClass = "status-refilled";
                        return `<td class="${cellClass}">${value}</td>`;
                      })
                      .join("")}
                  </tr>
                `
                  )
                  .join("")}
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
      alert("Unable to open print window. Please check your browser settings.");
    }
  };

  // Card component matching dashboard style
  const Card = ({
    children,
    className = "",
    hover = true,
  }: {
    children: React.ReactNode;
    className?: string;
    hover?: boolean;
  }) => (
    <div
      className={`
      bg-gradient-to-br from-slate-800 to-slate-700 
      border border-slate-600 rounded-2xl p-6 backdrop-blur-sm
      shadow-xl
   
      ${className}
    `}
    >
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
              <p className="text-sm text-slate-400">
                System Performance & Analytics Dashboard
              </p>
            </div>
          </div>

          {/* Header Stats - Updated to include Water Clarity and Level */}
          <div className="hidden lg:flex gap-8">
            <div className="text-center">
              <div className="text-xl font-bold text-cyan-400">99.8%</div>
              <div className="text-xs text-slate-400 uppercase tracking-wide">
                Uptime
              </div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-cyan-400">2.1 NTU</div>
              <div className="text-xs text-slate-400 uppercase tracking-wide">
                Water Clarity
              </div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-cyan-400">87%</div>
              <div className="text-xs text-slate-400 uppercase tracking-wide">
                Water Level
              </div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-cyan-400">4.2h</div>
              <div className="text-xs text-slate-400 uppercase tracking-wide">
                UV Runtime
              </div>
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
              <div className="font-semibold">{getDisplayName()}</div>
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
                isActiveNavItem("/dashboard")
                  ? "bg-blue-400/10 border border-blue-400/30 text-blue-400 hover:bg-blue-400/20"
                  : "text-slate-300 hover:bg-slate-700/50 hover:text-white"
              }`}
            >
              <span>🏠</span>
              <span className="text-sm font-medium">Dashboard</span>
            </Link>
            <Link
              to="/alerts"
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                isActiveNavItem("/alerts")
                  ? "bg-orange-400/10 border border-orange-400/30 text-orange-400 hover:bg-orange-400/20"
                  : "text-slate-300 hover:bg-slate-700/50 hover:text-white"
              }`}
            >
              <span>🚨</span>
              <span className="text-sm font-medium">Alerts</span>
            </Link>
            <Link
              to="/report"
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                isActiveNavItem("/report")
                  ? "bg-blue-400/10 border border-blue-400/30 text-blue-400 hover:bg-blue-400/20"
                  : "text-slate-300 hover:bg-slate-700/50 hover:text-white"
              }`}
            >
              <span>📊</span>
              <span className="text-sm font-medium">Reports</span>
            </Link>
            <Link
              to="/users"
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                isActiveNavItem("/users")
                  ? "bg-blue-400/10 border border-blue-400/30 text-blue-400 hover:bg-blue-400/20"
                  : "text-slate-300 hover:bg-slate-700/50 hover:text-white"
              }`}
            >
              <span>👥</span>
              <span className="text-sm font-medium">Users</span>
            </Link>
            <Link
              to="/activity-logs"
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                isActiveNavItem("/activity-logs")
                  ? "bg-blue-400/10 border border-blue-400/30 text-blue-400 hover:bg-blue-400/20"
                  : "text-slate-300 hover:bg-slate-700/50 hover:text-white"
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
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          <span className="text-slate-400 group-hover:text-white transition-colors text-sm">
            Back
          </span>
        </button>
      </div>

      <div className="w-full max-w-[1800px] mx-auto p-8">
        {/* Report Type Selection - Updated with new report types */}
        <Card className="mb-8">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-white mb-1 flex items-center gap-3">
              <span className="text-2xl">📊</span>
              Select Report Type
            </h2>
            <p className="text-sm text-slate-400">
              Choose from available system reports
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {Object.entries(reportData).map(([key, report]) => (
              <button
                key={key}
                onClick={() => setSelectedReport(key)}
                className={`p-4 rounded-xl transition-all duration-300 flex flex-col items-center gap-3 ${
                  selectedReport === key
                    ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/25"
                    : "bg-slate-700 text-slate-300 hover:bg-slate-600 border border-slate-600 hover:border-cyan-400/50"
                }`}
              >
                <span className="text-3xl">{getReportIcon(key)}</span>
                <div className="text-center">
                  <div className="font-medium text-xs leading-tight">
                    {report.title.split(" ")[0]} {report.title.split(" ")[1]}
                  </div>
                  <div className="text-xs opacity-75 mt-1">{report.period}</div>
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
                  <span className="text-3xl">
                    {getReportIcon(selectedReport)}
                  </span>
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

          {/* Summary Cards - Dynamic grid based on number of summary items */}
          <div
            className={`grid gap-6 mb-8 ${
              Object.keys(currentReport.summary).length <= 4
                ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
                : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6"
            }`}
          >
            {Object.entries(currentReport.summary).map(([key, value]) => (
              <div
                key={key}
                className="bg-gradient-to-br from-slate-700 to-slate-600 p-6 rounded-xl border border-slate-500 hover:border-cyan-400/50 transition-colors duration-200"
              >
                <div className="text-center">
                  <div className="text-2xl font-bold text-cyan-400 mb-2">
                    {value}
                  </div>
                  <div className="text-xs text-slate-400 uppercase tracking-wide">
                    {key
                      .replace(/([A-Z])/g, " $1")
                      .replace(/^./, (str) => str.toUpperCase())}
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
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-600">
                    <tr>
                      {Object.keys(currentReport.details[0]).map((key) => (
                        <th
                          key={key}
                          className="px-6 py-4 text-left text-xs font-medium text-slate-300 uppercase tracking-wider whitespace-nowrap"
                        >
                          {key
                            .replace(/([A-Z])/g, " $1")
                            .replace(/^./, (str) => str.toUpperCase())}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {currentReport.details.map((row, index) => (
                      <tr
                        key={index}
                        className={`${
                          index % 2 === 0 ? "bg-slate-700" : "bg-slate-600/50"
                        } hover:bg-slate-600/70 transition-colors duration-200`}
                      >
                        {Object.values(row).map((value, cellIndex) => (
                          <td
                            key={cellIndex}
                            className="px-6 py-4 whitespace-nowrap text-sm text-slate-200"
                          >
                            {typeof value === "string" &&
                            (value.includes("Optimal") ||
                              value.includes("Completed") ||
                              value.includes("Excellent")) ? (
                              <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-400/10 border border-green-400/30 text-green-400 rounded-full text-xs">
                                ✅ {value}
                              </span>
                            ) : typeof value === "string" &&
                              (value.includes("Good") ||
                                value.includes("Normal") ||
                                value.includes("Refilled")) ? (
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
          </div>
        </Card>

        {/* Additional Information Cards for Water Clarity and Water Level */}
        {(selectedReport === "water-clarity" ||
          selectedReport === "water-level") && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {selectedReport === "water-clarity" && (
              <Card>
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <span>🔍</span>
                  Turbidity Standards
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-green-400/10 border border-green-400/30 rounded-lg">
                    <span className="text-sm text-slate-300">
                      Excellent (0-2 NTU)
                    </span>
                    <span className="text-green-400 font-bold">✅ Current</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-slate-600 rounded-lg">
                    <span className="text-sm text-slate-300">
                      Good (2-4 NTU)
                    </span>
                    <span className="text-slate-400">Acceptable</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-slate-600 rounded-lg">
                    <span className="text-sm text-slate-300">
                      Fair (4-10 NTU)
                    </span>
                    <span className="text-orange-400">Monitor</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-slate-600 rounded-lg">
                    <span className="text-sm text-slate-300">
                      Poor (&gt;10 NTU)
                    </span>

                    <span className="text-red-400">Action Required</span>
                  </div>
                </div>
              </Card>
            )}

            {selectedReport === "water-level" && (
              <Card>
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <span>📊</span>
                  Tank Status Indicators
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-green-400/10 border border-green-400/30 rounded-lg">
                    <span className="text-sm text-slate-300">
                      Full (90-100%)
                    </span>
                    <span className="text-green-400 font-bold">Optimal</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-cyan-400/10 border border-cyan-400/30 rounded-lg">
                    <span className="text-sm text-slate-300">
                      Normal (70-90%)
                    </span>
                    <span className="text-cyan-400 font-bold">✅ Current</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-slate-600 rounded-lg">
                    <span className="text-sm text-slate-300">Low (30-70%)</span>
                    <span className="text-orange-400">Monitor</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-slate-600 rounded-lg">
                    <span className="text-sm text-slate-300">
                      Critical (&gt;30%)
                    </span>
                    <span className="text-red-400">Refill Required</span>
                  </div>
                </div>
              </Card>
            )}

            {(selectedReport === "water-clarity" ||
              selectedReport === "water-level") && (
              <Card>
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <span>📈</span>
                  Performance Trends
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-400">
                      Weekly Average
                    </span>
                    <span className="text-cyan-400 font-bold">
                      {selectedReport === "water-clarity" ? "2.1 NTU" : "87.2%"}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-400">
                      Monthly Trend
                    </span>
                    <span className="text-green-400 font-bold">
                      {selectedReport === "water-clarity" ? "↓ 8.2%" : "↑ 3.1%"}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-400">
                      System Efficiency
                    </span>
                    <span className="text-green-400 font-bold">
                      {selectedReport === "water-clarity" ? "96.8%" : "94.5%"}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-400">Alert Status</span>
                    <span className="text-green-400 font-bold">All Clear</span>
                  </div>
                </div>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Reports;
