// src/landing/ui/Hero.jsx (HOKAPEX - UKM BUSINESS PLATFORM)
import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Play, Sparkles, Zap, Globe, Shield, TrendingUp, Award, Rocket, Users, CheckCircle, Star, Package, ShoppingCart, BarChart, Smartphone, Monitor, Laptop, Building, Target } from 'lucide-react';
import Button from '../components/Button';
import { useTheme } from '../contexts/ThemeContext';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function Hero() {
  const { theme } = useTheme();
  const canvasRef = useRef(null);
  const logoCanvasRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [time, setTime] = useState(0);

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true,
      offset: 100,
    });
  }, []);

  // Update time for animations
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(prev => prev + 0.016);
    }, 16);
    return () => clearInterval(interval);
  }, []);

  // 3D Animated Logo with Hokapex Icon
  useEffect(() => {
    const canvas = logoCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const resizeCanvas = () => {
      canvas.width = 400;
      canvas.height = 400;
    };
    resizeCanvas();

    let animationId;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const radius = 150;
      
      // Create gradient for logo
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, '#3b82f6'); // Blue
      gradient.addColorStop(0.5, '#10b981'); // Green
      gradient.addColorStop(1, '#8b5cf6'); // Purple

      // Draw glowing orb base
      const glowGradient = ctx.createRadialGradient(
        centerX, centerY, radius * 0.3,
        centerX, centerY, radius * 1.5
      );
      glowGradient.addColorStop(0, 'rgba(59, 130, 246, 0.6)');
      glowGradient.addColorStop(1, 'transparent');
      
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 1.5, 0, Math.PI * 2);
      ctx.fillStyle = glowGradient;
      ctx.fill();

      // Draw interlocking business icons
      const icons = [
        { icon: 'S', color: '#3b82f6', angle: 0 }, // Sales
        { icon: 'I', color: '#10b981', angle: Math.PI * 2/3 }, // Inventory
        { icon: 'C', color: '#8b5cf6', angle: Math.PI * 4/3 }, // Customers
      ];

      icons.forEach((item, i) => {
        const x = centerX + Math.cos(item.angle + time * 0.005) * 80;
        const y = centerY + Math.sin(item.angle + time * 0.005) * 80;
        
        // Draw glowing circle
        const circleGradient = ctx.createRadialGradient(x, y, 0, x, y, 35);
        circleGradient.addColorStop(0, `${item.color}80`);
        circleGradient.addColorStop(1, 'transparent');
        
        ctx.beginPath();
        ctx.arc(x, y, 35, 0, Math.PI * 2);
        ctx.fillStyle = circleGradient;
        ctx.fill();
        
        // Draw icon circle
        ctx.beginPath();
        ctx.arc(x, y, 25, 0, Math.PI * 2);
        ctx.fillStyle = item.color;
        ctx.fill();
        
        // Draw icon letter
        ctx.save();
        ctx.font = 'bold 20px Arial';
        ctx.fillStyle = 'white';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(item.icon, x, y);
        ctx.restore();
      });

      // Draw connecting lines
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.6;
      
      for (let i = 0; i < icons.length; i++) {
        const startX = centerX + Math.cos(icons[i].angle + time * 0.005) * 80;
        const startY = centerY + Math.sin(icons[i].angle + time * 0.005) * 80;
        const endX = centerX + Math.cos(icons[(i + 1) % icons.length].angle + time * 0.005) * 80;
        const endY = centerY + Math.sin(icons[(i + 1) % icons.length].angle + time * 0.005) * 80;
        
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Draw "H" logo in the center with glow
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.font = 'bold 80px Arial';
      ctx.fillStyle = 'white';
      ctx.shadowColor = '#3b82f6';
      ctx.shadowBlur = 30;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('H', 0, 0);
      ctx.restore();

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [time]);

  // Background particles effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles = [];
    const particleCount = 80;

    // Create particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 1,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        color: `rgba(59, 130, 246, ${Math.random() * 0.3 + 0.1})`,
      });
    }

    let animationId;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw subtle grid for business feel
      ctx.strokeStyle = theme === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)';
      ctx.lineWidth = 1;
      
      const gridSize = 50;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      particles.forEach(particle => {
        // Update position
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        
        // Bounce off edges
        if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1;
        
        // Mouse interaction
        const dx = mousePosition.x - particle.x;
        const dy = mousePosition.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 100) {
          const force = (100 - distance) / 100;
          particle.x -= dx * force * 0.02;
          particle.y -= dy * force * 0.02;
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.fill();
      });

      // Draw data flow lines
      const nodes = [
        { x: canvas.width * 0.2, y: canvas.height * 0.3 },
        { x: canvas.width * 0.5, y: canvas.height * 0.5 },
        { x: canvas.width * 0.8, y: canvas.height * 0.3 },
        { x: canvas.width * 0.2, y: canvas.height * 0.7 },
        { x: canvas.width * 0.8, y: canvas.height * 0.7 },
      ];

      nodes.forEach((node, i) => {
        // Draw node
        ctx.beginPath();
        ctx.arc(node.x, node.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? '#3b82f6' : '#10b981';
        ctx.fill();
        
        // Draw connections
        nodes.forEach((otherNode, j) => {
          if (i < j) {
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(otherNode.x, otherNode.y);
            ctx.strokeStyle = `rgba(59, 130, 246, 0.1)`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        });
        
        // Draw data particles flowing
        const flowX = node.x + Math.sin(time + i) * 20;
        const flowY = node.y + Math.cos(time + i) * 20;
        
        ctx.beginPath();
        ctx.arc(flowX, flowY, 2, 0, Math.PI * 2);
        ctx.fillStyle = '#8b5cf6';
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [mousePosition, theme, time]);

  const handleMouseMove = (e) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  // Animated counters
  const [counters, setCounters] = useState({
    businesses: 0,
    transactions: 0,
    products: 0,
    efficiency: 0,
  });

  useEffect(() => {
    const targets = { businesses: 12500, transactions: 8500000, products: 4200000, efficiency: 67.5 };
    const increment = (target) => target / 60;
    
    const timer = setInterval(() => {
      setCounters(prev => ({
        businesses: Math.min(prev.businesses + increment(targets.businesses), targets.businesses),
        transactions: Math.min(prev.transactions + increment(targets.transactions), targets.transactions),
        products: Math.min(prev.products + increment(targets.products), targets.products),
        efficiency: Math.min(prev.efficiency + increment(targets.efficiency), targets.efficiency),
      }));
    }, 20);

    return () => clearInterval(timer);
  }, []);

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 md:pt-20"
      onMouseMove={handleMouseMove}
      data-aos="fade-in"
    >
      {/* Advanced Particle Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* 3D Animated Logo */}
      <div className="absolute top-20 right-10 md:right-20 w-40 h-40 md:w-60 md:h-60 lg:w-80 lg:h-80" data-aos="fade-left" data-aos-delay="300">
        <canvas
          ref={logoCanvasRef}
          className="w-full h-full"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-10 md:mt-20">
        {/* Animated Badge */}
        <div 
          className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 via-green-500 to-purple-600 text-white px-4 md:px-6 py-2 md:py-3 rounded-full mb-6 md:mb-8 shadow-lg relative overflow-hidden group"
          data-aos="fade-down"
          data-aos-delay="100"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <Sparkles className="w-4 h-4 md:w-5 md:h-5 animate-spin-slow" />
          <span className="text-sm md:text-base font-semibold relative z-10">
            🚀 #1 UKM Platform in Southeast Asia
          </span>
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full animate-ping" />
        </div>

        {/* Main Hero Content */}
        <div className="mb-6 md:mb-8" data-aos="fade-up" data-aos-delay="200">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 leading-tight">
            <span className="block">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 via-green-500 to-purple-600 animate-gradient">
                Manage Your SME Business
              </span>
            </span>
            <span className="block mt-2">
              <span className="relative inline-block">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-green-600 animate-gradient-slow">
                  With One Integrated Platform
                </span>
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-green-500 to-purple-500 rounded-full" />
              </span>
            </span>
          </h1>
        </div>

        {/* Animated Subtitle */}
        <p 
          className="text-lg sm:text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-8 md:mb-12 max-w-4xl mx-auto leading-relaxed"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          Hokapex is the <span className="font-bold text-blue-600 dark:text-blue-400">complete solution</span> for managing all aspects of your small and medium business. From{' '}
          <span className="font-bold text-green-600 dark:text-green-400">sales, inventory</span>, to{' '}
          <span className="font-bold text-purple-600 dark:text-purple-400">customer management</span> - all in one place.
        </p>

        {/* Platform Access Section */}
        <div 
          className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10 md:mb-14"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <div className="text-center">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="p-4 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg transform hover:scale-105 transition-all duration-300">
                <Monitor className="w-8 h-8 text-white" />
              </div>
              <div className="p-4 rounded-xl bg-gradient-to-br from-green-500 to-green-600 shadow-lg transform hover:scale-105 transition-all duration-300">
                <Smartphone className="w-8 h-8 text-white" />
              </div>
              <div className="p-4 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 shadow-lg transform hover:scale-105 transition-all duration-300">
                <Laptop className="w-8 h-8 text-white" />
              </div>
            </div>
            <p className="text-gray-600 dark:text-gray-400 font-medium">
              Access anywhere from <span className="font-bold">three platforms</span>:
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-2">
              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium">
                Web Browser
              </span>
              <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full text-sm font-medium">
                Mobile App
              </span>
              <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full text-sm font-medium">
                Desktop App
              </span>
            </div>
          </div>
        </div>

        {/* Enhanced Stats Grid */}
        <div 
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-10 md:mb-14"
          data-aos="fade-up"
          data-aos-delay="500"
        >
          {[
            { value: counters.businesses, label: 'SMEs Empowered', icon: Building, color: 'from-blue-500 to-cyan-500' },
            { value: counters.transactions, label: 'Monthly Transactions', icon: ShoppingCart, color: 'from-green-500 to-emerald-500' },
            { value: counters.products, label: 'Products Managed', icon: Package, color: 'from-purple-500 to-pink-500' },
            { value: counters.efficiency, label: 'Efficiency Increased', icon: TrendingUp, color: 'from-orange-500 to-yellow-500', suffix: '%' },
          ].map((stat, idx) => (
            <div 
              key={idx} 
              className="backdrop-blur-sm bg-white/90 dark:bg-gray-900/90 p-4 md:p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-200 dark:border-gray-800"
            >
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${stat.color} mb-3`}>
                <stat.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
              <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 via-green-600 to-purple-600 bg-clip-text text-transparent">
                {stat.value.toLocaleString()}{stat.suffix || '+'}
              </div>
              <div className="text-gray-600 dark:text-gray-400 text-sm md:text-base">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Enhanced CTA Section */}
        <div 
          className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center mb-12 md:mb-16"
          data-aos="fade-up"
          data-aos-delay="600"
        >
          <Button
            variant="primary"
            className="group relative overflow-hidden px-6 md:px-10 py-4 md:py-5 text-base md:text-lg font-bold transform hover:scale-105 transition-all duration-300 shadow-2xl"
          >
            <span className="relative z-10 flex items-center gap-3">
              <Rocket className="w-5 h-5 animate-bounce" />
              START 30-DAY FREE TRIAL
              <ArrowRight className="group-hover:translate-x-2 transition-transform duration-300" />
            </span>
            <span className="absolute inset-0 bg-gradient-to-r from-blue-600 via-green-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="absolute -inset-2 bg-gradient-to-r from-blue-400 via-green-400 to-purple-400 rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
          </Button>

          <Button
            variant="outline"
            className="group relative overflow-hidden px-6 md:px-10 py-4 md:py-5 text-base md:text-lg font-bold border-2 border-green-500 text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 transform hover:scale-105 transition-all duration-300"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            <span className="relative z-10 flex items-center gap-3">
              <Play className={`w-5 h-5 ${isPlaying ? 'hidden' : ''}`} />
              {isPlaying ? 'WATCHING DEMO' : 'SEE 2-MIN DEMO'}
              <div className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-green-500 animate-pulse' : 'bg-green-500'}`} />
            </span>
            <span className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-blue-500/10 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </Button>
        </div>

        {/* No Credit Card Required */}
        <div 
          className="mb-12 md:mb-16"
          data-aos="fade-up"
          data-aos-delay="700"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-gray-100 to-white dark:from-gray-900 dark:to-gray-800 px-6 py-3 rounded-2xl shadow-lg">
            <Shield className="w-5 h-5 text-green-500" />
            <span className="text-gray-700 dark:text-gray-300 font-medium">
              <span className="font-bold text-green-600">No credit card required</span> • Cancel anytime • Full access to all features
            </span>
          </div>
        </div>

        {/* Feature Highlights */}
        <div 
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-12 md:mb-20"
          data-aos="fade-up"
          data-aos-delay="800"
        >
          {[
            { 
              icon: Package, 
              title: 'Complete Inventory', 
              desc: 'Real-time stock tracking with barcode support', 
              color: 'blue',
              features: ['Barcode Scanner', 'Stock Alerts', 'Multi-warehouse']
            },
            { 
              icon: ShoppingCart, 
              title: 'Smart Sales', 
              desc: 'POS system with customer management', 
              color: 'green',
              features: ['Mobile POS', 'Customer Database', 'Sales Reports']
            },
            { 
              icon: BarChart, 
              title: 'Business Analytics', 
              desc: 'Make data-driven decisions with insights', 
              color: 'purple',
              features: ['Profit Analysis', 'Sales Trends', 'Performance Dashboard']
            },
          ].map((feature, idx) => (
            <div
              key={idx}
              className="group p-6 rounded-2xl bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-200 dark:border-gray-800"
            >
              <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br from-${feature.color}-500 to-${feature.color}-600 mb-4`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">{feature.desc}</p>
              <div className="space-y-2">
                {feature.features.map((feat, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Platform Preview */}
        <div 
          className="relative mt-8 md:mt-20 h-48 sm:h-64 md:h-80 perspective-1000"
          data-aos="fade-up"
          data-aos-delay="900"
        >
          <div className="absolute inset-0 flex justify-center items-center">
            {/* Multi-platform Preview */}
            <div className="relative">
              {/* Web Browser */}
              <div className="relative w-48 sm:w-64 md:w-80 h-36 sm:h-48 md:h-60 bg-gradient-to-br from-white to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-xl shadow-2xl transform rotate-y-12 -rotate-x-6 hover:rotate-y-6 hover:-rotate-x-3 transition-transform duration-500">
                <div className="absolute inset-3 rounded-lg bg-gradient-to-br from-blue-50/50 to-green-50/50 dark:from-gray-900/50 dark:to-gray-800/50 p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-xs font-medium text-gray-600 dark:text-gray-400">LIVE DASHBOARD</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 h-20">
                    {[1, 2, 3].map((chart, idx) => (
                      <div key={idx} className="relative">
                        <div className="absolute bottom-0 left-0 right-0">
                          {[1, 2, 3, 4, 5].map((bar, barIdx) => (
                            <div
                              key={barIdx}
                              className="absolute bottom-0 w-2 bg-gradient-to-t from-blue-400 to-green-500 rounded-t"
                              style={{
                                left: `${barIdx * 20}%`,
                                height: `${30 + Math.sin(time + barIdx + idx) * 20}%`,
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mobile Preview */}
              <div className="absolute -right-4 -bottom-8 w-24 h-40 sm:w-32 sm:h-56 bg-gradient-to-b from-gray-800 to-gray-900 rounded-3xl shadow-2xl transform rotate-12 hover:rotate-6 transition-transform duration-500">
                <div className="absolute inset-2 rounded-2xl bg-gradient-to-b from-blue-900/50 to-green-900/50 p-2">
                  <div className="flex flex-col items-center h-full">
                    <div className="w-8 h-1 bg-gray-700 rounded-full mb-2" />
                    <div className="w-6 h-6 bg-gradient-to-br from-green-500 to-blue-500 rounded-lg mb-2" />
                    <div className="w-4 h-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg" />
                  </div>
                </div>
              </div>

              {/* Desktop App Preview */}
              <div className="absolute -left-4 -top-8 w-32 h-24 sm:w-40 sm:h-32 bg-gradient-to-br from-gray-700 to-gray-800 rounded-lg shadow-2xl transform -rotate-12 hover:-rotate-6 transition-transform duration-500">
                <div className="absolute inset-2 rounded bg-gradient-to-br from-purple-900/50 to-blue-900/50 p-2">
                  <div className="flex items-center gap-1 mb-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                    <div className="w-2 h-2 bg-red-500 rounded-full" />
                  </div>
                  <div className="h-2 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mb-1" />
                  <div className="h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full w-3/4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex flex-col items-center">
          <div className="animate-bounce">
            <ArrowRight className="w-6 h-6 text-gray-400 transform rotate-90" />
          </div>
          <span className="text-xs text-gray-500 mt-2">Discover how Hokapex can transform your business</span>
        </div>
      </div>

      {/* Enhanced CSS Animations */}
      <style jsx>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes gradient-slow {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }

        .animate-gradient-slow {
          background-size: 300% 300%;
          animation: gradient-slow 6s ease infinite;
        }

        .animate-spin-slow {
          animation: spin 20s linear infinite;
        }

        .perspective-1000 {
          perspective: 1000px;
        }

        /* Ensure color classes are properly applied */
        .from-blue-500 { --tw-gradient-from: #3b82f6; }
        .to-cyan-500 { --tw-gradient-to: #06b6d4; }
        .from-green-500 { --tw-gradient-from: #10b981; }
        .to-emerald-500 { --tw-gradient-to: #10b981; }
        .from-purple-500 { --tw-gradient-from: #8b5cf6; }
        .to-pink-500 { --tw-gradient-to: #ec4899; }
        .from-orange-500 { --tw-gradient-from: #f97316; }
        .to-yellow-500 { --tw-gradient-to: #eab308; }
      `}</style>
    </section>
  );
}