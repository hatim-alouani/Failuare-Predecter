// app/components/SystemMonitor.tsx
'use client';

import { useState, useEffect } from 'react';
import { Cpu, HardDrive, Zap, Thermometer } from 'lucide-react';

interface MetricData {
  value: number;
  status: 'good' | 'warning' | 'critical';
}

export default function SystemMonitor() {
  const [metrics, setMetrics] = useState({
    cpu: { value: 0, status: 'good' as const },
    memory: { value: 0, status: 'good' as const },
    disk: { value: 0, status: 'good' as const },
    temperature: { value: 0, status: 'good' as const },
  });

  useEffect(() => {
    const updateMetrics = () => {
      setMetrics({
        cpu: generateMetric(15, 85),
        memory: generateMetric(20, 90),
        disk: generateMetric(30, 95),
        temperature: generateMetric(35, 80, 'temperature'),
      });
    };

    updateMetrics();
    const interval = setInterval(updateMetrics, 2000);
    return () => clearInterval(interval);
  }, []);

  const generateMetric = (min: number, max: number, type?: string): MetricData => {
    const value = Math.floor(Math.random() * (max - min) + min);
    let status: 'good' | 'warning' | 'critical' = 'good';

    if (type === 'temperature') {
      if (value > 70) status = 'critical';
      else if (value > 60) status = 'warning';
    } else {
      if (value > 80) status = 'critical';
      else if (value > 60) status = 'warning';
    }

    return { value, status };
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'text-red-500 border-red-500 bg-red-50';
      case 'warning': return 'text-yellow-500 border-yellow-500 bg-yellow-50';
      default: return 'text-green-500 border-green-500 bg-green-50';
    }
  };

  const getProgressColor = (status: string) => {
    switch (status) {
      case 'critical': return 'from-red-500 to-red-600';
      case 'warning': return 'from-yellow-500 to-yellow-600';
      default: return 'from-green-500 to-green-600';
    }
  };

  const MetricCard = ({ 
    icon: Icon, 
    title, 
    value, 
    status, 
    unit = '%',
    maxValue = 100 
  }: { 
    icon: any, 
    title: string, 
    value: number, 
    status: string, 
    unit?: string,
    maxValue?: number 
  }) => (
    <div className={`p-6 rounded-2xl border-2 transition-all duration-300 hover:scale-105 ${getStatusColor(status)}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`p-3 rounded-xl ${status === 'critical' ? 'bg-red-100' : status === 'warning' ? 'bg-yellow-100' : 'bg-green-100'}`}>
            <Icon className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{title}</h3>
            <p className="text-sm text-gray-600">Real-time monitoring</p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold text-gray-900">{value}</span>
          <span className="text-lg text-gray-600">{unit}</span>
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
        <div
          className={`h-3 rounded-full bg-gradient-to-r ${getProgressColor(status)} transition-all duration-1000 ease-out`}
          style={{ width: `${(value / maxValue) * 100}%` }}
        />
      </div>
      
      <div className="flex justify-between text-xs text-gray-600">
        <span>0{unit}</span>
        <span>{maxValue}{unit}</span>
      </div>
    </div>
  );

  return (
    <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-gray-200 p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">System Resources</h2>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
          <span>Live Data</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <MetricCard
          icon={Cpu}
          title="CPU Usage"
          value={metrics.cpu.value}
          status={metrics.cpu.status}
        />
        
        <MetricCard
          icon={HardDrive}
          title="Memory Usage"
          value={metrics.memory.value}
          status={metrics.memory.status}
        />
        
        <MetricCard
          icon={Zap}
          title="Disk Usage"
          value={metrics.disk.value}
          status={metrics.disk.status}
        />
        
        <MetricCard
          icon={Thermometer}
          title="Temperature"
          value={metrics.temperature.value}
          status={metrics.temperature.status}
          unit="°C"
          maxValue={100}
        />
      </div>
    </div>
  );
}