// src/landing/ui/CTA.jsx - WHITE BACKGROUND WITH NAVY ACCENTS (LIGHT MODE)
import React from 'react';
import { Rocket, Sparkles, CheckCircle, ArrowRight, Play, Shield, Zap, Users, Award, Star } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

export default function CTA() {
  const { theme } = useTheme();

  // Color schemes for light and dark mode
  const colors = {
    light: {
      background: '#ffffff',
      backgroundSecondary: '#f8fafc',
      primary: '#1e3a8a', // Navy
      primaryLight: '#3b82f6', // Blue
      accent: '#6366f1', // Indigo
      text: '#1e293b', // Slate-800
      textMuted: '#64748b', // Slate-600
      border: '#e2e8f0', // Slate-200
    },
    dark: {
      background: '#0f172a', // Slate-900
      backgroundSecondary: '#1e293b', // Slate-800
      primary: '#60a5fa', // Blue-400
      primaryLight: '#93c5fd', // Blue-300
      accent: '#8b5cf6', // Purple-500
      text: '#f1f5f9', // Slate-100
      textMuted: '#cbd5e1', // Slate-300
      border: '#334155', // Slate-700
    }
  };

  const currentColors = colors[theme];

  return (
    <section 
      id="cta" 
      className="relative py-20 md:py-28"
      style={{
        backgroundColor: currentColors.background,
      }}
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, ${currentColors.primary} 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Top right accent */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full blur-3xl opacity-50" />
        
        {/* Bottom left accent */}
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-slate-50 to-blue-50 rounded-full blur-3xl opacity-30" />
      </div>

      {/* Floating icons */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div className="absolute top-1/4 left-10 animate-float">
          <Shield className="w-8 h-8" style={{ color: currentColors.primary }} />
        </div>
        <div className="absolute bottom-1/4 right-10 animate-float" style={{ animationDelay: '2s' }}>
          <Zap className="w-10 h-10" style={{ color: currentColors.primary }} />
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Badge with navy accent */}
          <div 
            className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full"
            style={{
              backgroundColor: theme === 'light' ? '#e0e7ff' : 'rgba(96, 165, 250, 0.1)',
              border: `1px solid ${theme === 'light' ? '#dbeafe' : 'rgba(96, 165, 250, 0.2)'}`,
            }}
          >
            <Rocket className="w-4 h-4" style={{ color: currentColors.primary }} />
            <span 
              className="text-sm font-medium uppercase tracking-wider"
              style={{ color: currentColors.primary }}
            >
              Ready to Launch
            </span>
            <Sparkles className="w-3 h-3" style={{ color: currentColors.accent }} />
          </div>

          {/* Headline with navy text */}
          <h2 
            className="text-4xl md:text-5xl font-bold mb-6"
            style={{ color: currentColors.text }}
          >
            Take Your Business to{' '}
            <span style={{ color: currentColors.primary }}>New Heights</span>
          </h2>

          {/* Subtitle */}
          <p 
            className="text-xl max-w-2xl mx-auto mb-10"
            style={{ color: currentColors.textMuted }}
          >
            Join thousands of successful entrepreneurs who trust our platform. 
            Start your journey today with our 30-day free trial.
          </p>

          {/* Stats with navy accents */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-3xl mx-auto">
            {[
              { value: '10,000+', label: 'Businesses', icon: Users },
              { value: '4.9/5', label: 'Rating', icon: Star },
              { value: '99.9%', label: 'Uptime', icon: Shield },
              { value: '24/7', label: 'Support', icon: Zap },
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div 
                  key={index}
                  className="p-4 rounded-xl border text-center"
                  style={{
                    backgroundColor: theme === 'light' ? '#f8fafc' : 'rgba(30, 41, 59, 0.5)',
                    borderColor: currentColors.border,
                  }}
                >
                  <div 
                    className="text-2xl md:text-3xl font-bold mb-1"
                    style={{ color: currentColors.primary }}
                  >
                    {stat.value}
                  </div>
                  <div 
                    className="text-sm"
                    style={{ color: currentColors.textMuted }}
                  >
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA Buttons - Navy primary, White secondary */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            {/* Primary Button - Navy */}
            <button 
              className="group flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl"
              style={{
                backgroundColor: currentColors.primary,
                color: '#ffffff',
              }}
            >
              <Rocket className="w-5 h-5" />
              <span>Start Free 30-Day Trial</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>

            {/* Secondary Button - White with navy border */}
            <button 
              className="group flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-semibold border transition-all duration-300 hover:shadow-lg"
              style={{
                backgroundColor: theme === 'light' ? '#ffffff' : 'rgba(30, 41, 59, 0.5)',
                borderColor: currentColors.primary,
                color: currentColors.primary,
              }}
            >
              <Play className="w-5 h-5" />
              <span>Watch Demo</span>
            </button>
          </div>

          {/* Features with navy icons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 max-w-2xl mx-auto">
            {[
              { icon: CheckCircle, title: 'No Credit Card', desc: 'Start instantly' },
              { icon: Shield, title: 'Secure & Compliant', desc: 'Enterprise-grade' },
              { icon: Award, title: '30-Day Guarantee', desc: 'Risk-free trial' },
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={index}
                  className="flex items-center gap-3 p-4 rounded-xl border"
                  style={{
                    backgroundColor: theme === 'light' ? '#f8fafc' : 'rgba(30, 41, 59, 0.3)',
                    borderColor: currentColors.border,
                  }}
                >
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{
                      backgroundColor: theme === 'light' ? '#e0e7ff' : 'rgba(96, 165, 250, 0.1)',
                    }}
                  >
                    <Icon className="w-5 h-5" style={{ color: currentColors.primary }} />
                  </div>
                  <div className="text-left">
                    <div style={{ color: currentColors.text }} className="font-medium">
                      {feature.title}
                    </div>
                    <div style={{ color: currentColors.textMuted }} className="text-sm">
                      {feature.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Guarantee Card */}
          <div 
            className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl border mb-8 max-w-xl mx-auto"
            style={{
              backgroundColor: theme === 'light' ? '#f0f9ff' : 'rgba(96, 165, 250, 0.05)',
              borderColor: theme === 'light' ? '#bae6fd' : 'rgba(96, 165, 250, 0.2)',
            }}
          >
            <div 
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{
                backgroundColor: theme === 'light' ? '#1e3a8a' : '#60a5fa',
              }}
            >
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <div 
                className="font-semibold text-lg"
                style={{ color: currentColors.text }}
              >
                30-Day Money-Back Guarantee
              </div>
              <div style={{ color: currentColors.textMuted }}>
                Full refund if not satisfied. No questions asked.
              </div>
            </div>
          </div>

          {/* Trust badges */}
          <div 
            className="mt-12 pt-8"
            style={{ borderTop: `1px solid ${currentColors.border}` }}
          >
            <p 
              className="text-sm mb-6"
              style={{ color: currentColors.textMuted }}
            >
              Trusted by businesses worldwide
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              {['🏢 Enterprise', '🏦 Finance', '⚖️ Legal', '🏥 Healthcare', '✈️ Travel'].map((item, index) => (
                <div 
                  key={index}
                  className="px-3 py-1.5 rounded-full text-sm"
                  style={{
                    backgroundColor: theme === 'light' ? '#f1f5f9' : 'rgba(30, 41, 59, 0.5)',
                    color: currentColors.textMuted,
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        @media (prefers-reduced-motion: reduce) {
          .animate-float {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}