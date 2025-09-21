// app/components/PredictionPanel.tsx
'use client';

import { useState, useEffect } from 'react';
import { Brain, TrendingUp, AlertTriangle, Shield } from 'lucide-react';

interface Prediction {
  type: string;
  probability: number;
  severity: 'low' | 'medium' | 'high';
  timeframe: string;
  description: string;
}

export default function PredictionPanel() {
  const [failureProbability, setFailureProbability] = useState(0);
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(true);

  useEffect(() => {
    const updatePredictions = () => {
      setIsAnalyzing(true);
      
      setTimeout(() => {
        const probability = Math.floor(Math.random() * 30 + 5); // 5-35%
        setFailureProbability(probability);
        
        const newPredictions: Prediction[] = [
          {
            type: 'CPU Overload',
            probability: Math.floor(Math.random() * 25 + 10),
            severity: 'medium',
            timeframe: '2-4 hours',
            description: 'High CPU utilization pattern detected'
          },
          {
            type: 'Memory Leak',
            probability: Math.floor(Math.random() * 20 + 5),
            severity: 'low',
            timeframe: '6-12 hours',
            description: 'Gradual memory consumption increase'
          },
          {
            type: 'Disk Space',
            probability: Math.floor(Math.random() * 15 + 8),
            severity: probability > 25 ? 'high' : 'medium',
            timeframe: '1-3 days',
            description: 'Storage capacity approaching limits'
          }
        ];
        
        setPredictions(newPredictions);
        setIsAnalyzing(false);
      }, 1500);
    };

    updatePredictions();
    const interval = setInterval(updatePredictions, 10000);
    return () => clearInterval(interval);
  }, []);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-green-100 text-green-800 border-green-200';
    }
  };

  const getFailureRiskColor = (probability: number) => {
    if (probability > 25) return 'from-red-500 to-red-600';
    if (probability > 15) return 'from-yellow-500 to-yellow-600';
    return 'from-green-500 to-green-600';
  };

  const getFailureRiskText = (probability: number) => {
    if (probability > 25) return { text: 'High Risk', color: 'text-red-600' };
    if (probability > 15) return { text: 'Medium Risk', color: 'text-yellow-600' };
    return { text: 'Low Risk', color: 'text-green-600' };
  };

  const riskInfo = getFailureRiskText(failureProbability);

  return (
    <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-gray-200 p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl">
          <Brain className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-900">AI Prediction Engine</h3>
          <p className="text-sm text-gray-600">Machine learning analysis</p>
        </div>
      </div>

      {/* Main Failure Probability */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <span className="text-lg font-semibold text-gray-900">System Failure Risk</span>
          <span className={`text-sm font-medium ${riskInfo.color}`}>{riskInfo.text}</span>
        </div>

        
        <div className="relative">
          <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
            <div
              className={`h-4 rounded-full bg-gradient-to-r ${getFailureRiskColor(failureProbability)} transition-all duration-2000 ease-out`}
              style={{ width: `${(failureProbability / 100) * 100}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-600">
            <span>0%</span>
            <span className="text-2xl font-bold text-gray-900 absolute left-1/2 transform -translate-x-1/2 -top-8">
              {isAnalyzing ? (
                <div className="flex items-center space-x-2">
                  <div className="w-5 h-5 border-2 border-gray-300 border-t-purple-500 rounded-full animate-spin" />
                  <span className="text-sm">Analyzing...</span>
                </div>
              ) : (
                `${failureProbability}%`
              )}
            </span>
            <span>100%</span>
          </div>
        </div>
      </div>

      {/* Detailed Predictions */}
      <div className="space-y-4">
        <h4 className="font-semibold text-gray-900 flex items-center space-x-2">
          <TrendingUp className="w-4 h-4" />
          <span>Specific Risk Factors</span>
        </h4>
        
        {predictions.map((prediction, index) => (
          <div 
            key={index}
            className="p-4 rounded-xl bg-gray-50 border border-gray-200 hover:bg-gray-100 transition-colors duration-200"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-gray-500" />
                <span className="font-medium text-gray-900">{prediction.type}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded-md text-xs font-medium border ${getSeverityColor(prediction.severity)}`}>
                  {prediction.severity.toUpperCase()}
                </span>
                <span className="text-sm font-semibold text-gray-900">{prediction.probability}%</span>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-2">{prediction.description}</p>
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>Expected timeframe: {prediction.timeframe}</span>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                <span>Monitoring</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* AI Status */}
      <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-200">
        <div className="flex items-center space-x-2">
          <Shield className="w-5 h-5 text-purple-600" />
          <span className="text-sm font-medium text-purple-900">
            AI Model: Active • Last Updated: {new Date().toLocaleTimeString()}
          </span>
        </div>
      </div>
    </div>
  );
}