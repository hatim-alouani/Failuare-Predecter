// app/components/AnimatedBackground.tsx
'use client';

export default function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Floating Shapes */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-blue-200/30 rounded-full animate-float" />
      <div className="absolute top-40 right-20 w-16 h-16 bg-purple-200/30 rounded-full animate-float-delayed" />
      <div className="absolute bottom-40 left-20 w-12 h-12 bg-pink-200/30 rounded-full animate-float-slow" />
      <div className="absolute bottom-20 right-40 w-14 h-14 bg-indigo-200/30 rounded-full animate-float-delayed" />
      
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-blue-300/20 to-purple-300/20 rounded-full blur-xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-gradient-to-r from-pink-300/20 to-indigo-300/20 rounded-full blur-xl animate-pulse-slower" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 to-gray-100/30" />
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(156, 163, 175, 0.3) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />
    </div>
  );
}