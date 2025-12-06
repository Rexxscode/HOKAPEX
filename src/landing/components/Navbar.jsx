// =============================
// src/components/Navbar.jsx (FINAL VERSION - CLICK DROPDOWN)
// =============================
import React, { useState, useEffect, useCallback, useRef } from "react";
import { 
  Menu, X, ChevronDown, Sun, Moon, 
  ShoppingCart, Package, Users, BarChart3,
  CreditCard, Monitor, FileText,
  Sparkles, Zap, Globe, Smartphone,
  PlayCircle, HelpCircle, MessageSquare,
  Shield, Download, Cloud, Settings,
  TrendingUp, Star, CheckCircle,
  XCircle, ExternalLink
} from "lucide-react";
import { useTheme } from "../../landing/contexts/ThemeContext";
import HokapexLogo from "../../assets/HokapexLogo.png";
import HokapexLogoDark from "../../assets/HokapexDark.png";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  
  const navbarRef = useRef(null);
  const dropdownRefs = useRef({});

  // Scroll detection
  const handleScroll = useCallback(() => {
    const scrolled = window.scrollY > 20;
    setIsScrolled(scrolled);
    
    const sections = ["home", "features", "platform", "pricing", "testimonials", "how-it-works", "faq", "contact"];
    
    const scrollPosition = window.scrollY + 100;
    
    for (let i = sections.length - 1; i >= 0; i--) {
      const el = document.getElementById(sections[i]);
      if (el && el.offsetTop <= scrollPosition) {
        setActiveSection(sections[i]);
        break;
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [handleScroll]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Check if click is outside any dropdown
      const isOutside = Object.values(dropdownRefs.current).every(ref => 
        ref && !ref.contains(event.target)
      );
      
      if (isOutside) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const navbarHeight = navbarRef.current?.offsetHeight || 80;
      const targetPosition = el.offsetTop - navbarHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth"
      });
      
      setActiveSection(id);
      
      // Close all menus
      setIsMenuOpen(false);
      setOpenDropdown(null);
    }
  };

  const navigateToPage = (path) => {
    console.log(`Navigate to: ${path}`);
    setIsMenuOpen(false);
    setOpenDropdown(null);
  };

  const toggleDropdown = (dropdownName) => {
    setOpenDropdown(openDropdown === dropdownName ? null : dropdownName);
  };

  // Enhanced Dropdown Component with click to open
  const DesktopDropdown = ({ 
    name,
    items, 
    label, 
    icon: Icon,
    width = "w-64",
    hasBadges = false
  }) => {
    const isOpen = openDropdown === name;

    return (
      <div 
        className="relative"
        ref={el => dropdownRefs.current[name] = el}
      >
        <button
          type="button"
          onClick={() => toggleDropdown(name)}
          className={`flex items-center gap-2 px-4 py-3 rounded-lg transition-all duration-300 text-sm md:text-base font-medium group ${
            isOpen
              ? "text-blue-600 dark:text-blue-400 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/20"
              : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/10"
          }`}
        >
          {Icon && <Icon size={16} className="transition-transform group-hover:scale-110" />}
          <span className="whitespace-nowrap">{label}</span>
          <ChevronDown
            size={14}
            className={`transition-all duration-300 ${isOpen ? "rotate-180" : ""}`}
          />
        </button>

        {/* Dropdown Container with smooth animation */}
        <div
          className={`absolute top-full left-1/2 transform -translate-x-1/2 mt-2 ${width} bg-white dark:bg-[#000F24] backdrop-blur-xl border border-gray-200 dark:border-gray-800 shadow-2xl rounded-2xl overflow-hidden z-50 transition-all duration-300 ease-out ${
            isOpen
              ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
              : "opacity-0 -translate-y-2 scale-95 pointer-events-none"
          }`}
          style={{
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 50px rgba(59, 130, 246, 0.15)'
          }}
        >
          {/* Dropdown header with close button */}
          <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500">
                <Icon size={18} className="text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white">{label}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Explore our offerings</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpenDropdown(null)}
              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
              aria-label="Close dropdown"
            >
              <XCircle size={18} className="text-gray-500 dark:text-gray-400" />
            </button>
          </div>

          {/* Dropdown items */}
          <div className="p-2 max-h-[400px] overflow-y-auto">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                style={{
                  animationDelay: `${idx * 50}ms`,
                  animationFillMode: 'forwards'
                }}
                className={`w-full text-left p-4 rounded-xl transition-all duration-300 flex items-start gap-3 group/item mb-1 last:mb-0 animate-fadeIn ${
                  activeSection === item.id
                    ? "bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 border border-blue-200 dark:border-blue-800"
                    : "hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 dark:hover:from-gray-800 dark:hover:to-gray-900 border border-transparent"
                }`}
              >
                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${item.color || 'from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900'} group-hover/item:scale-110 transition-all duration-300`}>
                  <item.icon size={18} className={`${item.iconColor || 'text-gray-700 dark:text-gray-300'}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-gray-900 dark:text-white truncate">
                      {item.label}
                    </span>
                    {item.badge && hasBadges && (
                      <span className={`text-[10px] px-2 py-1 rounded-full ${item.badgeColor || 'bg-gradient-to-r from-blue-500 to-purple-500'} text-white font-bold whitespace-nowrap`}>
                        {item.badge}
                      </span>
                    )}
                  </div>
                  {item.desc && (
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 line-clamp-2">
                      {item.desc}
                    </p>
                  )}
                  {item.price && (
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-lg font-bold text-gray-900 dark:text-white">
                        {item.price}
                      </span>
                      <span className="text-xs text-gray-500">/month</span>
                      {item.savings && (
                        <span className="text-xs px-1.5 py-0.5 rounded bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
                          Save {item.savings}
                        </span>
                      )}
                    </div>
                  )}
                  {item.features && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {item.features.slice(0, 2).map((feature, i) => (
                        <span key={i} className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                          {feature}
                        </span>
                      ))}
                    </div>
                  )}
                  {item.external && (
                    <div className="flex items-center gap-1 mt-2 text-xs text-blue-600 dark:text-blue-400">
                      <ExternalLink size={10} />
                      <span>Open in new tab</span>
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Dropdown footer */}
          {hasBadges && (
            <div className="p-3 border-t border-gray-100 dark:border-gray-800 bg-gradient-to-r from-blue-50/50 to-purple-50/50 dark:from-blue-900/10 dark:to-purple-900/10">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-600 dark:text-gray-400">All plans include:</span>
                <div className="flex items-center gap-1">
                  <CheckCircle size={10} className="text-green-500" />
                  <span className="text-green-600 dark:text-green-400">Free trial</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Mobile Dropdown Component
  const MobileDropdown = ({ 
    name,
    label, 
    items,
    icon: Icon,
    gradient
  }) => {
    const isOpen = openDropdown === name;

    return (
      <div className="mb-3 last:mb-0">
        <button
          type="button"
          onClick={() => toggleDropdown(name)}
          className={`w-full text-left p-4 rounded-xl bg-gradient-to-r ${gradient} flex items-center justify-between transition-all duration-300 ${
            isOpen ? 'rounded-b-none' : ''
          }`}
        >
          <div className="flex items-center gap-3">
            <Icon size={20} className="text-gray-700 dark:text-gray-300" />
            <span className="font-bold text-gray-900 dark:text-white">{label}</span>
          </div>
          <ChevronDown
            size={18}
            className={`transition-all duration-300 ${isOpen ? "rotate-180" : ""}`}
          />
        </button>
        
        <div
          className={`overflow-hidden transition-all duration-300 ease-out ${
            isOpen 
              ? "max-h-[500px] opacity-100" 
              : "max-h-0 opacity-0"
          }`}
        >
          <div className="p-3 bg-gray-50/50 dark:bg-gray-900/50 rounded-b-xl border-t border-gray-100 dark:border-gray-800">
            <div className="space-y-2">
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left p-3 rounded-lg transition-all duration-300 flex items-center gap-3 ${
                    activeSection === item.id
                      ? "bg-gradient-to-r from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/30"
                      : "hover:bg-white dark:hover:bg-gray-800"
                  }`}
                >
                  <div className={`p-2 rounded-lg bg-gradient-to-br ${item.color || 'from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800'}`}>
                    <item.icon size={16} className="text-gray-700 dark:text-gray-300" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-900 dark:text-white">{item.label}</div>
                    {item.desc && (
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{item.desc}</div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // All menu items
  const featuresDropdownItems = [
    { 
      id: "features", 
      label: "Smart POS", 
      icon: ShoppingCart, 
      color: "from-blue-500 to-cyan-500",
      desc: "Advanced point of sale system with real-time analytics",
      iconColor: "text-white"
    },
    { 
      id: "features", 
      label: "Inventory Pro", 
      icon: Package, 
      color: "from-purple-500 to-pink-500",
      desc: "Real-time stock tracking and automated reordering",
      iconColor: "text-white"
    },
    { 
      id: "features", 
      label: "CRM Suite", 
      icon: Users, 
      color: "from-green-500 to-emerald-500",
      desc: "Complete customer relationship management",
      iconColor: "text-white"
    },
    { 
      id: "features", 
      label: "Advanced Analytics", 
      icon: BarChart3, 
      color: "from-orange-500 to-red-500",
      desc: "Business intelligence and predictive insights",
      iconColor: "text-white"
    },
  ];

  const platformDropdownItems = [
    { 
      id: "platform", 
      label: "Web Platform", 
      icon: Globe, 
      desc: "Access from any modern browser",
      features: ["Chrome", "Firefox", "Safari", "Edge"],
      external: true
    },
    { 
      id: "platform", 
      label: "Mobile Apps", 
      icon: Smartphone, 
      desc: "iOS & Android native applications",
      features: ["iOS 14+", "Android 10+", "Offline Mode"]
    },
    { 
      id: "platform", 
      label: "Desktop Version", 
      icon: Monitor, 
      desc: "Windows & macOS desktop applications",
      features: ["Windows 10/11", "macOS 11+", "Auto Updates"]
    },
  ];

  const pricingDropdownItems = [
    { 
      id: "pricing", 
      label: "Starter Plan", 
      icon: Sparkles, 
      price: "Rp 0", 
      badge: "FREE",
      badgeColor: "bg-gradient-to-r from-green-500 to-emerald-500",
      desc: "Perfect for small businesses starting out",
      savings: "100%",
      features: ["Up to 100 transactions", "Basic reports", "Email support"]
    },
    { 
      id: "pricing", 
      label: "Professional", 
      icon: Zap, 
      price: "Rp 99.000", 
      badge: "POPULAR",
      badgeColor: "bg-gradient-to-r from-blue-500 to-purple-500",
      desc: "For growing businesses with advanced needs",
      savings: "30%",
      features: ["Unlimited transactions", "Advanced analytics", "Priority support"]
    },
    { 
      id: "pricing", 
      label: "Enterprise", 
      icon: TrendingUp, 
      price: "Rp 199.000", 
      badge: "PREMIUM",
      badgeColor: "bg-gradient-to-r from-orange-500 to-red-500",
      desc: "For large enterprises with custom requirements",
      savings: "40%",
      features: ["Custom features", "Dedicated manager", "24/7 support"]
    },
  ];

  const solutionsDropdownItems = [
    { 
      id: "solutions", 
      label: "Retail Stores", 
      icon: ShoppingCart, 
      desc: "Complete retail management solution",
      iconColor: "text-blue-600 dark:text-blue-400"
    },
    { 
      id: "solutions", 
      label: "Restaurants & Cafes", 
      icon: Package, 
      desc: "Food & beverage management system",
      iconColor: "text-red-600 dark:text-red-400"
    },
    { 
      id: "solutions", 
      label: "Service Business", 
      icon: Settings, 
      desc: "Service industry specialized solutions",
      iconColor: "text-green-600 dark:text-green-400"
    },
    { 
      id: "solutions", 
      label: "E-commerce", 
      icon: Globe, 
      desc: "Online store integration and management",
      iconColor: "text-purple-600 dark:text-purple-400"
    },
  ];

  const resourcesDropdownItems = [
    { 
      id: "demo", 
      label: "Live Demo", 
      icon: PlayCircle, 
      desc: "Interactive product tour and demo",
      iconColor: "text-blue-600 dark:text-blue-400",
      external: true
    },
    { 
      id: "how-it-works", 
      label: "How It Works", 
      icon: FileText, 
      desc: "Step-by-step implementation guide",
      iconColor: "text-green-600 dark:text-green-400"
    },
    { 
      id: "testimonials", 
      label: "Case Studies", 
      icon: Star, 
      desc: "Success stories from our customers",
      iconColor: "text-yellow-600 dark:text-yellow-400"
    },
    { 
      id: "faq", 
      label: "FAQ Center", 
      icon: HelpCircle, 
      desc: "Frequently asked questions & answers",
      iconColor: "text-purple-600 dark:text-purple-400"
    },
    { 
      id: "contact", 
      label: "Contact Sales", 
      icon: MessageSquare, 
      desc: "Get personalized demo from our team",
      iconColor: "text-red-600 dark:text-red-400"
    },
  ];

  // CTA Buttons
  const CTAButtons = ({ isMobile = false }) => (
    <div className={`flex ${isMobile ? 'flex-col space-y-3 w-full' : 'items-center space-x-3'}`}>
      <button
        type="button"
        onClick={() => navigateToPage("/login")}
        className={`relative overflow-hidden group ${
          isMobile ? 'w-full py-3' : 'px-5 py-2.5'
        } text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 font-medium`}
      >
        <span className="relative z-10 flex items-center gap-2">
          <span>Sign In</span>
          <ChevronDown size={14} className="group-hover:translate-x-1 transition-transform" />
        </span>
        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-300" />
      </button>
      
      <button
        type="button"
        onClick={() => scrollToSection("pricing")}
        className={`relative overflow-hidden group ${
          isMobile ? 'w-full py-3.5' : 'px-6 py-3'
        } bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300`}
      >
        <span className="relative z-10 flex items-center justify-center gap-2">
          <Zap size={18} className="group-hover:animate-pulse" />
          <span>Start</span>
        </span>
        <span className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
        <span className="absolute -inset-1 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 rounded-xl blur opacity-0 group-hover:opacity-70 transition-opacity duration-500 -z-10" />
      </button>
    </div>
  );

  return (
    <>
      {/* Add CSS animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>

      <nav
        ref={navbarRef}
        className={`fixed mb-45 w-full z-50 transition-all duration-500 ${
          isScrolled 
            ? "bg-white dark:bg-[#000F24] backdrop-blur-xl shadow-2xl shadow-gray-200/50 dark:shadow-black/30 py-2 border-b border-gray-100 dark:border-gray-800" 
            : "bg-white dark:bg-[#000F24] py-4"
        }`}
        style={{
          backgroundColor: theme === 'light' ? '#FFFFFF' : '#000F24'
        }}
      >
        {/* Animated gradient border */}
        <div className={`absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent transition-opacity duration-700 ${
          isScrolled ? 'opacity-100' : 'opacity-0'
        }`} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <button
              type="button"
              onClick={() => scrollToSection("home")}
              className="group relative flex items-center"
            >
              <div className="relative h-10 md:h-12 w-36 md:w-40">
                <img 
                  src={HokapexLogo}
                  alt="Hokapex - Business Management Platform" 
                  loading="lazy"
                  className={`absolute top-0 left-0 h-full w-auto object-contain transition-all duration-700 ease-out group-hover:scale-110 ${
                    theme === 'light' ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <img 
                  src={HokapexLogoDark}
                  alt="Hokapex - Business Management Platform" 
                  loading="lazy"
                  className={`absolute top-0 left-0 h-full w-auto object-contain transition-all duration-700 ease-out group-hover:scale-110 ${
                    theme === 'dark' ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </div>
              
              {/* Badge */}
              <div className="ml-2 px-2.5 py-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-bold rounded-full">
                <span className="flex items-center gap-1">
                  <Sparkles size={8} />
                  PRO
                </span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              <DesktopDropdown
                name="features"
                items={featuresDropdownItems}
                label="Features"
                icon={ShoppingCart}
                width="w-72"
              />
              
              <DesktopDropdown
                name="solutions"
                items={solutionsDropdownItems}
                label="Solutions"
                icon={Settings}
                width="w-64"
              />
              
              <DesktopDropdown
                name="platform"
                items={platformDropdownItems}
                label="Platform"
                icon={Globe}
                width="w-64"
              />
              
              <DesktopDropdown
                name="pricing"
                items={pricingDropdownItems}
                label="Pricing"
                icon={CreditCard}
                width="w-72"
                hasBadges={true}
              />
              
              <DesktopDropdown
                name="resources"
                items={resourcesDropdownItems}
                label="Resources"
                icon={FileText}
                width="w-64"
              />

              {/* Divider */}
              <div className="h-8 w-px bg-gradient-to-b from-transparent via-gray-300 dark:via-gray-700 to-transparent mx-2" />

              {/* Theme Toggle */}
              <button
                type="button"
                onClick={toggleTheme}
                className="p-2.5 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300"
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              >
                {theme === 'light' ? (
                  <Moon size={18} />
                ) : (
                  <Sun size={18} className="text-yellow-400" />
                )}
              </button>

              {/* CTA Buttons */}
              <div className="ml-2">
                <CTAButtons />
              </div>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="flex items-center lg:hidden space-x-3">
              {/* Theme Toggle - Mobile */}
              <button
                type="button"
                onClick={toggleTheme}
                className="p-2.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              >
                {theme === 'light' ? (
                  <Moon size={20} />
                ) : (
                  <Sun size={20} className="text-yellow-400" />
                )}
              </button>
              
              
              
              {/* Mobile Menu Button */}
              <button
                type="button"
                className="p-2.5 text-gray-700 dark:text-gray-300"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <div
            className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
              isMenuOpen 
                ? "max-h-[90vh] opacity-100 mt-4 pb-4" 
                : "max-h-0 opacity-0"
            }`}
          >
            <div className="bg-white dark:bg-[#000F24] rounded-2xl shadow-2xl p-4 border border-gray-200 dark:border-gray-800">
              {/* Mobile dropdowns */}
              <MobileDropdown
                name="mobile-features"
                label="Features"
                icon={ShoppingCart}
                items={featuresDropdownItems}
                gradient="from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20"
              />
              
              <MobileDropdown
                name="mobile-solutions"
                label="Solutions"
                icon={Settings}
                items={solutionsDropdownItems}
                gradient="from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20"
              />
              
              <MobileDropdown
                name="mobile-platform"
                label="Platform"
                icon={Globe}
                items={platformDropdownItems}
                gradient="from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20"
              />
              
              <MobileDropdown
                name="mobile-pricing"
                label="Pricing"
                icon={CreditCard}
                items={pricingDropdownItems}
                gradient="from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20"
              />
              
              <MobileDropdown
                name="mobile-resources"
                label="Resources"
                icon={FileText}
                items={resourcesDropdownItems}
                gradient="from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20"
              />

              {/* Mobile CTA Buttons */}
              <div className="border-t border-gray-200 dark:border-gray-800 pt-4 mt-4">
                <CTAButtons isMobile={true} />
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}