// app/page.tsx
'use client';

import { useRouter } from 'next/navigation';
import { ArrowRight, Brain, Zap, TrendingUp } from 'lucide-react';
import AnimatedBackground from './components/AnimatedBackground';

export default function HomePage() {
  const router = useRouter();

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Predictions',
      description: 'Advanced machine learning algorithms analyze system patterns to predict failures before they occur'
    },
    {
      icon: Zap,
      title: 'Real-time Monitoring',
      description: 'Continuous monitoring of CPU, memory, disk, and network resources with instant alerts'
    },
    {
      icon: TrendingUp,
      title: 'Proactive Maintenance',
      description: 'Get ahead of system failures with intelligent recommendations and maintenance scheduling'
    }
  ];

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      <AnimatedBackground />
      
      {/* Hero Section */}
      <div className="relative z-10 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {/* Main Heading */}
            <div className="animate-fade-in">
              <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent mb-6">
                AI Failure Predictor
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-4 max-w-3xl mx-auto">
                Predict system failures before they happen with advanced AI monitoring
              </p>
              <p className="text-lg text-gray-500 mb-8 max-w-2xl mx-auto">
                Proactive maintenance through intelligent resource analysis and machine learning predictions
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-fade-in">
              <button
                onClick={() => router.push('/login')}
                className="flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-xl font-semibold hover:scale-105 hover:shadow-lg transition-all duration-200"
              >
                <span>Access Dashboard</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => router.push('/dashboard')}
                className="flex items-center space-x-2 px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 hover:scale-105 transition-all duration-200"
              >
                <span>Live Demo</span>
              </button>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div 
                    key={index}
                    className="bg-white/60 backdrop-blur-lg rounded-2xl p-8 border border-gray-100 hover:scale-105 transition-all duration-300 animate-fade-in"
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Demo Credentials */}
            <div className="mt-16 p-6 bg-orange-50/80 backdrop-blur-sm border border-orange-200 rounded-2xl max-w-md mx-auto animate-fade-in">
              <h3 className="text-lg font-semibold text-orange-900 mb-2">Demo Access</h3>
              <div className="space-y-1 text-orange-800">
                <p><strong>Email:</strong> admin@gmail.com</p>
                <p><strong>Password:</strong> admin</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}