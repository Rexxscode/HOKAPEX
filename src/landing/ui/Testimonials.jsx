// src/landing/ui/Testimonials.jsx - FIXED VERSION
import React, { useState, useEffect, useRef } from 'react';
import { 
  Star, 
  Quote, 
  Users, 
  TrendingUp, 
  Award, 
  CheckCircle, 
  ThumbsUp,
  MessageCircle,
  Heart,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Play,
  Pause,
  ChevronRight,
  ChevronLeft,
  MapPin,
  Building,
  Calendar,
  Target,
  Zap,
  Globe,
  Coffee,
  ShoppingBag,
  Store,
  Utensils, // Ganti Restaurant dengan Utensils
  Clock,
  Shield,
  FileText,
  DollarSign,
  AlertTriangle, // Ganti AlertCircle dengan AlertTriangle
  BarChart3 // Ganti BarChart dengan BarChart3
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useInView } from 'react-intersection-observer';

export default function Testimonials() {
  const { theme } = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [ratingFilter, setRatingFilter] = useState('all');
  const [industryFilter, setIndustryFilter] = useState('all');
  
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: false,
  });

  const testimonials = [
    {
      id: 'test-1',
      name: 'Andi Wijaya',
      role: 'Owner',
      business: 'Warung Maju Jaya',
      industry: 'retail',
      location: 'Jakarta',
      quote: 'Hokapex has completely transformed how I manage my warung. Stock management used to take hours every day, now it takes minutes. The mobile app is a game-changer!',
      rating: 5,
      stats: [
        { label: 'Time Saved', value: '15 hours/week', icon: Clock },
        { label: 'Sales Growth', value: '42%', icon: TrendingUp },
        { label: 'Stock Accuracy', value: '99.8%', icon: CheckCircle }
      ],
      avatar: 'AW',
      featured: true,
      date: '3 months ago',
      videoTestimonial: '/testimonials/andi.mp4'
    },
    {
      id: 'test-2',
      name: 'Sari Dewi',
      role: 'CEO',
      business: 'Boutique Sari Collection',
      industry: 'fashion',
      location: 'Bandung',
      quote: 'As a boutique owner, managing inventory across 3 locations was a nightmare. Hokapex unified everything. My team loves the intuitive interface and real-time updates.',
      rating: 5,
      stats: [
        { label: 'Inventory Turnover', value: '+65%', icon: Zap },
        { label: 'Multi-store Sync', value: 'Real-time', icon: Globe },
        { label: 'Team Productivity', value: '+80%', icon: Users }
      ],
      avatar: 'SD',
      featured: true,
      date: '6 months ago',
      videoTestimonial: '/testimonials/sari.mp4'
    },
    {
      id: 'test-3',
      name: 'Budi Santoso',
      role: 'Manager',
      business: 'Kopi Kita Cafe',
      industry: 'f-b',
      location: 'Surabaya',
      quote: 'Our cafe operations are now seamless. The POS is incredibly fast, even during peak hours. Staff training took only 30 minutes thanks to the simple interface.',
      rating: 5,
      stats: [
        { label: 'Order Processing', value: '3x faster', icon: Zap },
        { label: 'Customer Wait Time', value: '-60%', icon: Clock },
        { label: 'Upsell Success', value: '+35%', icon: TrendingUp }
      ],
      avatar: 'BS',
      featured: true,
      date: '4 months ago',
      videoTestimonial: '/testimonials/budi.mp4'
    },
    {
      id: 'test-4',
      name: 'Lisa Chen',
      role: 'Operations Director',
      business: 'TechGadget Store',
      industry: 'electronics',
      location: 'Singapore',
      quote: 'Managing high-value electronics inventory used to be stressful. Hokapex\'s barcode scanning and serial tracking features are absolutely brilliant for our business.',
      rating: 4,
      stats: [
        { label: 'Theft Prevention', value: '90% reduction', icon: Shield },
        { label: 'Stock Accuracy', value: '99.9%', icon: CheckCircle },
        { label: 'Audit Time', value: '-85%', icon: Clock }
      ],
      avatar: 'LC',
      featured: false,
      date: '8 months ago'
    },
    {
      id: 'test-5',
      name: 'Ahmad Rizki',
      role: 'Owner',
      business: 'Mini Market 24/7',
      industry: 'convenience',
      location: 'Medan',
      quote: 'Running a 24/7 mini market used to mean endless paperwork. Now everything is automated. Sales reports generate instantly, and inventory alerts prevent stockouts.',
      rating: 5,
      stats: [
        { label: 'Paperwork', value: '-95%', icon: FileText },
        { label: 'Stockouts', value: '0 in 3 months', icon: AlertTriangle },
        { label: 'Revenue Growth', value: '+28%', icon: DollarSign }
      ],
      avatar: 'AR',
      featured: false,
      date: '5 months ago'
    },
    {
      id: 'test-6',
      name: 'Maria Garcia',
      role: 'Franchise Owner',
      business: 'Coffee Corner',
      industry: 'f-b',
      location: 'Bali',
      quote: 'Managing multiple franchises was chaotic until we implemented Hokapex. Now all locations sync automatically, and I can monitor everything from my phone.',
      rating: 5,
      stats: [
        { label: 'Franchise Control', value: 'Centralized', icon: Building },
        { label: 'Reporting Efficiency', value: '+90%', icon: BarChart3 },
        { label: 'Customer Retention', value: '+40%', icon: Users }
      ],
      avatar: 'MG',
      featured: false,
      date: '10 months ago'
    }
  ];

  const industries = [
    { id: 'all', name: 'All Industries', icon: Store, count: testimonials.length },
    { id: 'retail', name: 'Retail & Warung', icon: ShoppingBag, count: testimonials.filter(t => t.industry === 'retail').length },
    { id: 'f-b', name: 'Food & Beverage', icon: Utensils, count: testimonials.filter(t => t.industry === 'f-b').length }, // Ganti Coffee dengan Utensils
    { id: 'fashion', name: 'Fashion', icon: Sparkles, count: testimonials.filter(t => t.industry === 'fashion').length },
    { id: 'electronics', name: 'Electronics', icon: Zap, count: testimonials.filter(t => t.industry === 'electronics').length },
  ];

  const stats = [
    { id: 'stat-1', value: '10,000+', label: 'Happy Businesses', icon: Users },
    { id: 'stat-2', value: '4.9/5', label: 'Average Rating', icon: Star },
    { id: 'stat-3', value: '98%', label: 'Customer Satisfaction', icon: Heart },
    { id: 'stat-4', value: '50+', label: 'Countries', icon: Globe },
  ];

  const filteredTestimonials = testimonials.filter(testimonial => {
    const matchesRating = ratingFilter === 'all' || 
      (ratingFilter === '5' && testimonial.rating === 5) ||
      (ratingFilter === '4+' && testimonial.rating >= 4);
    
    const matchesIndustry = industryFilter === 'all' || testimonial.industry === industryFilter;
    
    return matchesRating && matchesIndustry;
  });

  // Auto play carousel
  useEffect(() => {
    if (!inView || !isPlaying || filteredTestimonials.length <= 3) return;

    const interval = setInterval(() => {
      setActiveIndex(prev => {
        if (prev >= Math.ceil(filteredTestimonials.length / 3) - 1) {
          return 0;
        }
        return prev + 1;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [inView, isPlaying, filteredTestimonials.length]);

  const handlePrev = () => {
    setActiveIndex(prev => {
      if (prev === 0) {
        return Math.ceil(filteredTestimonials.length / 3) - 1;
      }
      return prev - 1;
    });
    setIsPlaying(false);
  };

  const handleNext = () => {
    setActiveIndex(prev => {
      if (prev >= Math.ceil(filteredTestimonials.length / 3) - 1) {
        return 0;
      }
      return prev + 1;
    });
    setIsPlaying(false);
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const getVisibleTestimonials = () => {
    const start = activeIndex * 3;
    return filteredTestimonials.slice(start, start + 3);
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={`star-${i}`}
        className={`w-4 h-4 ${i < rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300 dark:text-gray-600'}`}
      />
    ));
  };

  return (
    <section 
      id="testimonials" 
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
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-yellow-500/5 to-orange-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-pink-500/5 to-red-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        
        {/* Floating quotes */}
        <div className="absolute top-1/4 left-1/4 opacity-10">
          <Quote className="w-32 h-32" />
        </div>
        <div className="absolute bottom-1/4 right-1/4 opacity-10 rotate-180">
          <Quote className="w-32 h-32" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-200/30 dark:border-yellow-700/30">
            <Award className="w-4 h-4 text-yellow-500" />
            <span className="text-sm font-semibold text-yellow-600 dark:text-yellow-400 uppercase tracking-wider">
              TRUSTED BY THOUSANDS
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-600 via-orange-600 to-yellow-600 bg-[length:200%_auto] animate-gradient">
              Loved by Entrepreneurs
            </span>
            <br />
            <span className="text-gray-800 dark:text-gray-100">
              Across Every Industry
            </span>
          </h2>

          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Join 10,000+ businesses that trust Hokapex to streamline their operations, 
            boost sales, and save valuable time every day.
          </p>

          {/* Stats Overview */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div 
                  key={stat.id}
                  className="flex items-center gap-3 px-5 py-3 rounded-xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50"
                >
                  <div className="p-2 rounded-lg bg-gradient-to-br from-yellow-500/10 to-orange-500/10">
                    <Icon className="w-5 h-5 text-yellow-500 dark:text-yellow-400" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Filters */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                What Our Customers Say
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Filter by rating and industry
              </p>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {/* Rating Filter */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">Rating:</span>
                <div className="flex gap-1">
                  {['all', '5', '4+'].map((rating) => (
                    <button
                      key={`rating-${rating}`}
                      onClick={() => setRatingFilter(rating)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                        ratingFilter === rating
                          ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                      }`}
                    >
                      {rating === 'all' ? 'All Ratings' : rating === '5' ? '⭐⭐⭐⭐⭐' : '⭐⭐⭐⭐+'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Industry Filter */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">Industry:</span>
                <select
                  value={industryFilter}
                  onChange={(e) => setIndustryFilter(e.target.value)}
                  className="px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-500/20 focus:border-yellow-500"
                >
                  {industries.map((industry) => {
                    const Icon = industry.icon;
                    return (
                      <option key={industry.id} value={industry.id}>
                        {industry.name} ({industry.count})
                      </option>
                    );
                  })}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative mb-16">
          {/* Navigation Controls */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <button
                onClick={handlePlayPause}
                className={`p-3 rounded-full transition-all ${
                  isPlaying
                    ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </button>
              
              <div className="text-sm text-gray-600 dark:text-gray-400">
                <span className="font-semibold text-gray-900 dark:text-white">
                  {filteredTestimonials.length}
                </span> testimonials
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              <div className="mx-2 text-sm text-gray-600 dark:text-gray-400">
                Page <span className="font-semibold text-gray-900 dark:text-white">{activeIndex + 1}</span> /{' '}
                <span className="font-semibold text-gray-900 dark:text-white">
                  {Math.ceil(filteredTestimonials.length / 3)}
                </span>
              </div>
              
              <button
                onClick={handleNext}
                className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {getVisibleTestimonials().map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-2xl p-6 border-2 border-gray-200/50 dark:border-gray-700/50 hover:border-yellow-300/50 dark:hover:border-yellow-700/50 transition-all duration-300 hover:shadow-xl"
              >
                {/* Quote Icon */}
                <div className="mb-4">
                  <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-yellow-500/10 to-orange-500/10">
                    <Quote className="w-6 h-6 text-yellow-500" />
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex">
                    {renderStars(testimonial.rating)}
                  </div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {testimonial.date}
                  </span>
                </div>

                {/* Quote */}
                <p className="text-gray-700 dark:text-gray-300 italic mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>

                {/* Customer Info */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-yellow-500/20 to-orange-500/20 flex items-center justify-center text-yellow-600 dark:text-yellow-400 font-bold text-xl">
                    {testimonial.avatar}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {testimonial.name}
                    </h4>
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <span>{testimonial.role}</span>
                      <span className="w-1 h-1 rounded-full bg-gray-400" />
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {testimonial.location}
                      </span>
                    </div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white mt-1">
                      {testimonial.business}
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-2 pt-4 border-t border-gray-200/50 dark:border-gray-700/50">
                  {testimonial.stats.map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                      <div key={`${testimonial.id}-stat-${i}`} className="text-center">
                        <div className="text-lg font-bold text-gray-900 dark:text-white">
                          {stat.value}
                        </div>
                        <div className="text-xs text-gray-600 dark:text-gray-400 flex items-center justify-center gap-1">
                          <Icon className="w-3 h-3" />
                          {stat.label}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8">
            <div className="flex gap-2">
              {Array.from({ length: Math.ceil(filteredTestimonials.length / 3) }).map((_, index) => (
                <button
                  key={`dot-${index}`}
                  onClick={() => setActiveIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === activeIndex
                      ? 'bg-gradient-to-r from-yellow-500 to-orange-500 w-8'
                      : 'bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Video Testimonials */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Watch Their Stories
            </h3>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              See how businesses transformed their operations with real video testimonials
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials
              .filter(t => t.featured)
              .slice(0, 3)
              .map((testimonial) => (
                <div
                  key={`video-${testimonial.id}`}
                  className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800"
                >
                  {/* Video Thumbnail */}
                  <div className="aspect-video bg-gradient-to-br from-yellow-500/20 to-orange-500/20 flex items-center justify-center">
                    <div className="relative">
                      <div className="w-20 h-20 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Play className="w-8 h-8 text-white" />
                      </div>
                      <div className="absolute inset-0 animate-ping bg-gradient-to-r from-yellow-500/50 to-orange-500/50 rounded-full" />
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-500/20 to-orange-500/20 flex items-center justify-center text-yellow-500 font-bold">
                        {testimonial.avatar.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">{testimonial.name}</h4>
                        <p className="text-sm text-gray-400">{testimonial.business}</p>
                      </div>
                    </div>
                    <p className="text-gray-300 text-sm line-clamp-2">
                      "{testimonial.quote.substring(0, 100)}..."
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Industry Breakdown */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Trusted Across Industries
            </h3>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Businesses of all types and sizes rely on Hokapex
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {industries.map((industry) => {
              const Icon = industry.icon;
              const isActive = industryFilter === industry.id;
              
              return (
                <button
                  key={industry.id}
                  onClick={() => setIndustryFilter(industry.id)}
                  className={`flex flex-col items-center p-4 rounded-xl transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border-2 border-yellow-400/50 dark:border-yellow-600/50'
                      : 'bg-white/80 dark:bg-gray-800/80 border border-gray-200/50 dark:border-gray-700/50 hover:border-yellow-300/50 dark:hover:border-yellow-700/50'
                  }`}
                >
                  <div className={`p-3 rounded-lg mb-2 ${
                    isActive
                      ? 'bg-gradient-to-br from-yellow-500 to-orange-500'
                      : 'bg-gradient-to-br from-yellow-500/10 to-orange-500/10'
                  }`}>
                    <Icon className={`w-6 h-6 ${
                      isActive ? 'text-white' : 'text-yellow-500 dark:text-yellow-400'
                    }`} />
                  </div>
                  <span className={`text-sm font-medium ${
                    isActive ? 'text-gray-900 dark:text-white' : 'text-gray-700 dark:text-gray-300'
                  }`}>
                    {industry.name}
                  </span>
                  <span className={`text-xs mt-1 ${
                    isActive ? 'text-yellow-600 dark:text-yellow-400' : 'text-gray-500 dark:text-gray-400'
                  }`}>
                    {industry.count} testimonials
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Final CTA */}
        <div className="relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 via-orange-500/20 to-yellow-500/20" />
          
          <div className="relative p-8 md:p-12 text-center">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-white/20 dark:bg-gray-900/20 backdrop-blur-sm">
              <ThumbsUp className="w-4 h-4 text-yellow-500" />
              <span className="text-sm font-semibold text-yellow-600 dark:text-yellow-400">
                JOIN OUR SUCCESS STORIES
              </span>
            </div>
            
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Ready to Transform Your Business?
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
              Join thousands of successful businesses that trust Hokapex. 
              Start your free trial today and experience the difference.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 rounded-xl font-semibold bg-gradient-to-r from-yellow-500 to-orange-500 text-white hover:shadow-lg hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2">
                <Sparkles className="w-5 h-5" />
                Start 30-Day Free Trial
              </button>
              <button className="px-8 py-3 rounded-xl font-semibold bg-white/90 dark:bg-gray-800/90 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 border border-gray-300 dark:border-gray-600">
                <MessageCircle className="w-4 h-4 mr-2" />
                Request a Demo
              </button>
            </div>
            
            <div className="mt-8 grid grid-cols-3 gap-4 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-xl font-bold text-gray-900 dark:text-white">No setup fee</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Get started instantly</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-gray-900 dark:text-white">24/7 support</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Always here to help</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-gray-900 dark:text-white">Money-back</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">30-day guarantee</div>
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
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}