// src/landing/ui/Pricing.jsx - ENHANCED WITH AOS & IMPROVED CONTENT
import React, { useState, useEffect } from 'react';
import { 
  Check, 
  Star, 
  Zap, 
  Shield, 
  Users, 
  BarChart, 
  Cloud, 
  Globe, 
  Lock, 
  Clock, 
  Download,
  Sparkles,
  TrendingUp,
  Award,
  Headphones,
  Cpu,
  Database,
  FileText,
  Smartphone,
  Monitor,
  Server,
  Code,
  Target,
  Rocket,
  ArrowRight,
  Store,
  CreditCard,
  QrCode,
  Package,
  TrendingDown,
  DatabaseBackup,
  Users2,
  Building,
  Calendar,
  ShieldCheck,
  Zap as ZapIcon,
  Briefcase,
  FileCheck,
  ArrowUpRight,
  HelpCircle,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useInView } from 'react-intersection-observer';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function Pricing() {
  const { theme } = useTheme();
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [hoveredPlan, setHoveredPlan] = useState(null);
  const [activeFeature, setActiveFeature] = useState('All');
  const [currency, setCurrency] = useState('IDR');
  const [expandedFAQ, setExpandedFAQ] = useState(null);
  
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      mirror: false,
      offset: 100,
      disable: window.innerWidth < 768,
    });
  }, []);

  const planCategories = [
    { 
      id: 'starter', 
      name: 'Starter Plan', 
      icon: Rocket,
      description: 'Untuk bisnis yang baru mulai',
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      id: 'professional', 
      name: 'Professional Plan', 
      icon: Zap,
      description: 'Solusi paling populer untuk UKM',
      color: 'from-purple-500 to-pink-500'
    },
    { 
      id: 'enterprise', 
      name: 'Enterprise Plan', 
      icon: Building,
      description: 'Untuk kebutuhan bisnis kompleks',
      color: 'from-emerald-500 to-green-500'
    },
  ];

  const plans = [
    {
      id: 'free',
      category: 'starter',
      name: 'Gratis',
      tagline: 'Mulai tanpa biaya, cocok untuk uji coba',
      icon: Store,
      price: {
        monthly: 'Rp 0',
        yearly: 'Rp 0',
        monthlyValue: 0,
        yearlyValue: 0,
      },
      savings: 'Selamanya gratis',
      popular: false,
      recommended: false,
      color: 'from-blue-500 to-cyan-500',
      badge: null,
      features: [
        { id: 'f1', text: '100 transaksi/bulan', included: true, icon: CreditCard },
        { id: 'f2', text: '1 akun pengguna', included: true, icon: Users },
        { id: 'f3', text: 'Laporan dasar', included: true, icon: BarChart },
        { id: 'f4', text: 'Dukungan email', included: true, icon: Headphones },
        { id: 'f5', text: 'Akses komunitas', included: true, icon: Users2 },
        { id: 'f6', text: 'Aplikasi mobile', included: true, icon: Smartphone },
        { id: 'f7', text: 'Penyimpanan 1GB', included: true, icon: Cloud },
        { id: 'f8', text: 'Akses API', included: false, icon: Code },
        { id: 'f9', text: 'Analitik lanjutan', included: false, icon: TrendingUp },
        { id: 'f10', text: 'Branding kustom', included: false, icon: Award },
        { id: 'f11', text: 'Dukungan prioritas', included: false, icon: ShieldCheck },
        { id: 'f12', text: 'Kolaborasi tim', included: false, icon: Users },
      ],
      highlights: [
        'Tanpa kartu kredit',
        'Coba semua fitur dasar',
        'Upgrade kapan saja',
        'Tidak ada kontrak'
      ],
      limitations: [
        'Maksimal 100 transaksi per bulan',
        '1 pengguna saja',
        'Laporan terbatas'
      ],
      cta: {
        text: 'Mulai Gratis Sekarang',
        variant: 'outline',
      },
      bestFor: 'Bisnis mikro, freelancer, atau uji coba sistem'
    },
    {
      id: 'pro',
      category: 'professional',
      name: 'Professional',
      tagline: 'Solusi lengkap untuk UKM berkembang',
      icon: Briefcase,
      price: {
        monthly: 'Rp 99.000',
        yearly: 'Rp 949.000',
        monthlyValue: 99000,
        yearlyValue: 949000,
      },
      savings: 'Hemat Rp 239.000/tahun',
      popular: true,
      recommended: true,
      color: 'from-purple-500 to-pink-500',
      badge: 'Paling Populer',
      features: [
        { id: 'p1', text: 'Transaksi unlimited', included: true, icon: CreditCard },
        { id: 'p2', text: 'Hingga 5 akun pengguna', included: true, icon: Users },
        { id: 'p3', text: 'Laporan lengkap', included: true, icon: FileText },
        { id: 'p4', text: 'Dukungan prioritas', included: true, icon: ShieldCheck },
        { id: 'p5', text: 'Komunitas premium', included: true, icon: Users2 },
        { id: 'p6', text: 'Mobile & desktop apps', included: true, icon: Monitor },
        { id: 'p7', text: 'Penyimpanan 50GB', included: true, icon: DatabaseBackup },
        { id: 'p8', text: 'Akses API lengkap', included: true, icon: Code },
        { id: 'p9', text: 'Analitik cerdas', included: true, icon: TrendingUp },
        { id: 'p10', text: 'Branding kustom', included: false, icon: Award },
        { id: 'p11', text: 'Dukungan 24/7 via telepon', included: false, icon: Headphones },
        { id: 'p12', text: 'Kolaborasi tim unlimited', included: true, icon: Users },
      ],
      highlights: [
        'Transaksi unlimited',
        'Cocok untuk UKM berkembang',
        'Fitur lengkap tanpa batasan',
        'Integrasi payment gateway'
      ],
      limitations: [
        'Maksimal 5 pengguna',
        'Branding default Hokapex',
        'Support 8am-8pm WIB'
      ],
      cta: {
        text: 'Mulai Trial 14 Hari',
        variant: 'primary',
      },
      bestFor: 'UKM, toko retail, restoran, dan bisnis berkembang'
    },
    {
      id: 'business',
      category: 'enterprise',
      name: 'Enterprise',
      tagline: 'Solusi enterprise untuk bisnis besar',
      icon: Building,
      price: {
        monthly: 'Rp 199.000',
        yearly: 'Rp 1.899.000',
        monthlyValue: 199000,
        yearlyValue: 1899000,
      },
      savings: 'Hemat Rp 489.000/tahun',
      popular: false,
      recommended: false,
      color: 'from-emerald-500 to-green-500',
      badge: 'Nilai Terbaik',
      features: [
        { id: 'e1', text: 'Transaksi unlimited', included: true, icon: CreditCard },
        { id: 'e2', text: 'Akun pengguna unlimited', included: true, icon: Users },
        { id: 'e3', text: 'Laporan enterprise', included: true, icon: FileCheck },
        { id: 'e4', text: 'Dukungan 24/7 prioritas', included: true, icon: ShieldCheck },
        { id: 'e5', text: 'Komunitas VIP', included: true, icon: Users2 },
        { id: 'e6', text: 'Semua platform', included: true, icon: Monitor },
        { id: 'e7', text: 'Penyimpanan unlimited', included: true, icon: DatabaseBackup },
        { id: 'e8', text: 'API & Webhook lengkap', included: true, icon: Code },
        { id: 'e9', text: 'Analitik AI + prediksi', included: true, icon: TrendingUp },
        { id: 'e10', text: 'Branding kustom lengkap', included: true, icon: Award },
        { id: 'e11', text: 'Manajer akun dedicated', included: true, icon: Headphones },
        { id: 'e12', text: 'Kolaborasi tim enterprise', included: true, icon: Users },
      ],
      highlights: [
        'Multi-lokasi & cabang',
        'Integrasi sistem pihak ketiga',
        'Branding kustom lengkap',
        'Manajer akun personal'
      ],
      limitations: [
        'Harga mulai untuk 10 pengguna',
        'Setup khusus diperlukan',
        'Kontrak tahunan disarankan'
      ],
      cta: {
        text: 'Hubungi Sales',
        variant: 'secondary',
      },
      bestFor: 'Korporasi, franchise, retail chain, dan bisnis multi-cabang'
    },
  ];

  const currencies = [
    { id: 'idr', code: 'IDR', symbol: 'Rp', name: 'Rupiah Indonesia' },
    { id: 'usd', code: 'USD', symbol: '$', name: 'Dolar AS', conversion: 15000 },
    { id: 'eur', code: 'EUR', symbol: '€', name: 'Euro', conversion: 16000 },
    { id: 'sgd', code: 'SGD', symbol: 'S$', name: 'Dolar Singapura', conversion: 11000 },
  ];

  const testimonials = [
    {
      id: 't1',
      name: 'Ahmad Fauzi',
      role: 'Pemilik, Warung Fauzi',
      content: 'Paket Gratis sempurna untuk mulai digitalisasi warung saya. Sekarang sudah upgrade ke Pro!',
      avatar: 'AF',
      rating: 5,
      plan: 'Starter',
      industry: 'Retail'
    },
    {
      id: 't2',
      name: 'Lisa Wijaya',
      role: 'Manager, Café Sejahtera',
      content: 'Professional Plan membantu kami mengelola 3 cabang dengan sistem terpadu. Hemat waktu 10 jam/minggu!',
      avatar: 'LW',
      rating: 5,
      plan: 'Professional',
      industry: 'F&B'
    },
    {
      id: 't3',
      name: 'Budi Santoso',
      role: 'Direktur, RetailCorp Group',
      content: 'Enterprise Plan menyelesaikan masalah integrasi dengan ERP kami. Support 24/7 sangat membantu!',
      avatar: 'BS',
      rating: 5,
      plan: 'Enterprise',
      industry: 'Retail Chain'
    },
  ];

  const faqs = [
    {
      id: 'faq1',
      question: 'Apakah ada biaya setup atau biaya tersembunyi?',
      answer: 'Tidak ada biaya setup atau biaya tersembunyi sama sekali. Anda hanya membayar sesuai paket yang dipilih. Upgrade/downgrade juga gratis.',
    },
    {
      id: 'faq2',
      question: 'Apakah ada kontrak jangka panjang?',
      answer: 'Tidak ada kontrak jangka panjang. Semua paket bersifat bulanan/tahunan dan bisa dibatalkan kapan saja tanpa penalty.',
    },
    {
      id: 'faq3',
      question: 'Metode pembayaran apa saja yang diterima?',
      answer: 'Kami menerima semua kartu kredit utama, transfer bank, GoPay, OVO, DANA, LinkAja, dan QRIS.',
    },
    {
      id: 'faq4',
      question: 'Bisakah saya upgrade atau downgrade kapan saja?',
      answer: 'Ya! Anda bisa upgrade atau downgrade kapan saja. Perubahan akan berlaku di siklus tagihan berikutnya.',
    },
    {
      id: 'faq5',
      question: 'Apakah ada diskon untuk organisasi non-profit?',
      answer: 'Ya! Kami memberikan diskon 50% untuk organisasi non-profit yang terdaftar. Hubungi tim sales kami.',
    },
    {
      id: 'faq6',
      question: 'Bagaimana jika bisnis saya memiliki kebutuhan khusus?',
      answer: 'Tim Enterprise kami siap membantu customisasi solusi. Kontak kami untuk konsultasi gratis.',
    },
  ];

  const stats = [
    { id: 'stat1', value: '10.000+', label: 'Bisnis Aktif', icon: Store, description: 'Di seluruh Indonesia' },
    { id: 'stat2', value: '99,9%', label: 'Uptime SLA', icon: Server, description: 'Garansi waktu aktif' },
    { id: 'stat3', value: '24/7', label: 'Support', icon: Headphones, description: 'Dukungan tersedia' },
    { id: 'stat4', value: '98%', label: 'Kepuasan Pelanggan', icon: Star, description: 'Rating 4.8/5.0' },
  ];

  const convertPrice = (priceIdr) => {
    if (currency === 'IDR') return priceIdr;
    const currencyData = currencies.find(c => c.code === currency);
    const converted = Math.round(priceIdr / currencyData.conversion);
    return `${currencyData.symbol}${converted.toLocaleString()}`;
  };

  const toggleFAQ = (id) => {
    setExpandedFAQ(expandedFAQ === id ? null : id);
  };

  return (
    <section 
      id="pricing" 
      ref={ref}
      className="relative py-24 overflow-hidden"
      style={{
        background: theme === 'dark' 
          ? 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)'
          : 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
      }}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-3xl" />
        <div className="absolute top-3/4 left-1/2 w-96 h-96 bg-gradient-to-br from-emerald-500/10 to-green-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(to right, ${theme === 'dark' ? '#64748b' : '#94a3b8'} 1px, transparent 1px),
                             linear-gradient(to bottom, ${theme === 'dark' ? '#64748b' : '#94a3b8'} 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16 md:mb-20" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-200/30 dark:border-blue-700/30">
            <Sparkles className="w-4 h-4 text-blue-500" />
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              HARGA JELAS & TRANSPARAN
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 bg-[length:200%_auto] animate-gradient">
              Mulai Sesuai Kebutuhan
            </span>
            <br />
            <span className="text-2xl md:text-3xl lg:text-4xl text-gray-800 dark:text-gray-100 font-normal">
              Tanpa Biaya Tersembunyi, Tanpa Kontrak
            </span>
          </h2>

          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Harga sederhana yang tumbuh bersama bisnis Anda. 
            <span className="font-semibold text-blue-600 dark:text-blue-400"> Upgrade/downgrade kapan saja</span>, 
            <span className="font-semibold text-purple-600 dark:text-purple-400"> tanpa penalty</span>.
          </p>

          {/* Plan Category Selector */}
          <div className="flex flex-wrap justify-center gap-3 mb-8" data-aos="fade-up" data-aos-delay="100">
            {planCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveFeature(category.name)}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                  activeFeature === category.name
                    ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                    : 'bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50'
                }`}
              >
                <category.icon className="w-4 h-4" />
                <span>{category.name}</span>
              </button>
            ))}
          </div>

          {/* Stats Bar */}
          <div className="flex flex-wrap justify-center gap-6 mb-10" data-aos="fade-up" data-aos-delay="200">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div 
                  key={stat.id}
                  className="flex flex-col items-center text-center px-5 py-4 rounded-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 min-w-[160px] hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 mb-3">
                    <Icon className="w-6 h-6 text-blue-500 dark:text-blue-400" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</div>
                  <div className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">{stat.label}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{stat.description}</div>
                </div>
              );
            })}
          </div>

          {/* Currency Selector */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8" data-aos="fade-up" data-aos-delay="300">
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-gray-500" />
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Pilih Mata Uang:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {currencies.map((curr) => (
                <button
                  key={curr.id}
                  onClick={() => setCurrency(curr.code)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                    currency === curr.code
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md'
                      : 'bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50'
                  }`}
                >
                  <span>{curr.code}</span>
                  <span className="text-xs opacity-75">{curr.symbol}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Billing Toggle */}
        <div className="flex flex-col items-center mb-12" data-aos="fade-up" data-aos-delay="400">
          <div className="inline-flex items-center bg-gray-100 dark:bg-gray-800 p-1 rounded-xl mb-4">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-8 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                billingCycle === 'monthly'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <Calendar className="w-4 h-4" />
              Bulanan
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-8 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                billingCycle === 'yearly'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <TrendingDown className="w-4 h-4" />
              Tahunan
              <span className="ml-2 px-2 py-1 bg-gradient-to-r from-emerald-500 to-green-500 text-white text-xs rounded-full">
                Hemat 20%
              </span>
            </button>
          </div>
          
          <div className="text-center" data-aos="fade-up" data-aos-delay="500">
            <div className="flex items-center justify-center gap-3 text-sm text-gray-600 dark:text-gray-400 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm px-4 py-3 rounded-xl border border-gray-200/50 dark:border-gray-700/50">
              <Clock className="w-5 h-5 text-blue-500" />
              <span>Semua paket berbayar termasuk <span className="font-semibold text-blue-600 dark:text-blue-400">trial 14 hari gratis</span>. Tanpa kartu kredit.</span>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-10 mb-20">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            const displayedPrice = billingCycle === 'monthly' 
              ? convertPrice(plan.price.monthlyValue)
              : convertPrice(plan.price.yearlyValue);
            
            const isHovered = hoveredPlan === plan.id;
            const isPopular = plan.popular;
            
            return (
              <div
                key={plan.id}
                className="relative"
                onMouseEnter={() => setHoveredPlan(plan.id)}
                onMouseLeave={() => setHoveredPlan(null)}
                data-aos="zoom-in"
                data-aos-delay={index * 200}
                data-aos-duration="800"
              >
                {/* Glow effect for popular plan */}
                {isPopular && (
                  <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 rounded-3xl blur opacity-30 animate-gradient-border" />
                )}
                
                <div className={`
                  relative bg-gradient-to-b from-white/95 to-gray-50/95 dark:from-gray-900/95 dark:to-gray-800/95 backdrop-blur-md
                  rounded-3xl border-2 transition-all duration-500 overflow-hidden
                  ${isPopular 
                    ? 'border-purple-400/50 dark:border-purple-500/50 shadow-2xl shadow-purple-500/20 scale-105' 
                    : 'border-gray-200/50 dark:border-gray-700/50 hover:border-blue-300/50 dark:hover:border-blue-700/50'
                  }
                  hover:shadow-xl
                  ${isHovered ? 'transform -translate-y-3' : ''}
                `}>
                  {/* Plan header with gradient */}
                  <div className={`relative p-6 md:p-8 bg-gradient-to-r ${plan.color}/10`}>
                    {plan.badge && (
                      <div className={`absolute top-4 right-4 px-4 py-2 rounded-full bg-gradient-to-r ${plan.color} text-white text-xs font-semibold shadow-lg transform rotate-3`}>
                        {plan.badge}
                      </div>
                    )}
                    
                    <div className="flex items-start gap-4 mb-6">
                      <div className={`p-4 rounded-2xl bg-gradient-to-br ${plan.color} shadow-lg`}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-1">
                          {plan.name}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                          {plan.tagline}
                        </p>
                      </div>
                    </div>

                    {/* Best For */}
                    <div className="mb-6 p-3 rounded-xl bg-white/50 dark:bg-gray-800/50 border border-gray-200/30 dark:border-gray-700/30">
                      <div className="flex items-center gap-2 text-sm">
                        <Target className="w-4 h-4 text-blue-500" />
                        <span className="font-medium text-gray-700 dark:text-gray-300">Cocok untuk:</span>
                        <span className="text-gray-600 dark:text-gray-400">{plan.bestFor}</span>
                      </div>
                    </div>

                    {/* Price display */}
                    <div className="mb-8">
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
                          {displayedPrice}
                        </span>
                        <span className="text-gray-600 dark:text-gray-400 text-lg">
                          /{billingCycle === 'monthly' ? 'bulan' : 'tahun'}
                        </span>
                      </div>
                      {plan.savings && (
                        <div className="flex items-center gap-2 mt-3">
                          <TrendingDown className="w-5 h-5 text-emerald-500" />
                          <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                            {plan.savings}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* CTA Button */}
                    <button className={`
                      w-full py-4 px-6 rounded-xl font-bold transition-all duration-300
                      flex items-center justify-center gap-3 mb-8 group
                      ${plan.cta.variant === 'primary' 
                        ? `bg-gradient-to-r ${plan.color} text-white hover:shadow-xl hover:scale-[1.02]`
                        : plan.cta.variant === 'secondary'
                        ? 'bg-gradient-to-r from-gray-800 to-gray-900 dark:from-gray-700 dark:to-gray-800 text-white hover:shadow-lg'
                        : 'border-2 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white hover:border-blue-500 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20'
                      }
                    `}>
                      {plan.cta.text}
                      <ArrowRight className={`w-5 h-5 transition-transform ${isHovered ? 'translate-x-2' : ''}`} />
                    </button>

                    {/* Highlights */}
                    <div className="mb-6">
                      <div className="flex items-center gap-2 mb-3">
                        <ZapIcon className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Highlight Fitur:</span>
                      </div>
                      <div className="space-y-2">
                        {plan.highlights.map((highlight, i) => (
                          <div key={`highlight-${i}`} className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                            <span className="text-sm text-gray-600 dark:text-gray-400">{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Feature list */}
                  <div className="p-6 md:p-8">
                    <div className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4 flex items-center gap-2">
                      <Check className="w-4 h-4 text-green-500" />
                      Fitur yang Termasuk:
                    </div>
                    <div className="space-y-3 mb-6">
                      {plan.features.slice(0, 6).map((feature) => {
                        const FeatureIcon = feature.icon;
                        return (
                          <div key={feature.id} className="flex items-center gap-3">
                            <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${
                              feature.included 
                                ? `bg-gradient-to-br ${plan.color}/20 text-blue-600 dark:text-blue-400` 
                                : 'bg-gray-100 dark:bg-gray-800 text-gray-400'
                            }`}>
                              {feature.included ? (
                                <FeatureIcon className="w-3 h-3" />
                              ) : (
                                <span className="text-xs">-</span>
                              )}
                            </div>
                            <span className={`text-sm flex-1 ${
                              feature.included 
                                ? 'text-gray-700 dark:text-gray-300' 
                                : 'text-gray-400 dark:text-gray-500 line-through'
                            }`}>
                              {feature.text}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* View all features toggle */}
                    <div className="border-t border-gray-200/50 dark:border-gray-700/50 pt-6">
                      <button className="w-full py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center justify-center gap-2">
                        Lihat semua fitur
                        <ChevronDown className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Key Differentiators */}
        <div className="mb-16" data-aos="fade-up">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Mengapa Memilih Hokapex?
            </h3>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Perbedaan yang membuat kami menjadi pilihan utama
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                id: 'diff1',
                icon: Lock,
                title: 'Tidak Ada Biaya Tersembunyi',
                description: 'Harga yang Anda lihat adalah harga yang Anda bayar'
              },
              {
                id: 'diff2',
                icon: Calendar,
                title: 'Tanpa Kontrak Jangka Panjang',
                description: 'Bebas berhenti kapan saja tanpa penalty'
              },
              {
                id: 'diff3',
                icon: ArrowUpRight,
                title: 'Upgrade/Downgrade Fleksibel',
                description: 'Sesuaikan paket sesuai perkembangan bisnis'
              },
              {
                id: 'diff4',
                icon: Rocket,
                title: 'Setup Instant',
                description: 'Mulai dalam 5 menit tanpa instalasi kompleks'
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div 
                  key={item.id}
                  className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50 hover:border-blue-300/50 dark:hover:border-blue-700/50 transition-all duration-300 hover:-translate-y-1"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 inline-block mb-4">
                    <Icon className="w-6 h-6 text-blue-500 dark:text-blue-400" />
                  </div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-16" data-aos="fade-up">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Kisah Sukses Pelanggan
            </h3>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Lihat bagaimana bisnis seperti Anda berkembang dengan Hokapex
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                data-aos="zoom-in"
                data-aos-delay={index * 150}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-lg">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={`${testimonial.id}-star-${i}`}
                        className={`w-4 h-4 ${
                          i < testimonial.rating
                            ? 'text-yellow-500 fill-yellow-500'
                            : 'text-gray-300 dark:text-gray-600'
                        }`}
                      />
                    ))}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    testimonial.plan === 'Starter' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                    testimonial.plan === 'Professional' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' :
                    'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                  }`}>
                    {testimonial.plan} Plan
                  </span>
                </div>
                
                <p className="text-gray-700 dark:text-gray-300 mb-4 italic">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  <Store className="w-4 h-4" />
                  <span>{testimonial.industry}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-16" data-aos="fade-up">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Pertanyaan yang Sering Diajukan
            </h3>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Semua yang perlu Anda ketahui sebelum memulai
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <div 
                key={faq.id}
                className="mb-4 last:mb-0"
                data-aos="fade-up"
                data-aos-delay={index * 50}
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50 hover:border-blue-300/50 dark:hover:border-blue-700/50 transition-all duration-300 text-left flex items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/10 to-purple-500/10">
                      <HelpCircle className="w-5 h-5 text-blue-500 dark:text-blue-400" />
                    </div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {faq.question}
                    </h4>
                  </div>
                  {expandedFAQ === faq.id ? (
                    <ChevronUp className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  )}
                </button>
                {expandedFAQ === faq.id && (
                  <div className="mt-2 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-200/50 dark:border-gray-700/50">
                    <p className="text-gray-600 dark:text-gray-300">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA Section */}
        <div 
          className="relative rounded-3xl overflow-hidden" 
          data-aos="zoom-in"
          data-aos-delay="200"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-emerald-500/10" />
          
          <div className="relative p-8 md:p-12 text-center">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-blue-500" />
              <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                PILIHAN TERBAIK UNTUK BISNIS ANDA
              </span>
            </div>

            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Siap Mengubah Cara Anda Berbisnis?
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
              Bergabung dengan ribuan bisnis yang telah mempercayai Hokapex.
              Mulai dengan gratis, upgrade saat bisnis berkembang.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="group px-8 py-4 rounded-xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-3">
                <Rocket className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                Mulai 14 Hari Trial Gratis
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
              </button>
              <button className="px-8 py-4 rounded-xl font-bold bg-white/90 dark:bg-gray-800/90 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 border border-gray-300 dark:border-gray-600 flex items-center justify-center gap-3">
                <Headphones className="w-5 h-5" />
                Konsultasi Gratis
              </button>
            </div>
            
            <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>Tanpa kartu kredit</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>Cancel kapan saja</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>14 hari trial semua paket</span>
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
        
        @keyframes gradient-border {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        .animate-gradient {
          animation: gradient 3s ease infinite;
          background-size: 200% auto;
        }
        
        .animate-gradient-border {
          animation: gradient-border 4s linear infinite;
        }
        
        @media (prefers-reduced-motion: reduce) {
          .animate-gradient,
          .animate-gradient-border,
          .animate-pulse {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}