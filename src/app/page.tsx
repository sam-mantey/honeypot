'use client';

import { useState } from 'react';
import { User, Lock, Eye, EyeOff, LogIn, ShieldHalf, History } from 'lucide-react';
import Image from 'next/image';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        // Deceptive delay
        await new Promise(resolve => setTimeout(resolve, 800));
        setError(data.error || 'Invalid staff ID or password. Please try again.');
      }
    } catch (err) {
      setError('A system error occurred. Please contact Support.');
    } finally {
      setIsLoading(false);
      setPassword('');
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center font-sans">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAs0JzxgX1asWanzYoGIiXptcMWFO8peeXHmDxRFiV5XpTikktkZeY7yq_DS59Jo4qvr8WogoD7hD2o728_VhI1Wfv72VMPrZoeZqkQyfwzQQypUaTQnjhaXapozHJJQ4ICo9T6xNBnguVkBzfYg4YWfhs_8LBxe1VjoObDa-PVuj5xDpOjWr2RTj2_CgoYGjLcLpAuNBfssAAriHdrLIpIJoRcPZ7E57uacwJrh28BJnY7afKmvQvSntf_rHzs5CMBGA72fvex7P0"
          alt="Staff Background"
          className="w-full h-full object-cover"
        />
        {/* Blue tint overlay as per reference */}
        <div className="absolute inset-0 bg-blue-50/50 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-white/40" />
      </div>

      {/* Header */}
      <header className="relative z-10 w-full bg-white px-6 py-2 flex justify-between items-center shadow-sm">
        <div className="flex items-center">
          <img
            alt="Aurex Systems Logo"
            className="h-8 w-auto mr-3"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtXWeTSogjhdb8j5pFq655dwErX3Gu6BS4CPWZE4wC-G8beG6pFjw4rzKOG9tdxzPOrMw9pXc7AEXqqZd--K9BizKYDScpxsFuJbASH8zizsj4sRwHwxVeXp46IxbQuBDTi426aB2XJ-_Bi_8n_HwCnZ39hLnxGi9IXxgamJ9YDV0VxcwGrv-NJcngPIHO2oChq6_W-XZWcqqwVeaEZH_nzxCHbK3gFoS501Wh33oht-u1uhTqqXkRfmfeMqU3iDitKsNTKgVOnyw"
          />
          <span className="text-xl font-bold text-slate-900 tracking-tight">Aurex Systems</span>
        </div>
        <button className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium py-2 rounded-full text-sm transition-colors duration-200 px-4">
          Support
        </button>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex flex-col items-center justify-center flex-grow w-full">
        {/* Login Card */}
        <section className="bg-white rounded-[32px] w-full max-w-[480px] p-10 md:p-6 shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="text-center ">
            <div className="flex justify-center mb-4">
              <img
                alt="Center Logo"
                className="w-16 h-16"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtXWeTSogjhdb8j5pFq655dwErX3Gu6BS4CPWZE4wC-G8beG6pFjw4rzKOG9tdxzPOrMw9pXc7AEXqqZd--K9BizKYDScpxsFuJbASH8zizsj4sRwHwxVeXp46IxbQuBDTi426aB2XJ-_Bi_8n_HwCnZ39hLnxGi9IXxgamJ9YDV0VxcwGrv-NJcngPIHO2oChq6_W-XZWcqqwVeaEZH_nzxCHbK3gFoS501Wh33oht-u1uhTqqXkRfmfeMqU3iDitKsNTKgVOnyw"
              />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Aurex Systems</h1>
            <p className="text-slate-500 text-sm font-medium">Internal Staff Access Portal</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm text-slate-700 mb-2 font-medium ml-1" htmlFor="username">
                Username
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-600 transition-colors">
                  <User size={18} />
                </div>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your staff ID"
                  required
                  className="block w-full h-12 pl-12 pr-4 bg-white border border-[#e2e8f0] rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all sm:text-sm"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2 ml-1">
                <label className="block text-sm text-slate-700 font-medium" htmlFor="password">
                  Password
                </label>
                <button type="button" className="text-sm font-semibold text-[#1e3a8a] hover:text-blue-700 transition-colors">
                  Forgot password?
                </button>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-600 transition-colors">
                  <Lock size={18} />
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="........."
                  required
                  className="block w-full h-12 pl-12 pr-11 bg-white border border-[#e2e8f0] rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all sm:text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-100 rounded-lg p-3 text-red-600 text-sm font-medium animate-pulse">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center items-center gap-2 bg-[#1e3a8a] hover:bg-blue-900 text-white font-semibold py-3.5 px-4 rounded-lg shadow-md transition-all duration-200 transform hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn size={20} />
                  <span>Sign In</span>
                </>
              )}
            </button>
          </form>

          <div className="pt-6 border-t border-slate-100 flex justify-center gap-8 mt-8">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              <ShieldHalf size={14} />
              <span>Secure Access</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              <History size={14} />
              <span>2FA Enabled</span>
            </div>
          </div>
        </section>

        {/* Legal Footer */}
        <footer className="mt-8 text-center pb-8">
          <p className="text-xs text-slate-500 font-semibold tracking-widest uppercase mb-1 opacity-80">
            Authorized Personnel Only • Corporate Network
          </p>
          <p className="text-[10px] md:text-xs text-slate-400 opacity-70 font-medium">
            © {new Date().getFullYear()} Aurex Systems Ltd. All rights reserved.
          </p>
        </footer>
      </main>
    </div>
  );
}
