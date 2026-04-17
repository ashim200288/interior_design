"use client"; // Client component hisebe declare korte hobe hooks use korle

import React, { useState } from 'react';
import { useRouter } from 'next/navigation'; // Dashboard-e redirect korar jonno
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    // Fixed Credentials Check
    if (email === "admin@designhub.com" && password === "demo123") {
      // Login successful hole dashboard-e niye jabe
      router.push('/dashboard');
    } else {
      setError('Invalid email or password. Use demo credentials.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      {/* DesignHub Logo Section */}
      <div className="text-center mb-8">
         <div className="flex items-center justify-center gap-2 mb-2">
            <div className="bg-indigo-600 p-2 rounded-xl text-white font-bold">DH</div>
            <h1 className="text-2xl font-bold">DesignHub</h1>
         </div>
         <p className="text-slate-500">Interior Design Management</p>
      </div>

      <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl shadow-slate-200 w-full max-w-md border border-slate-100">
        <h2 className="text-3xl font-bold text-center mb-2">Welcome Back</h2>
        <p className="text-center text-slate-500 mb-8">Sign in to manage your projects</p>
        
        {error && <p className="text-red-500 text-sm mb-4 text-center bg-red-50 p-2 rounded-lg">{error}</p>}

        <form onSubmit={handleLogin} className="space-y-6">
          {/* Email Address */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
            <input 
              type="email" 
              placeholder="you@example.com"
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-bold text-lg transition-all shadow-lg shadow-blue-200">
            Sign In
          </button>
        </form>

        {/* Demo Box */}
        <div className="mt-8 bg-blue-50 border border-blue-100 rounded-2xl p-5">
          <p className="text-blue-900 font-bold text-sm mb-1 uppercase tracking-wider">Demo Credentials:</p>
          <div className="text-blue-700 text-sm space-y-1">
            <p><span className="font-semibold">Email:</span> admin@designhub.com</p>
            <p><span className="font-semibold">Password:</span> demo123</p>
          </div>
        </div>
         {/* Signup Link */}
        <div className="mt-6 text-center">
          <p className="text-slate-600 text-sm">
            Don’t have an account?{" "}
            <Link
              href="/signup"
              className="text-blue-600 font-bold hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}