// app/login/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import LoginForm from '../components/LoginForm';
import AnimatedBackground from '../components/AnimatedBackground';

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (email: string, password: string) => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (email === 'admin@gmail.com' && password === 'admin') {
      router.push('/dashboard');
    } else {
      setIsLoading(false);
      throw new Error('Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen bg-white relative overflow-hidden flex items-center justify-center">
      <AnimatedBackground />
      <div className="relative z-10 w-full max-w-md px-6">
        <LoginForm onLogin={handleLogin} isLoading={isLoading} />
      </div>
    </div>
  );
}