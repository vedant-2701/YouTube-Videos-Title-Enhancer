'use client';

import { useState } from 'react';
import { Youtube, Sparkles, Mail, Rocket, CheckCircle, AlertCircle } from 'lucide-react';

export default function Home() {
  const [channel, setChannel] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus('idle');
    setMessage('');

    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
      const response = await fetch(`${API_URL}/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ channel, email }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setMessage(data.message || 'Your request has been submitted! Check your email for improved titles.');
        setChannel('');
        setEmail('');
      } else {
        setStatus('error');
        setMessage(data.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setMessage('Failed to connect to the server. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-gray-900 dark:via-purple-900 dark:to-blue-900">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-300 dark:bg-purple-600 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-pink-300 dark:bg-pink-600 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-blue-300 dark:bg-blue-600 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      {/* Main content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="pt-8 pb-4 px-4">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2 group cursor-pointer">
              <Youtube className="w-8 h-8 text-red-500 transition-transform group-hover:scale-110 group-hover:rotate-12" />
              <h1 className="text-2xl font-bold bg-linear-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                Title Doctor
              </h1>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <main className="max-w-6xl mx-auto px-4 py-12">
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-purple-100 dark:bg-purple-900/30 px-4 py-2 rounded-full mb-6 animate-bounce-slow">
              <Sparkles className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              <span className="text-sm font-medium text-purple-600 dark:text-purple-400">
                AI-Powered Title Optimization
              </span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-extrabold mb-6 bg-linear-to-r from-purple-600 via-pink-600 to-blue-600 dark:from-purple-400 dark:via-pink-400 dark:to-blue-400 bg-clip-text text-transparent leading-tight animate-slide-up">
              Boost Your YouTube Views
            </h2>
            
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8 animate-slide-up animation-delay-200">
              Get AI-powered suggestions to improve your video titles and increase engagement. 
              Simply enter your channel name and we&apos;ll send optimized titles to your inbox.
            </p>
          </div>

          {/* Form Card */}
          <div className="max-w-2xl mx-auto animate-slide-up animation-delay-400">
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 md:p-12 backdrop-blur-lg bg-opacity-90 dark:bg-opacity-90 border border-gray-200 dark:border-gray-700 transform transition-all hover:scale-[1.02] hover:shadow-3xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Channel Input */}
                <div className="space-y-2 group">
                  <label htmlFor="channel" className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    <Youtube className="w-5 h-5 text-red-500 transition-transform group-hover:scale-110" />
                    YouTube Channel Name
                  </label>
                  <input
                    id="channel"
                    type="text"
                    value={channel}
                    onChange={(e) => setChannel(e.target.value)}
                    placeholder="e.g., MrBeast"
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:border-purple-500 dark:focus:border-purple-400 focus:ring-4 focus:ring-purple-500/20 outline-none transition-all"
                  />
                </div>

                {/* Email Input */}
                <div className="space-y-2 group">
                  <label htmlFor="email" className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    <Mail className="w-5 h-5 text-blue-500 transition-transform group-hover:scale-110" />
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-4 focus:ring-blue-500/20 outline-none transition-all"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 px-6 rounded-xl bg-linear-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold text-lg shadow-lg hover:shadow-xl transform transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 group"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Analyzing Channel...</span>
                    </>
                  ) : (
                    <>
                      <Rocket className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                      <span>Optimize My Titles</span>
                    </>
                  )}
                </button>
              </form>

              {/* Status Messages */}
              {status === 'success' && (
                <div className="mt-6 p-4 rounded-xl bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 animate-fade-in">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-green-800 dark:text-green-300 mb-1">Success!</h3>
                      <p className="text-sm text-green-700 dark:text-green-400">{message}</p>
                    </div>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div className="mt-6 p-4 rounded-xl bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 animate-fade-in">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-red-800 dark:text-red-300 mb-1">Error</h3>
                      <p className="text-sm text-red-700 dark:text-red-400">{message}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Features Section */}
          <div className="grid md:grid-cols-3 gap-8 mt-20 animate-fade-in animation-delay-600">
            <div className="text-center p-6 rounded-2xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200 dark:border-gray-700 transform transition-all hover:scale-105 hover:shadow-xl">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-linear-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-gray-100">AI-Powered</h3>
              <p className="text-gray-600 dark:text-gray-400">Advanced AI analyzes your titles and suggests improvements</p>
            </div>

            <div className="text-center p-6 rounded-2xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200 dark:border-gray-700 transform transition-all hover:scale-105 hover:shadow-xl">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-linear-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
                <Rocket className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-gray-100">Fast Results</h3>
              <p className="text-gray-600 dark:text-gray-400">Get optimized titles delivered to your inbox in minutes</p>
            </div>

            <div className="text-center p-6 rounded-2xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200 dark:border-gray-700 transform transition-all hover:scale-105 hover:shadow-xl">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-linear-to-br from-pink-500 to-red-500 flex items-center justify-center shadow-lg">
                <Youtube className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-gray-100">More Views</h3>
              <p className="text-gray-600 dark:text-gray-400">Better titles mean more clicks and higher engagement</p>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="text-center py-8 px-4 mt-20">
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Built with ❤️ using Motia & Next.js
          </p>
        </footer>
      </div>
    </div>
  );
}
