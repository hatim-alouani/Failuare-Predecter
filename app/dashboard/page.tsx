// // app/dashboard/page.tsx
// 'use client';

// import { useState, useEffect } from 'react';
// import { useRouter } from 'next/navigation';
// import SystemMonitor from '../components/SystemMonitor';
// import PredictionPanel from '../components/PredictionPanel';
// import AlertsPanel from '../components/AlertsPanel';
// import ResourceMetrics from '../components/ResourceMetrics';

// export default function Dashboard() {
//   const router = useRouter();
//   const [currentTime, setCurrentTime] = useState(new Date());

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentTime(new Date());
//     }, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   const handleLogout = () => {
//     router.push('/login');
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pt-16">
//       {/* Header */}
//       <div className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-16 z-40">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between items-center h-20">
//             <div className="flex flex-col">
//               <h1 className="text-3xl font-bold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
//                 System Monitor Dashboard
//               </h1>
//               <p className="text-gray-600 text-sm">
//                 Real-time monitoring • {currentTime.toLocaleString()}
//               </p>
//             </div>
//             <div className="flex items-center space-x-4">
//               <div className="flex items-center space-x-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg">
//                 <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
//                 <span className="text-sm font-medium">System Online</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Left Column - System Metrics */}
//           <div className="lg:col-span-2 space-y-8">
//             <SystemMonitor />
//             <ResourceMetrics />
//           </div>

//           {/* Right Column - Predictions & Alerts */}
//           <div className="space-y-8">
//             <PredictionPanel />
//             <AlertsPanel />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// app/dashboard/page.tsx (or pages/dashboard.tsx)
"use client";

import MetricCard from "../components/MetricCard";

export default function Dashboard() {
  return (
    <div className="p-6 grid grid-cols-2 gap-6">
      {/* <MetricCard
        title="CPU Usage"
        value={39}
        color="bg-green-500"
        description="Real-time monitoring"
      /> */}
      <MetricCard
        title="Memory Usage"
        value={80}
        color="bg-yellow-500"
        description="Real-time monitoring"
      />
      <MetricCard
        title="Disk Usage"
        value={94}
        color="bg-red-500"
        description="Real-time monitoring"
      />
      <MetricCard
        title="Temperature"
        value={46}
        unit="°C"
        color="bg-green-500"
        description="Real-time monitoring"
      />
    </div>
  );
}
