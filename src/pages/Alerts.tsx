import React, { useState } from 'react';
import { Link } from 'react-router-dom';

interface AlertItem {
  id: string;
  timestamp: Date;
  type: 'system' | 'sensor' | 'maintenance' | 'water_quality' | 'equipment';
  severity: 'info' | 'warning' | 'error' | 'critical';
  title: string;
  message: string;
  component?: string;
  value?: string;
  isRead: boolean;
  priority: 'low' | 'medium' | 'high' | 'critical';
}

const Alerts = () => {
  // Sample static alerts data
  const [alerts, setAlerts] = useState<AlertItem[]>([
    {
      id: '1',
      timestamp: new Date('2025-08-25T13:30:15Z'),
      type: 'water_quality',
      severity: 'critical',
      title: 'Critical pH Level Alert',
      message: 'pH level has dropped below safe threshold. Immediate action required.',
      component: 'PH-001',
      value: '6.2 pH',
      isRead: false,
      priority: 'critical'
    },
    {
      id: '2',
      timestamp: new Date('2025-08-25T13:25:30Z'),
      type: 'equipment',
      severity: 'warning',
      title: 'UV Sterilizer Maintenance Due',
      message: 'UV lamp efficiency has decreased. Replacement recommended within 7 days.',
      component: 'UV-001',
      value: '72% efficiency',
      isRead: false,
      priority: 'high'
    },
    {
      id: '3',
      timestamp: new Date('2025-08-25T13:20:45Z'),
      type: 'sensor',
      severity: 'error',
      title: 'Temperature Sensor Malfunction',
      message: 'Temperature sensor is not responding. Check connection and power supply.',
      component: 'TEMP-001',
      isRead: true,
      priority: 'high'
    },
    {
      id: '4',
      timestamp: new Date('2025-08-25T13:15:22Z'),
      type: 'maintenance',
      severity: 'warning',
      title: 'Filter Replacement Required',
      message: 'Primary filter capacity at 85%. Schedule replacement soon.',
      component: 'FILTER-001',
      value: '15% remaining',
      isRead: false,
      priority: 'medium'
    },
    {
      id: '5',
      timestamp: new Date('2025-08-25T13:10:18Z'),
      type: 'system',
      severity: 'info',
      title: 'System Backup Completed',
      message: 'Daily system backup has been completed successfully.',
      component: 'BACKUP-SYS',
      isRead: true,
      priority: 'low'
    },
    {
      id: '6',
      timestamp: new Date('2025-08-25T13:05:33Z'),
      type: 'water_quality',
      severity: 'warning',
      title: 'Dissolved Oxygen Low',
      message: 'Dissolved oxygen levels are below optimal range for fish health.',
      component: 'DO-001',
      value: '5.8 mg/L',
      isRead: false,
      priority: 'high'
    },
    {
      id: '7',
      timestamp: new Date('2025-08-25T12:58:14Z'),
      type: 'equipment',
      severity: 'info',
      title: 'Power Consumption Optimized',
      message: 'Energy usage has been automatically optimized for current conditions.',
      component: 'PWR-001',
      value: '2.1 kW',
      isRead: true,
      priority: 'low'
    },
    {
      id: '8',
      timestamp: new Date('2025-08-25T12:45:07Z'),
      type: 'system',
      severity: 'warning',
      title: 'Network Connection Unstable',
      message: 'Intermittent connectivity issues detected. Monitoring connection quality.',
      component: 'NET-001',
      isRead: false,
      priority: 'medium'
    }
  ]);

  const [filterSeverity, setFilterSeverity] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');
  const [showUnreadOnly, setShowUnreadOnly] = useState<boolean>(false);

  // Filter alerts based on selected filters
  const filteredAlerts = alerts.filter(alert => {
    const severityMatch = filterSeverity === 'all' || alert.severity === filterSeverity;
    const typeMatch = filterType === 'all' || alert.type === filterType;
    const readMatch = !showUnreadOnly || !alert.isRead;
    return severityMatch && typeMatch && readMatch;
  });

  // Get icon based on alert type
  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'system': return '⚙️';
      case 'sensor': return '📊';
      case 'maintenance': return '🔧';
      case 'water_quality': return '💧';
      case 'equipment': return '🔌';
      default: return '🚨';
    }
  };

  // Get severity styling
  const getSeverityStyle = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-500/10 border-red-500/30 text-red-400';
      case 'error':
        return 'bg-red-400/10 border-red-400/30 text-red-400';
      case 'warning':
        return 'bg-orange-400/10 border-orange-400/30 text-orange-400';
      default:
        return 'bg-cyan-400/10 border-cyan-400/30 text-cyan-400';
    }
  };

  // Get priority badge styling
  const getPriorityStyle = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'bg-red-500 text-white animate-pulse';
      case 'high':
        return 'bg-orange-500 text-white';
      case 'medium':
        return 'bg-yellow-500 text-black';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  // Mark alert as read/unread
  const toggleAlertRead = (alertId: string) => {
    setAlerts(prevAlerts =>
      prevAlerts.map(alert =>
        alert.id === alertId ? { ...alert, isRead: !alert.isRead } : alert
      )
    );
  };

  // Dismiss alert
  const dismissAlert = (alertId: string) => {
    setAlerts(prevAlerts => prevAlerts.filter(alert => alert.id !== alertId));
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

  const unreadCount = alerts.filter(alert => !alert.isRead).length;
  const criticalCount = alerts.filter(alert => alert.severity === 'critical').length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 via-blue-600 to-blue-400 text-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-slate-800 to-slate-700 border-b border-slate-700 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent mb-2">
              System Alerts
            </h1>
            <p className="text-slate-400">Monitor system notifications and warnings</p>
          </div>
          <div className="flex items-center gap-4">
            {criticalCount > 0 && (
              <div className="flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/30 rounded-full">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-red-400">{criticalCount} Critical</span>
              </div>
            )}
            <div className="flex items-center gap-2 px-4 py-2 bg-orange-400/10 border border-orange-400/30 rounded-full">
              <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
              <span className="text-sm text-orange-400">{unreadCount} Unread</span>
            </div>
            <div className="text-right">
              <div className="text-lg font-semibold text-white">{filteredAlerts.length}</div>
              <div className="text-xs text-slate-400">Total Alerts</div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Bar */}
      <nav className="bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-600 px-8 py-4">
        <div className="flex items-center justify-center">
          <div className="flex items-center space-x-6">
            <Link to="/dashboard" className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-700/50 hover:text-white transition-all duration-300">
              <span>🏠</span>
              <span className="text-sm font-medium">Dashboard</span>
            </Link>
            <Link to="/alerts" className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-orange-400/10 border border-orange-400/30 text-orange-400 hover:bg-orange-400/20 transition-all duration-300">
              <span>🚨</span>
              <span className="text-sm font-medium">Alerts</span>
            </Link>
            <Link to="/report" className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-700/50 hover:text-white transition-all duration-300">
              <span>📊</span>
              <span className="text-sm font-medium">Reports</span>
            </Link>
            <a href="#users" className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-700/50 hover:text-white transition-all duration-300">
              <span>👥</span>
              <span className="text-sm font-medium">Users</span>
            </a>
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
                <option value="sensor">Sensor</option>
                <option value="maintenance">Maintenance</option>
                <option value="water_quality">Water Quality</option>
                <option value="equipment">Equipment</option>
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
                <option value="warning">Warning</option>
                <option value="error">Error</option>
                <option value="critical">Critical</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="unread-only"
                checked={showUnreadOnly}
                onChange={(e) => setShowUnreadOnly(e.target.checked)}
                className="w-4 h-4 text-cyan-400 bg-slate-700 border-slate-600 rounded focus:ring-cyan-400"
              />
              <label htmlFor="unread-only" className="text-sm text-slate-400">Unread only</label>
            </div>

            <div className="ml-auto flex items-center gap-2">
              <span className="text-sm text-slate-400">Showing:</span>
              <span className="text-sm font-semibold text-cyan-400">{filteredAlerts.length} alerts</span>
            </div>
          </div>
        </div>

        {/* Alerts List */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-700 border border-slate-600 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-slate-600">
            <h2 className="text-xl font-semibold text-white mb-1">Active Alerts</h2>
            <p className="text-sm text-slate-400">System notifications and warnings requiring attention</p>
          </div>

          <div className="max-h-[600px] overflow-y-auto">
            {filteredAlerts.length === 0 ? (
              <div className="p-8 text-center">
                <div className="text-4xl mb-4">🎉</div>
                <h3 className="text-lg font-semibold text-white mb-2">No alerts found</h3>
                <p className="text-slate-400">All systems are running smoothly!</p>
              </div>
            ) : (
              filteredAlerts.map((alert) => (
                <div 
                  key={alert.id} 
                  className={`flex items-start gap-4 p-6 border-b border-slate-600/50 hover:bg-slate-600/20 transition-colors duration-200 ${!alert.isRead ? 'bg-slate-600/10' : ''}`}
                >
                  {/* Icon & Severity */}
                  <div className="flex-shrink-0">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getSeverityStyle(alert.severity)}`}>
                      <span className="text-xl">{getAlertIcon(alert.type)}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className={`font-semibold ${!alert.isRead ? 'text-white' : 'text-slate-300'}`}>
                            {alert.title}
                          </h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityStyle(alert.priority)}`}>
                            {alert.priority.toUpperCase()}
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityStyle(alert.severity)}`}>
                            {alert.severity.toUpperCase()}
                          </span>
                          {!alert.isRead && (
                            <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                          )}
                        </div>
                        <p className={`text-sm leading-relaxed ${!alert.isRead ? 'text-slate-200' : 'text-slate-400'}`}>
                          {alert.message}
                        </p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="text-xs text-slate-400">{getTimeAgo(alert.timestamp)}</div>
                        <div className="text-xs text-slate-500 mt-1">{formatTimestamp(alert.timestamp)}</div>
                      </div>
                    </div>

                    {/* Additional Details & Actions */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-xs text-slate-400">
                        {alert.component && (
                          <div className="flex items-center gap-1">
                            <span className="text-slate-500">Component:</span>
                            <span className="bg-slate-700 px-2 py-1 rounded">{alert.component}</span>
                          </div>
                        )}
                        {alert.value && (
                          <div className="flex items-center gap-1">
                            <span className="text-slate-500">Value:</span>
                            <span className="bg-slate-700 px-2 py-1 rounded font-mono">{alert.value}</span>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleAlertRead(alert.id)}
                          className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                            alert.isRead 
                              ? 'bg-slate-600 text-slate-300 hover:bg-slate-500' 
                              : 'bg-cyan-400/10 text-cyan-400 hover:bg-cyan-400/20'
                          }`}
                        >
                          {alert.isRead ? 'Mark Unread' : 'Mark Read'}
                        </button>
                        <button
                          onClick={() => dismissAlert(alert.id)}
                          className="px-3 py-1 rounded-lg text-xs font-medium bg-red-400/10 text-red-400 hover:bg-red-400/20 transition-colors"
                        >
                          Dismiss
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          <div className="bg-gradient-to-r from-slate-800 to-slate-700 border border-slate-600 rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-red-400 mb-2">
              {alerts.filter(alert => alert.severity === 'critical').length}
            </div>
            <div className="text-sm text-slate-400">Critical Alerts</div>
          </div>

          <div className="bg-gradient-to-r from-slate-800 to-slate-700 border border-slate-600 rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-orange-400 mb-2">
              {alerts.filter(alert => alert.severity === 'warning').length}
            </div>
            <div className="text-sm text-slate-400">Warnings</div>
          </div>

          <div className="bg-gradient-to-r from-slate-800 to-slate-700 border border-slate-600 rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-red-500 mb-2">
              {alerts.filter(alert => alert.severity === 'error').length}
            </div>
            <div className="text-sm text-slate-400">Errors</div>
          </div>

          <div className="bg-gradient-to-r from-slate-800 to-slate-700 border border-slate-600 rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-cyan-400 mb-2">
              {unreadCount}
            </div>
            <div className="text-sm text-slate-400">Unread</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Alerts;