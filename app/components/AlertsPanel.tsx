// app/components/AlertsPanel.tsx
'use client';

import { useState, useEffect } from 'react';
import { Bell, CheckCircle, AlertTriangle, XCircle, Clock } from 'lucide-react';

interface Alert {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
}

export default function AlertsPanel() {
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    const generateAlert = (): Alert => {
      const alertTypes = [
        {
          type: 'warning' as const,
          title: 'CPU Usage Spike',
          message: 'CPU usage exceeded 80% for 5 minutes'
        },
        {
          type: 'info' as const,
          title: 'System Update Available',
          message: 'New security patches are ready for installation'
        },
        {
          type: 'success' as const,
          title: 'Backup Completed',
          message: 'Daily system backup completed successfully'
        },
        {
          type: 'error' as const,
          title: 'Memory Critical',
          message: 'Available memory below 10% threshold'
        }
      ];

      const randomAlert = alertTypes[Math.floor(Math.random() * alertTypes.length)];
      
      return {
        id: Math.random().toString(36).substr(2, 9),
        ...randomAlert,
        timestamp: new Date(),
        isRead: false
      };
    };

    // Initial alerts
    setAlerts([
      generateAlert(),
      generateAlert(),
      generateAlert()
    ]);

    // Add new alerts periodically
    const interval = setInterval(() => {
      if (Math.random() > 0.7) { // 30% chance every interval
        setAlerts(prev => [generateAlert(), ...prev.slice(0, 9)]); // Keep max 10 alerts
      }
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const markAsRead = (id: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === id ? { ...alert, isRead: true } : alert
    ));
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'error': return <XCircle className="w-5 h-5 text-red-500" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'success': return <CheckCircle className="w-5 h-5 text-green-500" />;
      default: return <Bell className="w-5 h-5 text-blue-500" />;
    }
  };

  const getAlertBorderColor = (type: string) => {
    switch (type) {
      case 'error': return 'border-l-red-500 bg-red-50';
      case 'warning': return 'border-l-yellow-500 bg-yellow-50';
      case 'success': return 'border-l-green-500 bg-green-50';
      default: return 'border-l-blue-500 bg-blue-50';
    }
  };

  const unreadCount = alerts.filter(alert => !alert.isRead).length;

  return (
    <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="relative p-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl">
            <Bell className="w-6 h-6 text-white" />
            {unreadCount > 0 && (
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold text-white">{unreadCount}</span>
              </div>
            )}
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">System Alerts</h3>
            <p className="text-sm text-gray-600">Real-time notifications</p>
          </div>
        </div>
        
        <button 
          onClick={() => setAlerts(prev => prev.map(alert => ({ ...alert, isRead: true })))}
          className="text-sm text-blue-600 hover:text-blue-800 font-medium"
        >
          Mark all read
        </button>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {alerts.length === 0 ? (
          <div className="text-center py-8">
            <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
            <p className="text-gray-600">No alerts at this time</p>
            <p className="text-sm text-gray-400">System is running smoothly</p>
          </div>
        ) : (
          alerts.map((alert) => (
            <div
              key={alert.id}
              onClick={() => markAsRead(alert.id)}
              className={`p-4 rounded-xl border-l-4 cursor-pointer transition-all duration-200 hover:shadow-md ${
                getAlertBorderColor(alert.type)
              } ${alert.isRead ? 'opacity-70' : ''}`}
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-0.5">
                  {getAlertIcon(alert.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className={`text-sm font-semibold ${alert.isRead ? 'text-gray-600' : 'text-gray-900'}`}>
                      {alert.title}
                    </h4>
                    {!alert.isRead && (
                      <div className="w-2 h-2 bg-red-500 rounded-full flex-shrink-0" />
                    )}
                  </div>
                  <p className={`text-sm ${alert.isRead ? 'text-gray-500' : 'text-gray-700'} mb-2`}>
                    {alert.message}
                  </p>
                  <div className="flex items-center space-x-1 text-xs text-gray-500">
                    <Clock className="w-3 h-3" />
                    <span>{alert.timestamp.toLocaleTimeString()}</span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Summary */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">
            Total: {alerts.length} alerts
          </span>
          <span className="text-gray-600">
            Unread: {unreadCount}
          </span>
        </div>
      </div>
    </div>
  );
}