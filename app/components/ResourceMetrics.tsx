// app/components/ResourceMetrics.tsx
'use client';

import { useState, useEffect } from 'react';
import { Activity, Database, Wifi, Server, BarChart3 } from 'lucide-react';

interface MetricPoint {
  timestamp: number;
  value: number;
}

interface ResourceData {
  current: number;
  trend: MetricPoint[];
  status: 'optimal' | 'moderate' | 'high';
}

export default function ResourceMetrics() {
  const [resources, setResources] = useState<{
    network: ResourceData;
    processes: ResourceData;
    storage: ResourceData;
    performance: ResourceData;
  }>({
    network: { current: 0, trend: [], status: 'optimal' },
    processes: { current: 0, trend: [], status: 'optimal' },
    storage: { current: 0, trend: [], status: 'optimal' },
    performance: { current: 0, trend: [], status: 'optimal' },
  });

  useEffect(() => {
    const generateTrendData = (baseValue: number): MetricPoint[] => {
      const points: MetricPoint[] = [];
      const now = Date.now();
      
      for (let i = 19; i >= 0; i--) {
        points.push({
          timestamp: now - (i * 5000), // 5 second intervals
          value: Math.max(0, Math.min(100, baseValue + (Math.random() - 0.5) * 30))
        });
      }
      return points;
    };

    const updateMetrics = () => {
      const networkValue = Math.floor(Math.random() * 40 + 20); // 20-60%
      const processesValue = Math.floor(Math.random() * 50 + 30); // 30-80%
      const storageValue = Math.floor(Math.random() * 30 + 40); // 40-70%
      const performanceValue = Math.floor(Math.random() * 35 + 45); // 45-80%

      setResources({
        network: {
          current: networkValue,
          trend: generateTrendData(networkValue),
          status: networkValue > 70 ? 'high' : networkValue > 50 ? 'moderate' : 'optimal'
        },
        processes: {
          current: processesValue,
          trend: generateTrendData(processesValue),
          status: processesValue > 75 ? 'high' : processesValue > 55 ? 'moderate' : 'optimal'
        },
        storage: {
          current: storageValue,
          trend: generateTrendData(storageValue),
          status: storageValue > 80 ? 'high' : storageValue > 60 ? 'moderate' : 'optimal'
        },
        performance: {
          current: performanceValue,
          trend: generateTrendData(performanceValue),
          status: performanceValue > 80 ? 'high' : performanceValue > 60 ? 'moderate' : 'optimal'
        }
      });
    };

    updateMetrics();
    const interval = setInterval(updateMetrics, 3000);
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'high': return 'text-red-600 bg-red-100 border-red-200';
      case 'moderate': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      default: return 'text-green-600 bg-green-100 border-green-200';
    }
  };

  const MiniChart = ({ data, color }: { data: MetricPoint[], color: string }) => {
    const maxValue = Math.max(...data.map(d => d.value));
    const minValue = Math.min(...data.map(d => d.value));
    const range = maxValue - minValue || 1;

    return (
      <div className="w-full h-16 relative">
        <svg width="100%" height="100%" className="absolute inset-0">
          <defs>
            <linearGradient id={`gradient-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={color} stopOpacity="0.3" />
              <stop offset="100%" stopColor={color} stopOpacity="0.1" />
            </linearGradient>
          </defs>
          
          {/* Area */}
          <path
            d={`M 0,64 ${data.map((point, i) => {
              const x = (i / (data.length - 1)) * 100;
              const y = 64 - ((point.value - minValue) / range) * 48;
              return `${i === 0 ? 'M' : 'L'} ${x},${y}`;
            }).join(' ')} L 100,64 Z`}
            fill={`url(#gradient-${color})`}
          />
          
          {/* Line */}
          <path
            d={data.map((point, i) => {
              const x = (i / (data.length - 1)) * 100;
              const y = 64 - ((point.value - minValue) / range) * 48;
              return `${i === 0 ? 'M' : 'L'} ${x},${y}`;
            }).join(' ')}
            fill="none"
            stroke={color}
            strokeWidth="2"
          />
        </svg>
      </div>
    );
  };

  const ResourceCard = ({ 
    icon: Icon, 
    title, 
    subtitle,
    data, 
    unit = '%',
    color 
  }: { 
    icon: any, 
    title: string, 
    subtitle: string,
    data: ResourceData, 
    unit?: string,
    color: string 
  }) => (
    <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-gray-200 p-6 hover:scale-105 transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-gray-100">
            <Icon className="w-5 h-5 text-gray-700" />
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">{title}</h4>
            <p className="text-xs text-gray-600">{subtitle}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xl font-bold text-gray-900">
            {data.current}{unit}
          </div>
          <div className={`text-xs px-2 py-1 rounded-full border ${getStatusColor(data.status)}`}>
            {data.status.toUpperCase()}
          </div>
        </div>
      </div>

      <MiniChart data={data.trend} color={color} />

      <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
        <span>Last 2 minutes</span>
        <span>Real-time data</span>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className="p-3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl">
          <BarChart3 className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Extended Metrics</h2>
          <p className="text-sm text-gray-600">Detailed system resource monitoring</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ResourceCard
          icon={Wifi}
          title="Network Usage"
          subtitle="Bandwidth utilization"
          data={resources.network}
          unit="MB/s"
          color="#3B82F6"
        />
        
        <ResourceCard
          icon={Server}
          title="Active Processes"
          subtitle="Running applications"
          data={resources.processes}
          unit=" procs"
          color="#10B981"
        />
        
        <ResourceCard
          icon={Database}
          title="I/O Operations"
          subtitle="Disk read/write"
          data={resources.storage}
          unit=" ops/s"
          color="#F59E0B"
        />
        
        <ResourceCard
          icon={Activity}
          title="Performance Index"
          subtitle="Overall system health"
          data={resources.performance}
          color="#8B5CF6"
        />
      </div>
    </div>
  );
}