import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface ActivityLog {
  id: string;
  timestamp: Date;
  type: 'system' | 'user' | 'sensor' | 'maintenance' | 'alert';
  category: string;
  message: string;
  severity: 'info' | 'warning' | 'error' | 'success';
  user?: string;
  component?: string;
  value?: string;
}

const ActivityLogs = () => {
  const location = useLocation();

  // Function to check active nav item
  const isActiveNavItem = (path: string) => location.pathname === path;

  // Sample static activity logs data
  const [activityLogs] = useState<ActivityLog[]>([
    {
      id: '1',
      timestamp: new Date('2025-08-25T13:27:15Z'),
      type: 'system',
      category: 'UV Sterilizer',
      message: 'UV lamp cycle completed successfully',
      severity: 'success',
      component: 'UV-001',
      value: '4.2h runtime'
    },
    {
      id: '2',
      timestamp: new Date('2025-08-25T13:25:30Z'),
      type: 'sensor',
      category: 'Water Quality',
      message: 'Water temperature reading updated',
      severity: 'info',
      component: 'TEMP-001',
      value: '24.5°C'
    },
    {
      id: '3',
      timestamp: new Date('2025-08-25T13:20:45Z'),
      type: 'user',
      category: 'System Access',
      message: 'User logged into dashboard',
      severity: 'info',
      user: 'Administrator',
      component: 'AUTH-SYS'
    },
    {
      id: '4',
      timestamp: new Date('2025-08-25T13:15:22Z'),
      type: 'alert',
      category: 'Maintenance',
      message: 'Filter replacement reminder triggered',
      severity: 'warning',
      component: 'FILTER-001',
      value: '22 days remaining'
    },
    {
      id: '5',
      timestamp: new Date('2025-08-25T13:10:18Z'),
      type: 'system',
      category: 'Water Level',
      message: 'Water level monitoring update',
      severity: 'info',
      component: 'LEVEL-001',
      value: '85.2%'
    },
    {
      id: '6',
      timestamp: new Date('2025-08-25T13:05:33Z'),
      type: 'sensor',
      category: 'Dissolved Oxygen',
      message: 'Oxygen level measurement recorded',
      severity: 'success',
      component: 'DO-001',
      value: '7.2 mg/L'
    },
    {
      id: '7',
      timestamp: new Date('2025-08-25T12:58:14Z'),
      type: 'system',
      category: 'Power Management',
      message: 'Electrical consumption optimized',
      severity: 'success',
      component: 'PWR-001',
      value: '2.4 kW'
    },
    {
      id: '8',
      timestamp: new Date('2025-08-25T12:45:07Z'),
      type: 'maintenance',
      category: 'System Check',
      message: 'Automated system health check completed',
      severity: 'success',
      component: 'SYS-HEALTH'
    },
    {
      id: '9',
      timestamp: new Date('2025-08-25T12:30:55Z'),
      type: 'sensor',
      category: 'Water Clarity',
      message: 'Turbidity sensor calibration completed',
      severity: 'info',
      component: 'TURB-001',
      value: '92% clarity'
    },
    {
      id: '10',
      timestamp: new Date('2025-08-25T12:15:41Z'),
      type: 'alert',
      category: 'System Performance',
      message: 'Water clarity improved after UV cycle',
      severity: 'success',
      component: 'UV-001',
      value: '+5% improvement'
    },
    {
      id: '11',
      timestamp: new Date('2025-08-25T12:00:28Z'),
      type: 'system',
      category: 'Data Backup',
      message: 'Automated data backup completed successfully',
      severity: 'success',
      component: 'BACKUP-SYS'
    },
    {
      id: '12',
      timestamp: new Date('2025-08-25T11:45:16Z'),
      type: 'user',
      category: 'Configuration',
      message: 'System settings updated by administrator',
      severity: 'info',
      user: 'Administrator',
      component: 'CONFIG-SYS'
    },
    {
      id: '13',
      timestamp: new Date('2025-08-25T11:30:03Z'),
      type: 'sensor',
      category: 'pH Monitor',
      message: 'pH level reading within optimal range',
      severity: 'success',
      component: 'PH-001',
      value: '7.4 pH'
    },
    {
      id: '14',
      timestamp: new Date('2025-08-25T11:15:50Z'),
      type: 'system',
      category: 'Network',
      message: 'Connection to monitoring server established',
      severity: 'success',
      component: 'NET-001'
    },
    {
      id: '15',
      timestamp: new Date('2025-08-25T11:00:37Z'),
      type: 'maintenance',
      category: 'Preventive',
      message: 'Scheduled maintenance check initiated',
      severity: 'info',
      component: 'MAINT-SYS'
    }
  ]);

  const [filterType, setFilterType] = useState<string>('all');
  const [filterSeverity, setFilterSeverity] = useState<string>('all');

  // Filter logs based on selected filters
  const filteredLogs = activityLogs.filter(log => {
    const typeMatch = filterType === 'all' || log.type === filterType;
    const severityMatch = filterSeverity === 'all' || log.severity === filterSeverity;
    return typeMatch && severityMatch;
  });

  // Get icon based on log type
  const getLogIcon = (type: string) => {
    switch (type) {
      case 'system': return '⚙️';
      case 'user': return '👤';
      case 'sensor': return '📊';
      case 'maintenance': return '🔧';
      case 'alert': return '🚨';
      default: return '📝';
    }
  };

  // Get severity styling
  const getSeverityStyle = (severity: string) => {
    switch (severity) {
      case 'success':
        return 'bg-green-400/10 border-green-400/30 text-green-400';
      case 'warning':
        return 'bg-orange-400/10 border-orange-400/30 text-orange-400';
      case 'error':
        return 'bg-red-400/10 border-red-400/30 text-red-400';
      default:
        return 'bg-cyan-400/10 border-cyan-400/30 text-cyan-400';
    }
  };

  // Format timestamp
  const formatTimestamp = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Manila',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    }).format(date);
  };

  // Get time ago
  const getTimeAgo = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d ago`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 via-blue-600 to-blue-400 text-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-slate-800 to-slate-700 border-b border-slate-700 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent mb-2">
              Activity Logs
            </h1>
            <p className="text-slate-400">System activities and monitoring events</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-green-400/10 border border-green-400/30 rounded-full">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-green-400">Live Monitoring</span>
            </div>
            <div className="text-right">
              <div className="text-lg font-semibold text-white">{filteredLogs.length}</div>
              <div className="text-xs text-slate-400">Total Entries</div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Bar */}
      <nav className="bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-600 px-8 py-4">
        <div className="flex items-center justify-center">
          <div className="flex items-center space-x-6">
            <Link to="/dashboard" className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
              isActiveNavItem('/dashboard') 
                ? 'bg-blue-400/10 border border-blue-400/30 text-blue-400' 
                : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
            }`}>
              <span>🏠</span>
              <span className="text-sm font-medium">Dashboard</span>
            </Link>
            <Link to="/alerts" className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
              isActiveNavItem('/alerts') 
                ? 'bg-blue-400/10 border border-blue-400/30 text-blue-400' 
                : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
            }`}>
              <span>🚨</span>
              <span className="text-sm font-medium">Alerts</span>
            </Link>
            <Link to="/reports" className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
              isActiveNavItem('/reports') 
                ? 'bg-blue-400/10 border border-blue-400/30 text-blue-400' 
                : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
            }`}>
              <span>📊</span>
              <span className="text-sm font-medium">Reports</span>
            </Link>
            <Link to="/users" className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
              isActiveNavItem('/users') 
                ? 'bg-blue-400/10 border border-blue-400/30 text-blue-400' 
                : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
            }`}>
              <span>👥</span>
              <span className="text-sm font-medium">Users</span>
            </Link>
            <Link to="/activity-logs" className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
              isActiveNavItem('/activity-logs') 
                ? 'bg-blue-400/10 border border-blue-400/30 text-blue-400' 
                : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
            }`}>
              <span>📋</span>
              <span className="text-sm font-medium">Activity Logs</span>
            </Link>
            <Link to="/settings" className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
              isActiveNavItem('/settings') 
                ? 'bg-blue-400/10 border border-blue-400/30 text-blue-400' 
                : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
            }`}>
              <span>⚙️</span>
              <span className="text-sm font-medium">Settings</span>
            </Link>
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

      <div className="max-w-7xl mx-auto px-8 pb-8">
        {/* Filters */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-700 border border-slate-600 rounded-2xl p-6 mb-8">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2">
              <label className="text-sm text-slate-400">Filter by Type:</label>
              <select 
                value={filterType} 
                onChange={(e) => setFilterType(e.target.value)}
                className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-cyan-400"
              >
                <option value="all">All Types</option>
                <option value="system">System</option>
                <option value="user">User</option>
                <option value="sensor">Sensor</option>
                <option value="maintenance">Maintenance</option>
                <option value="alert">Alert</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-sm text-slate-400">Filter by Severity:</label>
              <select 
                value={filterSeverity} 
                onChange={(e) => setFilterSeverity(e.target.value)}
                className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-cyan-400"
              >
                <option value="all">All Severities</option>
                <option value="info">Info</option>
                <option value="success">Success</option>
                <option value="warning">Warning</option>
                <option value="error">Error</option>
              </select>
            </div>

            <div className="ml-auto flex items-center gap-2">
              <span className="text-sm text-slate-400">Showing:</span>
              <span className="text-sm font-semibold text-cyan-400">{filteredLogs.length} entries</span>
            </div>
          </div>
        </div>

        {/* Activity Logs */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-700 border border-slate-600 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-slate-600">
            <h2 className="text-xl font-semibold text-white mb-1">Recent Activity</h2>
            <p className="text-sm text-slate-400">Real-time system events and user actions</p>
          </div>

          <div className="max-h-[600px] overflow-y-auto">
            {filteredLogs.map((log) => (
              <div 
                key={log.id} 
                className="flex items-start gap-4 p-6 border-b border-slate-600/50 hover:bg-slate-600/20 transition-colors duration-200"
              >
                {/* Icon & Type */}
                <div className="flex-shrink-0">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getSeverityStyle(log.severity)}`}>
                    <span className="text-lg">{getLogIcon(log.type)}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-white">{log.category}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityStyle(log.severity)}`}>
                          {log.severity.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-slate-300 text-sm leading-relaxed">{log.message}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-xs text-slate-400">{getTimeAgo(log.timestamp)}</div>
                      <div className="text-xs text-slate-500 mt-1">{formatTimestamp(log.timestamp)}</div>
                    </div>
                  </div>

                  {/* Additional Details */}
                  <div className="flex items-center gap-4 text-xs text-slate-400">
                    {log.component && (
                      <div className="flex items-center gap-1">
                        <span className="text-slate-500">Component:</span>
                        <span className="bg-slate-700 px-2 py-1 rounded">{log.component}</span>
                      </div>
                    )}
                    {log.user && (
                      <div className="flex items-center gap-1">
                        <span className="text-slate-500">User:</span>
                        <span className="bg-slate-700 px-2 py-1 rounded">{log.user}</span>
                      </div>
                    )}
                    {log.value && (
                      <div className="flex items-center gap-1">
                        <span className="text-slate-500">Value:</span>
                        <span className="bg-slate-700 px-2 py-1 rounded font-mono">{log.value}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          <div className="bg-gradient-to-r from-slate-800 to-slate-700 border border-slate-600 rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">
              {activityLogs.filter(log => log.severity === 'success').length}
            </div>
            <div className="text-sm text-slate-400">Success Events</div>
          </div>

          <div className="bg-gradient-to-r from-slate-800 to-slate-700 border border-slate-600 rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-cyan-400 mb-2">
              {activityLogs.filter(log => log.severity === 'info').length}
            </div>
            <div className="text-sm text-slate-400">Info Events</div>
          </div>

          <div className="bg-gradient-to-r from-slate-800 to-slate-700 border border-slate-600 rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-orange-400 mb-2">
              {activityLogs.filter(log => log.severity === 'warning').length}
            </div>
            <div className="text-sm text-slate-400">Warnings</div>
          </div>

          <div className="bg-gradient-to-r from-slate-800 to-slate-700 border border-slate-600 rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-red-400 mb-2">
              {activityLogs.filter(log => log.severity === 'error').length}
            </div>
            <div className="text-sm text-slate-400">Errors</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityLogs;