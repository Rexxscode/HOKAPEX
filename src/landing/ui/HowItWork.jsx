// src/landing/ui/HowItWorks.jsx - FIXED VERSION
import React, { useState, useEffect } from 'react';
import { 
  UserPlus, 
  Building, 
  BarChart3, 
  ShoppingCart, 
  DollarSign, 
  Users,
  Settings,
  Upload,
  CheckCircle,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Clock,
  Target,
  TrendingUp,
  Shield,
  Smartphone,
  Monitor,
  Globe,
  Database,
  Zap,
  Sparkles,
  ArrowRight,
  Cloud,
  Lock,
  Award,
  Rocket,
  Star,
  Truck,
  ShoppingBag,
  CreditCard
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useInView } from 'react-intersection-observer';

export default function HowItWorks() {
  const { theme } = useTheme();
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [timer, setTimer] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([0]);
  
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: false,
  });

  // Pindahkan definisi steps ke atas, SEBELUM useEffect
  const steps = [
    {
      id: 'how-step-1',
      number: '01',
      title: 'Sign Up & Setup',
      subtitle: 'Get started in minutes',
      icon: UserPlus,
      color: 'from-blue-500 to-cyan-500',
      duration: '2 minutes',
      description: 'Create your account and complete basic setup with our guided wizard.',
      details: [
        'No credit card required for free trial',
        'Pre-configured templates available',
        'Automatic business profile creation',
        'Multi-language support'
      ],
      action: {
        text: 'Start Free Trial',
        type: 'primary'
      },
      videoDemo: '/demos/signup.mp4',
      stats: [
        { id: 'stat-1-1', label: 'Signups today', value: '247' },
        { id: 'stat-1-2', label: 'Avg. setup time', value: '4.2 min' },
        { id: 'stat-1-3', label: 'Success rate', value: '99.8%' }
      ]
    },
    {
      id: 'how-step-2',
      number: '02',
      title: 'Configure Your Business',
      subtitle: 'Customize to your needs',
      icon: Settings,
      color: 'from-purple-500 to-pink-500',
      duration: '15 minutes',
      description: 'Set up products, pricing, staff, and customize your workflow.',
      details: [
        'Import existing data (Excel/CSV)',
        'Configure inventory management',
        'Set up payment methods',
        'Define user roles & permissions'
      ],
      action: {
        text: 'Watch Setup Guide',
        type: 'secondary'
      },
      videoDemo: '/demos/setup.mp4',
      stats: [
        { id: 'stat-2-1', label: 'Products imported', value: '10k+' },
        { id: 'stat-2-2', label: 'Businesses configured', value: '5,231' },
        { id: 'stat-2-3', label: 'Custom templates', value: '25+' }
      ]
    },
    {
      id: 'how-step-3',
      number: '03',
      title: 'Go Live & Scale',
      subtitle: 'Start operating & grow',
      icon: Rocket,
      color: 'from-green-500 to-emerald-500',
      duration: 'Instant',
      description: 'Launch your operations and use powerful features to scale your business.',
      details: [
        'Real-time sales tracking',
        'Multi-channel integration',
        'Advanced analytics dashboard',
        'Team collaboration tools'
      ],
      action: {
        text: 'See Live Demo',
        type: 'primary'
      },
      videoDemo: '/demos/live.mp4',
      stats: [
        { id: 'stat-3-1', label: 'Active users', value: '50k+' },
        { id: 'stat-3-2', label: 'Transactions/day', value: '2.4M' },
        { id: 'stat-3-3', label: 'Uptime', value: '99.99%' }
      ]
    }
  ];

  const platforms = [
    { id: 'how-platform-1', name: 'Web Dashboard', icon: Globe, color: 'bg-blue-500' },
    { id: 'how-platform-2', name: 'Mobile App', icon: Smartphone, color: 'bg-purple-500' },
    { id: 'how-platform-3', name: 'Desktop Client', icon: Monitor, color: 'bg-green-500' },
    { id: 'how-platform-4', name: 'POS System', icon: ShoppingCart, color: 'bg-yellow-500' },
  ];

  const integrations = [
    { id: 'how-integration-1', name: 'Accounting Software', icon: DollarSign },
    { id: 'how-integration-2', name: 'Payment Gateways', icon: Shield },
    { id: 'how-integration-3', name: 'Shipping Partners', icon: Truck },
    { id: 'how-integration-4', name: 'E-commerce Platforms', icon: ShoppingBag },
    { id: 'how-integration-5', name: 'Banking APIs', icon: CreditCard },
    { id: 'how-integration-6', name: 'ERP Systems', icon: Database },
  ];

  const testimonials = [
    {
      id: 'how-testimonial-1',
      name: 'Budi Santoso',
      business: 'RetailMart Indonesia',
      quote: 'Setup was incredibly smooth. We were operational in under 30 minutes!',
      avatar: 'BS',
      timeSaved: '15 hours/week'
    },
    {
      id: 'how-testimonial-2',
      name: 'Sarah Chen',
      business: 'TechGadget Store',
      quote: 'The guided setup made transitioning from our old system painless.',
      avatar: 'SC',
      timeSaved: '8 hours/week'
    },
    {
      id: 'how-testimonial-3',
      name: 'Ahmad Rizki',
      business: 'Fashion Boutique',
      quote: 'Multi-store setup was seamless. Our 3 locations are now synced perfectly.',
      avatar: 'AR',
      timeSaved: '12 hours/week'
    }
  ];

  // Auto play steps
  useEffect(() => {
    if (!inView || !isPlaying) return;

    const interval = setInterval(() => {
      setActiveStep(prev => {
        const nextStep = (prev + 1) % steps.length;
        if (nextStep === 0) {
          setCompletedSteps([0, 1, 2]);
        } else if (!completedSteps.includes(nextStep)) {
          setCompletedSteps(prev => [...prev, nextStep]);
        }
        return nextStep;
      });
      setTimer(prev => prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, [inView, isPlaying, steps.length, completedSteps]);

  const handleStepClick = (index) => {
    setActiveStep(index);
    setIsPlaying(false);
    if (!completedSteps.includes(index)) {
      setCompletedSteps(prev => [...prev, index]);
    }
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setActiveStep(prev => {
      const next = prev < steps.length - 1 ? prev + 1 : 0;
      if (!completedSteps.includes(next)) {
        setCompletedSteps(prev => [...prev, next]);
      }
      return next;
    });
  };

  const handlePrev = () => {
    setActiveStep(prev => {
      const next = prev > 0 ? prev - 1 : steps.length - 1;
      if (!completedSteps.includes(next)) {
        setCompletedSteps(prev => [...prev, next]);
      }
      return next;
    });
  };

  return (
    <section 
      id="how-it-works" 
      ref={ref}
      className="relative py-24 overflow-hidden"
      style={{
        background: theme === 'dark' 
          ? 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)'
          : 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
      }}
    >
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        
        {/* Connection lines */}
        <svg className="absolute inset-0 w-full h-full">
          <defs>
            <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path
            d="M10% 50% L90% 50%"
            stroke="url(#line-gradient)"
            strokeWidth="2"
            strokeDasharray="10,10"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="20"
              dur="2s"
              repeatCount="indefinite"
            />
          </path>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-200/30 dark:border-blue-700/30">
            <Zap className="w-4 h-4 text-blue-500" />
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              SIMPLE GET STARTED PROCESS
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-[length:200%_auto] animate-gradient">
              Get Started in 3 Simple Steps
            </span>
            <br />
            <span className="text-gray-800 dark:text-gray-100">
              From Zero to Full Operation
            </span>
          </h2>

          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Join thousands of businesses that went live in under 30 minutes. 
            No technical skills required.
          </p>

          {/* Stats Overview */}
          <div className="flex flex-wrap justify-center gap-6 mb-10">
            <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50">
              <Clock className="w-5 h-5 text-blue-500" />
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">Under 30 min</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Average setup time</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50">
              <Users className="w-5 h-5 text-purple-500" />
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">10,000+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Businesses onboarded</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50">
              <TrendingUp className="w-5 h-5 text-green-500" />
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">98%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Success rate</div>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline Visualization */}
        <div className="relative mb-16 md:mb-24">
          {/* Progress bar */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 transform -translate-y-1/2 h-2 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-green-500/20 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
            />
          </div>

          {/* Steps */}
          <div className="grid md:grid-cols-3 gap-8 md:gap-12 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = activeStep === index;
              const isCompleted = completedSteps.includes(index);
              
              return (
                <div 
                  key={step.id}
                  className="relative cursor-pointer"
                  onClick={() => handleStepClick(index)}
                >
                  {/* Step connector (mobile) */}
                  {index < steps.length - 1 && (
                    <div className="md:hidden absolute top-12 left-1/2 w-full h-1 bg-gradient-to-r from-blue-500/20 to-transparent" />
                  )}

                  {/* Step card */}
                  <div className={`
                    relative bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm
                    rounded-2xl p-6 border-2 transition-all duration-500
                    ${isActive 
                      ? 'border-blue-400/50 dark:border-blue-500/50 shadow-2xl scale-105' 
                      : isCompleted
                      ? 'border-green-400/30 dark:border-green-500/30 hover:scale-[1.02]'
                      : 'border-gray-200/50 dark:border-gray-700/50 hover:border-blue-300/50 dark:hover:border-blue-700/50'
                    }
                    hover:shadow-xl
                  `}>
                    {/* Step number with status */}
                    <div className="flex items-center justify-between mb-4">
                      <div className={`flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br ${step.color} ${isActive ? 'scale-110' : ''} transition-transform duration-300`}>
                        <span className="text-2xl font-bold text-white">{step.number}</span>
                      </div>
                      
                      {isCompleted && !isActive && (
                        <div className="p-2 rounded-full bg-green-100 dark:bg-green-900/30">
                          <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                        </div>
                      )}
                    </div>

                    {/* Step header */}
                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Icon className={`w-5 h-5 ${isActive ? 'text-blue-500' : 'text-gray-400'}`} />
                        <h3 className={`text-xl font-bold ${isActive ? 'text-gray-900 dark:text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{step.subtitle}</p>
                      <div className="flex items-center gap-2 text-xs text-blue-600 dark:text-blue-400">
                        <Clock className="w-3 h-3" />
                        <span>{step.duration}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {step.description}
                    </p>

                    {/* Features list */}
                    <ul className="space-y-2 mb-6">
                      {step.details.map((detail, i) => (
                        <li key={`${step.id}-detail-${i}`} className="flex items-start gap-2 text-sm">
                          <div className={`w-1.5 h-1.5 rounded-full mt-1.5 ${isActive ? 'bg-blue-500' : 'bg-gray-300'}`} />
                          <span className="text-gray-700 dark:text-gray-300">{detail}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Action button */}
                    <button className={`w-full py-2 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2
                      ${isActive 
                        ? `bg-gradient-to-r ${step.color} text-white hover:shadow-lg` 
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                      }`}>
                      {step.action.text}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Stats for active step */}
                  {isActive && (
                    <div className="mt-4 grid grid-cols-3 gap-2">
                      {step.stats.map((stat) => (
                        <div key={stat.id} className="text-center p-2 rounded-lg bg-gradient-to-br from-blue-500/5 to-purple-500/5">
                          <div className="text-lg font-bold text-gray-900 dark:text-white">{stat.value}</div>
                          <div className="text-xs text-gray-600 dark:text-gray-400">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              <SkipBack className="w-5 h-5" />
            </button>
            
            <button
              onClick={handlePlayPause}
              className="p-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:shadow-lg transition-all"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </button>
            
            <button
              onClick={handleNext}
              className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              <SkipForward className="w-5 h-5" />
            </button>
          </div>
          
          <div className="text-center sm:text-left">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Step {activeStep + 1} of {steps.length}
            </div>
            <div className="flex items-center gap-2">
              <div className="w-32 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-300"
                  style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
                />
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {Math.round(((activeStep + 1) / steps.length) * 100)}%
              </span>
            </div>
          </div>
        </div>

        {/* Platforms Integration */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Available on All Platforms
            </h3>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Access your business from anywhere, on any device
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {platforms.map((platform) => {
              const Icon = platform.icon;
              return (
                <div
                  key={platform.id}
                  className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-xl p-4 border border-gray-200/50 dark:border-gray-700/50 hover:border-blue-300/50 dark:hover:border-blue-700/50 transition-colors"
                >
                  <div className={`w-12 h-12 ${platform.color} rounded-lg flex items-center justify-center mb-3 mx-auto`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-center font-medium text-gray-900 dark:text-white">
                    {platform.name}
                  </h4>
                </div>
              );
            })}
          </div>
        </div>

        {/* Integrations */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Seamless Integrations
            </h3>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Connect with your favorite tools and services
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {integrations.map((integration) => {
              const Icon = integration.icon;
              return (
                <div
                  key={integration.id}
                  className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-xl p-4 border border-gray-200/50 dark:border-gray-700/50 hover:border-blue-300/50 dark:hover:border-blue-700/50 transition-colors group"
                >
                  <div className="flex flex-col items-center">
                    <div className="p-3 rounded-lg bg-gradient-to-br from-blue-500/10 to-purple-500/10 group-hover:scale-110 transition-transform mb-2">
                      <Icon className="w-5 h-5 text-blue-500 dark:text-blue-400" />
                    </div>
                    <span className="text-sm text-center text-gray-700 dark:text-gray-300">
                      {integration.name}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Success Stories */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-yellow-500" />
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                Success Stories
              </h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              See how businesses transformed their operations
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50 hover:border-blue-300/50 dark:hover:border-blue-700/50 transition-colors"
              >
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.business}
                    </p>
                  </div>
                </div>
                
                <p className="text-gray-700 dark:text-gray-300 mb-4 italic">
                  "{testimonial.quote}"
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
                    <Clock className="w-4 h-4" />
                    <span>Saved {testimonial.timeSaved}</span>
                  </div>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={`${testimonial.id}-star-${i}`} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-green-500/20" />
          
          <div className="relative p-8 md:p-12 text-center">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-white/20 dark:bg-gray-900/20 backdrop-blur-sm">
              <Rocket className="w-4 h-4 text-blue-500" />
              <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                READY TO START?
              </span>
            </div>
            
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Start Your Journey Today
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
              Join 10,000+ businesses that trust our platform. 
              Go live in under 30 minutes with our guided setup.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 rounded-xl font-semibold bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:shadow-lg hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2">
                <Rocket className="w-5 h-5" />
                Start 30-Day Free Trial
              </button>
              <button className="px-8 py-3 rounded-xl font-semibold bg-white/90 dark:bg-gray-800/90 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 border border-gray-300 dark:border-gray-600">
                <Play className="w-4 h-4 mr-2" />
                Watch Demo
              </button>
            </div>
            
            <div className="mt-8 grid grid-cols-3 gap-4 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">No credit card</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Free trial</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">Full support</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">24/7 assistance</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">Easy migration</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">From any system</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style jsx global>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        .animate-gradient {
          animation: gradient 3s ease infinite;
          background-size: 200% auto;
        }
        
        @media (prefers-reduced-motion: reduce) {
          .animate-gradient,
          .animate-pulse {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}