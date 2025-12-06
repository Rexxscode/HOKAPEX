// src/landing/ui/Platform.jsx (UPGRADED UI WITH AOS & 3D VISUALIZATION)
import React, { useEffect, useRef, useState, useCallback, memo, useMemo } from 'react';
import { 
  Globe, Smartphone, Monitor, Zap, 
  Cloud, Shield, Cpu, Database, 
  Wifi, WifiOff, Download, ArrowRight,
  Sparkles, CheckCircle, Layers,
  Terminal, Command, Cpu as CpuIcon,
  HardDrive, Network,
  RefreshCw, Server, Activity,
  Battery, Clock, Users, Lock,
  Code, Smartphone as Mobile, Laptop,
  BarChart, Settings, FileText,
  ShoppingCart, QrCode, CreditCard,
  Printer, Keyboard, Mouse,
  Maximize2, Minimize2, RotateCw,
  BarChart3, DatabaseBackup, Users2,
  ShieldCheck, TrendingUp, Package,
  DatabaseZap, Cctv
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useInView } from 'react-intersection-observer';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Three.js lazy loading
const loadThreeJS = () => import('three');
const loadOrbitControls = () => import('three/examples/jsm/controls/OrbitControls');

// Utility untuk debounce
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);
  
  return debouncedValue;
};

// Memoized PlatformCard dengan konten yang disesuaikan
const PlatformCard = memo(({ 
  platform, 
  isActive, 
  onMouseEnter,
  onMouseLeave,
  index 
}) => {
  const Icon = platform.icon;
  
  return (
    <div
      className="relative group"
      onMouseEnter={() => onMouseEnter(index)}
      onMouseLeave={onMouseLeave}
      data-aos="fade-up"
      data-aos-delay={index * 100}
      data-aos-duration="800"
    >
      {/* Glow effect */}
      <div className={`
        absolute -inset-0.5 rounded-2xl opacity-0 group-hover:opacity-70 
        transition-opacity duration-500 blur-lg
        ${isActive ? 'opacity-70' : ''}
        ${platform.id === 'web' ? 'bg-gradient-to-r from-blue-500/40 to-cyan-500/40' : ''}
        ${platform.id === 'mobile' ? 'bg-gradient-to-r from-emerald-500/40 to-green-500/40' : ''}
        ${platform.id === 'desktop' ? 'bg-gradient-to-r from-purple-500/40 to-pink-500/40' : ''}
      `} />
      
      <div className={`
        relative bg-gradient-to-br from-white/95 to-gray-50/95 dark:from-gray-900/95 dark:to-gray-800/95 
        backdrop-blur-md rounded-2xl p-6 border transition-all duration-500
        ${isActive 
          ? 'border-blue-400/60 dark:border-blue-500/60 shadow-2xl shadow-blue-500/20 dark:shadow-blue-500/10 scale-[1.02]' 
          : 'border-gray-200/60 dark:border-gray-700/60 hover:border-blue-300/50 dark:hover:border-blue-700/50'
        }
        hover:shadow-xl
      `}>
        {/* Platform Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-start gap-4">
            <div className={`
              relative p-4 rounded-xl bg-gradient-to-br ${platform.color}
              transition-all duration-300 group-hover:scale-110
              ${isActive ? 'scale-110 shadow-lg' : ''}
            `}>
              <Icon className="w-7 h-7 text-white relative z-10" />
              {/* Inner glow */}
              <div className="absolute inset-0 bg-white/30 rounded-xl blur-sm" />
            </div>
            
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {platform.name}
                </h3>
                <div className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors
                  ${isActive 
                    ? platform.id === 'web' ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md' 
                    : platform.id === 'mobile' ? 'bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-md'
                    : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                  }`}>
                  {platform.badge}
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-sm">
                <div className={`w-2 h-2 rounded-full transition-colors ${isActive ? 'bg-green-500 animate-pulse' : 'bg-gray-300'}`} />
                <span className="text-gray-600 dark:text-gray-400 font-medium">
                  {platform.status}
                </span>
              </div>
            </div>
          </div>
          
          {/* Stats */}
          <div className={`
            px-3 py-2 rounded-lg text-xs font-medium transition-all duration-300
            ${isActive 
              ? platform.id === 'web' ? 'bg-gradient-to-r from-blue-600/15 to-cyan-600/15 text-blue-700 dark:text-blue-300 border border-blue-200/50 dark:border-blue-700/50' 
              : platform.id === 'mobile' ? 'bg-gradient-to-r from-emerald-600/15 to-green-600/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200/50 dark:border-emerald-700/50'
              : 'bg-gradient-to-r from-purple-600/15 to-pink-600/15 text-purple-700 dark:text-purple-300 border border-purple-200/50 dark:border-purple-700/50'
              : 'bg-gray-50/80 dark:bg-gray-800/80 text-gray-600 dark:text-gray-400'
            }`}
          >
            <div className="space-y-1">
              {Object.entries(platform.stats).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between gap-3">
                  <span className="capitalize text-gray-500 dark:text-gray-400">{key}:</span>
                  <span className="font-bold">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Description */}
        <p className="text-sm text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
          {platform.description}
        </p>

        {/* Key Features dengan icon sesuai platform */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {platform.features.map((feature, i) => {
            const FeatureIcon = feature.icon;
            return (
              <div 
                key={i}
                className={`
                  relative bg-gradient-to-br from-white/80 to-gray-50/80 
                  dark:from-gray-800/80 dark:to-gray-900/80 
                  rounded-lg p-3 border transition-all duration-300 hover:scale-[1.02]
                  ${isActive ? 'border-blue-100/50 dark:border-blue-800/50' : 'border-gray-100/50 dark:border-gray-700/50'}
                `}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-md transition-colors
                    ${isActive 
                      ? platform.id === 'web' ? 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20 text-blue-600 dark:text-blue-400'
                      : platform.id === 'mobile' ? 'bg-gradient-to-br from-emerald-500/20 to-green-500/20 text-emerald-600 dark:text-emerald-400'
                      : 'bg-gradient-to-br from-purple-500/20 to-pink-500/20 text-purple-600 dark:text-purple-400'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                    }`}
                  >
                    <FeatureIcon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                    {feature.text}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Highlights sesuai konten */}
        <ul className="space-y-3 mb-6">
          {platform.highlights.map((highlight, i) => (
            <li 
              key={i}
              className="flex items-start gap-3 text-sm"
              data-aos="fade-right"
              data-aos-delay={i * 50}
              data-aos-duration="400"
            >
              <div className={`
                flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center
                transition-all duration-300 mt-0.5
                ${isActive 
                  ? platform.id === 'web' ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white scale-110' 
                  : platform.id === 'mobile' ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-white scale-110'
                  : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white scale-110'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-400'
                }`}
              >
                <CheckCircle className={`w-3 h-3 transition-transform ${isActive ? 'scale-110' : ''}`} />
              </div>
              <span className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {highlight}
              </span>
            </li>
          ))}
        </ul>

        {/* Action Button */}
        <div className="relative group">
          <div className={`
            absolute -inset-0.5 rounded-lg blur opacity-0 group-hover:opacity-60
            transition-opacity duration-500
            ${platform.id === 'web' ? 'bg-gradient-to-r from-blue-500 to-cyan-500' : ''}
            ${platform.id === 'mobile' ? 'bg-gradient-to-r from-emerald-500 to-green-500' : ''}
            ${platform.id === 'desktop' ? 'bg-gradient-to-r from-purple-500 to-pink-500' : ''}
          `} />
          
          <button className={`
            relative w-full py-3 rounded-lg font-semibold transition-all duration-300
            bg-gradient-to-r ${platform.color} text-white
            hover:shadow-lg hover:shadow-blue-500/20 dark:hover:shadow-blue-500/10
            transform hover:-translate-y-0.5
            flex items-center justify-center gap-2
            ${isActive ? 'shadow-md' : ''}
          `}>
            <span>{platform.actionText}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
});

PlatformCard.displayName = 'PlatformCard';

const CapabilityItem = memo(({ capability, index, total }) => {
  const Icon = capability.icon;
  const [hovered, setHovered] = useState(false);
  
  return (
    <div 
      className="relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-aos="zoom-in"
      data-aos-delay={index * 50}
      data-aos-duration="600"
    >
      <div className={`
        relative bg-gradient-to-br from-white/90 to-gray-50/90 dark:from-gray-800/90 dark:to-gray-900/90 
        backdrop-blur-sm rounded-xl p-5 border transition-all duration-500
        ${hovered ? 'transform -translate-y-1 border-blue-300/50 dark:border-blue-700/50 shadow-lg' : 'border-gray-200/60 dark:border-gray-700/60'}
        hover:shadow-lg
      `}>
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden rounded-xl">
          {Array.from({ length: 3 }).map((_, i) => (
            <div 
              key={i}
              className="absolute w-1 h-1 bg-blue-400/20 dark:bg-blue-500/20 rounded-full"
              style={{
                top: `${20 + i * 30}%`,
                left: `${10 + i * 40}%`,
                animation: `float ${3 + i}s ease-in-out infinite`,
                animationDelay: `${i * 0.5}s`
              }}
            />
          ))}
        </div>
        
        <div className="relative z-10">
          <div className={`
            inline-flex p-3 rounded-lg mb-4 transition-all duration-300
            ${hovered 
              ? 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20 scale-110 shadow-sm' 
              : 'bg-gradient-to-br from-blue-500/10 to-cyan-500/10'
            }`}
          >
            <Icon className={`w-6 h-6 transition-colors 
              ${hovered ? 'text-blue-600 dark:text-blue-400' : 'text-blue-500 dark:text-blue-400'}`} 
            />
          </div>
          <h4 className="font-bold text-gray-900 dark:text-white mb-2 text-sm">
            {capability.label}
          </h4>
          <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
            {capability.desc}
          </p>
        </div>
      </div>
    </div>
  );
});

CapabilityItem.displayName = 'CapabilityItem';

const NetworkNode = memo(({ type, position, isSyncing, index }) => {
  const icons = {
    web: Globe,
    mobile: Smartphone,
    desktop: Monitor,
    cloud: Cloud,
    server: Server
  };
  
  const Icon = icons[type];
  const colors = {
    web: 'from-blue-500 to-cyan-500',
    mobile: 'from-emerald-500 to-green-500',
    desktop: 'from-purple-500 to-pink-500',
    cloud: 'from-indigo-500 to-blue-500',
    server: 'from-gray-500 to-gray-700'
  };
  
  return (
    <div
      className="absolute transform -translate-x-1/2 -translate-y-1/2"
      style={position}
      data-aos="zoom-in"
      data-aos-delay={index * 150}
    >
      <div className="relative">
        {/* Pulse animation untuk node aktif */}
        {isSyncing && (
          <div className="absolute inset-0 animate-ping bg-gradient-to-br from-blue-500/30 to-cyan-500/30 rounded-full" />
        )}
        
        <div className={`
          relative w-14 h-14 md:w-16 md:h-16 rounded-xl 
          flex items-center justify-center bg-gradient-to-br ${colors[type]}
          shadow-lg transition-all duration-500 hover:scale-110 cursor-pointer
          ${isSyncing ? 'scale-110 shadow-blue-500/30' : ''}
        `}>
          <Icon className="w-7 h-7 md:w-8 md:h-8 text-white" />
          
          {/* Inner glow */}
          <div className="absolute inset-2 bg-white/30 rounded-lg blur-sm" />
        </div>
        
        {/* Platform label */}
        <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
          <span className="text-xs font-medium text-gray-700 dark:text-gray-300 bg-white/80 dark:bg-gray-800/80 
            backdrop-blur-sm px-2 py-1 rounded-full border border-gray-200/50 dark:border-gray-700/50">
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </span>
        </div>
      </div>
    </div>
  );
});

NetworkNode.displayName = 'NetworkNode';

export default function Platform() {
  const { theme } = useTheme();
  const [activePlatform, setActivePlatform] = useState(0);
  const [isSyncing, setIsSyncing] = useState(true);
  const [offlineMode, setOfflineMode] = useState(false);
  const [hoveredPlatform, setHoveredPlatform] = useState(null);
  const [connectionCount, setConnectionCount] = useState(128);
  const [is3DLoaded, setIs3DLoaded] = useState(false);
  const [show3DView, setShow3DView] = useState(true);
  const [time, setTime] = useState(0);
  
  const { ref, inView } = useInView({
    threshold: 0.05,
    triggerOnce: false,
  });
  
  const canvasRef = useRef(null);
  const threeContainerRef = useRef(null);
  const animationRef = useRef(null);
  const lastTimeRef = useRef(0);
  const threeSceneRef = useRef(null);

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

  // Update time for animations
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(prev => prev + 0.016);
    }, 16);
    return () => clearInterval(interval);
  }, []);

  // Debounced values untuk performance
  const debouncedInView = useDebounce(inView, 100);
  const debouncedIsSyncing = useDebounce(isSyncing, 50);

  // Optimasi: Gunakan useMemo untuk data statis dengan konten yang diperbarui
  const platforms = useMemo(() => [
    {
      id: 'web',
      name: 'Web Platform',
      icon: Globe,
      color: 'from-blue-600 via-blue-500 to-cyan-500',
      badge: 'CLOUD',
      status: 'Dashboard Lengkap • Analitik Real-time',
      description: 'Akses dashboard lengkap melalui browser dengan fitur manajemen penuh, laporan analitik mendalam, dan konfigurasi sistem yang mudah.',
      highlights: [
        'Manajemen bisnis lengkap melalui browser',
        'Laporan analitik mendalam dengan visualisasi real-time',
        'Konfigurasi sistem fleksibel tanpa instalasi',
        'Kolaborasi tim multi-user secara bersamaan',
        'Update otomatis dengan teknologi PWA'
      ],
      features: [
        { icon: BarChart3, text: 'Dashboard Analitik' },
        { icon: Users2, text: 'Multi-user' },
        { icon: Settings, text: 'Konfigurasi' },
        { icon: Cloud, text: 'Cloud Sync' }
      ],
      stats: { 'Load': '<2s', 'Storage': '∞ Cloud', 'Users': 'Unlimited' },
      actionText: 'Akses Web Platform'
    },
    {
      id: 'mobile',
      name: 'Mobile App',
      icon: Smartphone,
      color: 'from-emerald-600 via-green-500 to-emerald-500',
      badge: 'ON-THE-GO',
      status: 'POS Mobile • Scan Cepat • Offline Mode',
      description: 'Point of Sale (POS) mobile yang cepat dengan kemampuan scan barcode, pembayaran digital, dan mode offline yang tetap berfungsi saat internet mati.',
      highlights: [
        'Point of Sale mobile dengan scan barcode instan',
        'Pembayaran digital QRIS, e-wallet, dan kartu',
        'Mode offline dengan sinkronisasi otomatis',
        'Pengelolaan stok dan pelanggan real-time',
        'Notifikasi dan reminder otomatis'
      ],
      features: [
        { icon: ShoppingCart, text: 'Mobile POS' },
        { icon: QrCode, text: 'QRIS Payment' },
        { icon: WifiOff, text: 'Offline Mode' },
        { icon: Package, text: 'Stock Check' }
      ],
      stats: { 'Speed': '<1s', 'Battery': 'Optimal', 'Storage': '100MB' },
      actionText: 'Download Mobile App'
    },
    {
      id: 'desktop',
      name: 'Desktop App',
      icon: Monitor,
      color: 'from-purple-600 via-purple-500 to-pink-500',
      badge: 'PRO',
      status: 'Native Performance • Hardware Integration',
      description: 'Performa native yang lebih cepat, integrasi dengan printer dan perangkat hardware toko, serta kemampuan bekerja dengan keyboard shortcuts untuk efisiensi maksimal.',
      highlights: [
        'Performa native dengan kecepatan maksimal',
        'Integrasi hardware: printer, barcode scanner, cash drawer',
        'Keyboard shortcuts untuk workflow yang efisien',
        'Database lokal dengan backup otomatis',
        'Multi-window dan multi-monitor support'
      ],
      features: [
        { icon: Zap, text: 'Native Speed' },
        { icon: Printer, text: 'Printer Setup' },
        { icon: Keyboard, text: 'Shortcuts' },
        { icon: HardDrive, text: 'Local DB' }
      ],
      stats: { 'RAM': '<500MB', 'Threads': 'Multi', 'Speed': 'Native' },
      actionText: 'Install Desktop App'
    },
  ], []);

  const capabilities = useMemo(() => [
    { 
      icon: DatabaseZap, 
      label: 'Database Terpadu', 
      desc: 'Semua platform menggunakan database yang sama, tidak ada duplikasi data' 
    },
    { 
      icon: ShieldCheck, 
      label: 'Keamanan Militer', 
      desc: 'Enkripsi end-to-end dengan backup harian dan pemulihan instan' 
    },
    { 
      icon: Cloud, 
      label: 'Sinkronisasi Real-time', 
      desc: 'Perubahan di satu platform langsung tersedia di semua platform lain' 
    },
    { 
      icon: Zap, 
      label: 'Loading Instan', 
      desc: 'Akses data dalam milidetik dengan teknologi caching cerdas' 
    },
    { 
      icon: WifiOff, 
      label: 'Mode Offline', 
      desc: 'Tetap bekerja meski tanpa koneksi internet, sinkron otomatis saat online' 
    },
    { 
      icon: Cpu, 
      label: 'Optimasi AI', 
      desc: 'Sistem belajar pola penggunaan untuk performa dan rekomendasi optimal' 
    },
    { 
      icon: Users, 
      label: 'Kolaborasi Tim', 
      desc: 'Multi-user dengan permission berbeda untuk setiap peran' 
    },
    { 
      icon: TrendingUp, 
      label: 'Analitik Cerdas', 
      desc: 'Laporan bisnis otomatis dengan prediksi dan rekomendasi' 
    },
  ], []);

  const networkNodes = useMemo(() => [
    { type: 'web', position: { left: '50%', top: '20%' } },
    { type: 'mobile', position: { left: '20%', top: '65%' } },
    { type: 'desktop', position: { left: '80%', top: '65%' } },
    { type: 'cloud', position: { left: '50%', top: '45%' } },
  ], []);

  // 3D Scene untuk database terpadu
  useEffect(() => {
    if (!threeContainerRef.current || !show3DView) return;

    let mounted = true;
    let threeSceneCleanup = () => {};

    const initialize3DScene = async () => {
      try {
        const THREE = await loadThreeJS();
        const { OrbitControls } = await loadOrbitControls();

        if (!mounted || !threeContainerRef.current) return;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(theme === 'dark' ? 0x0f172a : 0xf8fafc);
        
        const camera = new THREE.PerspectiveCamera(
          75,
          threeContainerRef.current.clientWidth / threeContainerRef.current.clientHeight,
          0.1,
          1000
        );
        camera.position.set(0, 2, 4);

        const renderer = new THREE.WebGLRenderer({ 
          antialias: true,
          alpha: true,
          powerPreference: "high-performance"
        });
        renderer.setSize(
          threeContainerRef.current.clientWidth,
          threeContainerRef.current.clientHeight
        );
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        
        threeContainerRef.current.innerHTML = '';
        threeContainerRef.current.appendChild(renderer.domElement);

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0x3b82f6, 0.8);
        directionalLight.position.set(3, 3, 3);
        scene.add(directionalLight);

        const pointLight = new THREE.PointLight(0x10b981, 0.4, 100);
        pointLight.position.set(-3, 2, 3);
        scene.add(pointLight);

        // Create central database cube
        const createDatabaseCube = () => {
          const geometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
          const material = new THREE.MeshPhysicalMaterial({
            color: 0x3b82f6,
            metalness: 0.7,
            roughness: 0.2,
            clearcoat: 0.8,
            clearcoatRoughness: 0.1,
            transmission: 0.3,
            opacity: 0.9,
            transparent: true,
            emissive: 0x3b82f6,
            emissiveIntensity: 0.2
          });
          const cube = new THREE.Mesh(geometry, material);
          
          // Add database icon
          const loader = new THREE.TextureLoader();
          return cube;
        };

        // Create platform spheres
        const createPlatformSphere = (color, radius = 0.4) => {
          const geometry = new THREE.SphereGeometry(radius, 32, 32);
          const material = new THREE.MeshPhysicalMaterial({
            color: color,
            metalness: 0.6,
            roughness: 0.3,
            clearcoat: 0.5,
            clearcoatRoughness: 0.2,
            emissive: color,
            emissiveIntensity: 0.1
          });
          return new THREE.Mesh(geometry, material);
        };

        // Central database
        const database = createDatabaseCube();
        scene.add(database);

        // Platforms orbiting database
        const platforms = [
          { mesh: createPlatformSphere(0x3b82f6), radius: 2.5, speed: 0.002, offset: 0 }, // Web
          { mesh: createPlatformSphere(0x10b981), radius: 2.5, speed: 0.003, offset: Math.PI * 2/3 }, // Mobile
          { mesh: createPlatformSphere(0x8b5cf6), radius: 2.5, speed: 0.004, offset: Math.PI * 4/3 }, // Desktop
        ];

        platforms.forEach((platform, i) => {
          platform.mesh.position.set(
            Math.cos(time * platform.speed + platform.offset) * platform.radius,
            0.5,
            Math.sin(time * platform.speed + platform.offset) * platform.radius
          );
          scene.add(platform.mesh);
        });

        // Add connecting lines
        const lineMaterial = new THREE.LineBasicMaterial({ 
          color: 0x3b82f6,
          transparent: true,
          opacity: 0.3
        });

        platforms.forEach(platform => {
          const points = [
            new THREE.Vector3(0, 0, 0),
            new THREE.Vector3().copy(platform.mesh.position)
          ];
          const geometry = new THREE.BufferGeometry().setFromPoints(points);
          const line = new THREE.Line(geometry, lineMaterial);
          scene.add(line);
        });

        // Add data particles flowing
        const particleCount = 60;
        const particles = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount; i++) {
          const i3 = i * 3;
          positions[i3] = (Math.random() - 0.5) * 6;
          positions[i3 + 1] = (Math.random() - 0.5) * 6;
          positions[i3 + 2] = (Math.random() - 0.5) * 6;

          colors[i3] = 0.2;
          colors[i3 + 1] = 0.5;
          colors[i3 + 2] = 1;
        }

        particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        particles.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const particleMaterial = new THREE.PointsMaterial({
          size: 0.03,
          vertexColors: true,
          transparent: true,
          opacity: 0.4
        });

        const particleSystem = new THREE.Points(particles, particleMaterial);
        scene.add(particleSystem);

        // Controls
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controls.enableZoom = true;
        controls.enablePan = false;
        controls.maxDistance = 8;
        controls.minDistance = 2;

        // Animation
        const animate = () => {
          if (!mounted) return;

          requestAnimationFrame(animate);

          // Rotate database
          database.rotation.x += 0.005;
          database.rotation.y += 0.008;

          // Update platform positions
          platforms.forEach((platform, i) => {
            platform.mesh.position.x = Math.cos(time * platform.speed + platform.offset) * platform.radius;
            platform.mesh.position.z = Math.sin(time * platform.speed + platform.offset) * platform.radius;
            
            if (i === activePlatform) {
              platform.mesh.scale.setScalar(1.2);
              platform.mesh.material.emissiveIntensity = 0.5;
            } else {
              platform.mesh.scale.setScalar(1);
              platform.mesh.material.emissiveIntensity = 0.1;
            }
          });

          // Update particles
          particleSystem.rotation.y += 0.001;

          controls.update();
          renderer.render(scene, camera);
        };

        animate();

        // Handle resize
        const handleResize = () => {
          if (!mounted || !threeContainerRef.current) return;
          camera.aspect = threeContainerRef.current.clientWidth / threeContainerRef.current.clientHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(
            threeContainerRef.current.clientWidth,
            threeContainerRef.current.clientHeight
          );
        };

        window.addEventListener('resize', handleResize);

        // Cleanup
        threeSceneCleanup = () => {
          if (renderer.domElement.parentNode) {
            renderer.domElement.parentNode.removeChild(renderer.domElement);
          }
          renderer.dispose();
          window.removeEventListener('resize', handleResize);
        };

        threeSceneRef.current = { scene, camera, renderer, controls };
        setIs3DLoaded(true);
      } catch (error) {
        console.warn('3D scene initialization failed:', error);
        setIs3DLoaded(false);
      }
    };

    initialize3DScene();

    return () => {
      mounted = false;
      threeSceneCleanup();
    };
  }, [theme, activePlatform, show3DView, time]);

  // Optimasi: Efek animasi
  useEffect(() => {
    if (!debouncedInView) return;

    const updateConnectionCount = () => {
      setConnectionCount(prev => (prev + 1) % 1000);
    };

    animationRef.current = requestAnimationFrame(() => {
      const now = Date.now();
      if (now - lastTimeRef.current > 100) {
        lastTimeRef.current = now;
        if (debouncedIsSyncing) {
          updateConnectionCount();
        }
      }
    });

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [debouncedInView, debouncedIsSyncing]);

  // Auto rotate platforms dengan optimasi
  useEffect(() => {
    if (!inView || hoveredPlatform !== null) return;
    
    const interval = setInterval(() => {
      setActivePlatform(prev => (prev + 1) % platforms.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [inView, hoveredPlatform, platforms.length]);

  // Background canvas
  useEffect(() => {
    if (!inView || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { alpha: true });
    let animationId;
    let particles = [];
    const particleCount = 15;

    const init = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const dpr = 1;
      
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);

      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 3 + 1,
          speed: Math.random() * 0.3 + 0.1,
          angle: Math.random() * Math.PI * 2,
          color: `hsla(${200 + Math.random() * 60}, 100%, 70%, ${0.1 + Math.random() * 0.2})`,
        });
      }
    };

    const animate = () => {
      if (!inView) return;
      
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      
      // Clear dengan gradient halus
      ctx.fillStyle = theme === 'dark' 
        ? 'rgba(15, 23, 42, 0.95)'
        : 'rgba(248, 250, 252, 0.95)';
      ctx.fillRect(0, 0, width, height);

      particles.forEach(particle => {
        particle.x += Math.cos(particle.angle) * particle.speed;
        particle.y += Math.sin(particle.angle) * particle.speed;

        if (particle.x < 0 || particle.x > width) particle.angle = Math.PI - particle.angle;
        if (particle.y < 0 || particle.y > height) particle.angle = -particle.angle;

        // Draw particle with glow
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.size * 3
        );
        gradient.addColorStop(0, particle.color);
        gradient.addColorStop(1, 'transparent');
        
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 3, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    };

    init();
    animate();

    const handleResize = () => {
      init();
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(canvas);
    
    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
    };
  }, [theme, inView]);

  return (
    <section 
      id="platform" 
      ref={ref}
      className="relative py-20 md:py-32 overflow-hidden"
      style={{
        background: theme === 'dark' 
          ? 'linear-gradient(180deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)'
          : 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 50%, #e2e8f0 100%)',
      }}
    >
      {/* Enhanced background dengan multilayer effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Main background canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ 
            willChange: 'transform',
            imageRendering: 'crisp-edges'
          }}
        />
        
        {/* Animated gradient orbs */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-gradient-to-br from-emerald-500/10 to-green-500/10 rounded-full blur-3xl animate-float-slow" style={{ animationDelay: '2s' }} />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(to right, ${theme === 'dark' ? '#64748b' : '#94a3b8'} 1px, transparent 1px),
                             linear-gradient(to bottom, ${theme === 'dark' ? '#64748b' : '#94a3b8'} 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Animated header */}
        <div className="text-center mb-16 md:mb-24" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-emerald-500/10 border border-blue-200/30 dark:border-blue-700/30">
            <DatabaseZap className="w-4 h-4 text-blue-500" />
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              TIGA CARA AKSES • DATABASE TERPADU
            </span>
            <div className="flex gap-1">
              <div className="w-1 h-1 rounded-full bg-blue-500 animate-pulse" />
              <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" style={{ animationDelay: '0.2s' }} />
              <div className="w-1 h-1 rounded-full bg-purple-500 animate-pulse" style={{ animationDelay: '0.4s' }} />
            </div>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
            <span className="block mb-3">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-emerald-600 to-purple-600 bg-[length:200%_auto] animate-gradient">
                Akses di Mana Saja
              </span>
            </span>
            <span className="text-2xl md:text-3xl lg:text-4xl text-gray-800 dark:text-gray-100 font-normal">
              Database Sama, Pengalaman Berbeda
            </span>
          </h2>

          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Hokapex tersedia di <span className="font-semibold text-blue-600 dark:text-blue-400">web, mobile, dan desktop</span> dengan 
            <span className="font-semibold text-emerald-600 dark:text-emerald-400"> database terpadu</span> yang memastikan data selalu konsisten di semua platform.
          </p>

          {/* Platform Selector */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-1 border border-gray-200/50 dark:border-gray-700/50">
              {platforms.map((platform, index) => (
                <button
                  key={platform.id}
                  onClick={() => setActivePlatform(index)}
                  className={`px-6 py-2.5 rounded-lg font-medium transition-all duration-300 flex items-center gap-2
                    ${activePlatform === index
                      ? platform.id === 'web' 
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md' 
                        : platform.id === 'mobile'
                        ? 'bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-md'
                        : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100/50 dark:hover:bg-gray-700/50'
                    }`}
                >
                  <platform.icon className="w-4 h-4" />
                  <span>{platform.name}</span>
                  {activePlatform === index && (
                    <div className="ml-1 w-2 h-2 rounded-full bg-white animate-pulse" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Live Stats Bar */}
          <div className="inline-flex items-center gap-6 mb-8 px-6 py-3 rounded-2xl bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50" data-aos="fade-up" data-aos-delay="200">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                <span className="text-green-600 dark:text-green-400 font-bold">{connectionCount}</span> koneksi aktif
              </span>
            </div>
            
            <div className="w-px h-4 bg-gray-300 dark:bg-gray-700" />
            
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-blue-500" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Database: <span className="text-blue-600 dark:text-blue-400 font-bold">Terpadu</span>
              </span>
            </div>
            
            <div className="w-px h-4 bg-gray-300 dark:bg-gray-700" />
            
            <div className="flex items-center gap-2">
              <SyncIcon isSyncing={isSyncing} />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Sync: <span className={isSyncing ? 'text-green-600 dark:text-green-400 font-bold' : 'text-yellow-600 dark:text-yellow-400 font-bold'}>
                  {isSyncing ? 'Real-time' : 'Offline'}
                </span>
              </span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12" data-aos="fade-up" data-aos-delay="300">
            <button
              onClick={() => setIsSyncing(!isSyncing)}
              className={`group px-5 py-2.5 rounded-xl font-medium transition-all duration-300 flex items-center gap-2
                ${isSyncing
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/25'
                  : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/25'
                }`}
            >
              {isSyncing ? (
                <>
                  <Activity className="w-4 h-4 animate-spin" />
                  <span>Sinkronisasi Aktif</span>
                  <div className="ml-1 w-2 h-2 rounded-full bg-white animate-pulse" />
                </>
              ) : (
                <>
                  <Cloud className="w-4 h-4" />
                  <span>Mulai Sinkronisasi</span>
                </>
              )}
            </button>

            <button
              onClick={() => setShow3DView(!show3DView)}
              className="group px-5 py-2.5 rounded-xl font-medium transition-all duration-300 
                bg-gradient-to-r from-purple-500/10 to-pink-500/10 text-purple-600 dark:text-purple-400 
                hover:from-purple-500/20 hover:to-pink-500/20 border border-purple-200/50 dark:border-purple-700/50
                backdrop-blur-sm flex items-center gap-2"
            >
              {show3DView ? (
                <>
                  <Minimize2 className="w-4 h-4" />
                  <span>Sembunyikan 3D</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-4 h-4" />
                  <span>Tampilkan 3D</span>
                </>
              )}
            </button>
            
            <button className="group px-5 py-2.5 rounded-xl font-medium transition-all duration-300 
              bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 
              hover:bg-gray-100 dark:hover:bg-gray-700 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50
              flex items-center gap-2">
              <Settings className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
              <span>Pengaturan Lanjutan</span>
            </button>
          </div>
        </div>

        {/* 3D Database Visualization */}
        {show3DView && (
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200/50 dark:border-gray-700/50 mb-16" data-aos="zoom-in">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-emerald-500/5 to-purple-500/5" />
            
            <div className="relative p-6">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    Visualisasi Database Terpadu
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Semua platform terhubung ke database pusat yang sama
                  </p>
                </div>
                
                <div className="flex items-center gap-3 mt-4 md:mt-0">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Web</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Mobile</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-purple-500" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">Desktop</span>
                  </div>
                </div>
              </div>

              <div 
                ref={threeContainerRef}
                className="relative h-64 md:h-80 rounded-xl overflow-hidden bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800"
              >
                {/* Loading state */}
                {!is3DLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-10 h-10 border-4 border-blue-200 dark:border-blue-800 border-t-blue-500 dark:border-t-blue-400 rounded-full animate-spin" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">Memuat visualisasi 3D...</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 rounded-xl bg-gradient-to-br from-blue-500/5 to-blue-500/10 border border-blue-200/30 dark:border-blue-700/30">
                  <Database className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                  <h4 className="font-semibold text-gray-900 dark:text-white">Database Pusat</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Satu sumber kebenaran untuk semua data
                  </p>
                </div>
                <div className="text-center p-4 rounded-xl bg-gradient-to-br from-emerald-500/5 to-emerald-500/10 border border-emerald-200/30 dark:border-emerald-700/30">
                  <RefreshCw className="w-6 h-6 text-emerald-500 mx-auto mb-2" />
                  <h4 className="font-semibold text-gray-900 dark:text-white">Sinkronisasi Otomatis</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Perubahan langsung tersebar ke semua platform
                  </p>
                </div>
                <div className="text-center p-4 rounded-xl bg-gradient-to-br from-purple-500/5 to-purple-500/10 border border-purple-200/30 dark:border-purple-700/30">
                  <ShieldCheck className="w-6 h-6 text-purple-500 mx-auto mb-2" />
                  <h4 className="font-semibold text-gray-900 dark:text-white">Keamanan Data</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Enkripsi dan backup harian otomatis
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Enhanced Platform Grid */}
        <div className="grid lg:grid-cols-3 gap-6 md:gap-8 mb-16 md:mb-24">
          {platforms.map((platform, index) => (
            <PlatformCard
              key={platform.id}
              platform={platform}
              isActive={activePlatform === index}
              onMouseEnter={setHoveredPlatform}
              onMouseLeave={() => setHoveredPlatform(null)}
              index={index}
            />
          ))}
        </div>

        {/* Enhanced Capabilities Grid */}
        <div className="mb-16 md:mb-24" data-aos="fade-up">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-12 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-emerald-600">
                  Keunggulan Platform
                </span>
              </h3>
              <div className="w-12 h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent" />
            </div>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Fitur-fitur canggih yang tersedia di semua platform dengan database terpadu
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {capabilities.map((capability, index) => (
              <CapabilityItem 
                key={index}
                capability={capability}
                index={index}
                total={capabilities.length}
              />
            ))}
          </div>
        </div>

        {/* Network Visualization */}
        <div className="relative bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 rounded-3xl overflow-hidden shadow-2xl border border-gray-200/50 dark:border-gray-700/50">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 via-emerald-500 to-purple-500 rounded-3xl blur opacity-10 animate-gradient-border" />
          
          <div className="relative p-6 md:p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Jaringan Platform Terintegrasi
                </h3>
                <p className="text-gray-600 dark:text-gray-400">Semua platform terhubung dan berbagi data secara real-time</p>
              </div>
              
              <div className="flex items-center gap-4 mt-4 md:mt-0">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${isSyncing ? 'bg-green-500 animate-pulse' : 'bg-yellow-500'}`} />
                  <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">
                    {isSyncing ? 'Sinkronisasi Aktif • Terenkripsi' : 'Siap • Aman'}
                  </span>
                </div>
                
                <div className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-blue-500/10 to-emerald-500/10 border border-blue-200/30 dark:border-blue-700/30">
                  <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                    {platforms.length} Platform • {connectionCount} Koneksi
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Network Diagram */}
            <div className="relative h-64 md:h-80 mb-8 rounded-xl bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border border-gray-200/50 dark:border-gray-700/50 overflow-hidden">
              <svg 
                width="100%" 
                height="100%" 
                className="absolute inset-0"
              >
                {/* Connection lines */}
                {networkNodes.map((node, i) => (
                  networkNodes.slice(i + 1).map((target, j) => (
                    <line
                      key={`${i}-${j}`}
                      x1={`${parseInt(node.position.left)}%`}
                      y1={`${parseInt(node.position.top)}%`}
                      x2={`${parseInt(target.position.left)}%`}
                      y2={`${parseInt(target.position.top)}%`}
                      stroke={isSyncing ? 
                        `url(#gradient-${i}-${j})` : 
                        "rgba(107, 114, 128, 0.2)"}
                      strokeWidth="2"
                      strokeDasharray={isSyncing ? "5,5" : "none"}
                    >
                      {isSyncing && (
                        <animate
                          attributeName="stroke-dashoffset"
                          from="0"
                          to="10"
                          dur="1s"
                          repeatCount="indefinite"
                        />
                      )}
                    </line>
                  ))
                ))}
                
                <defs>
                  {[[0, 1], [0, 2], [1, 3], [2, 3]].map(([i, j]) => (
                    <linearGradient
                      key={`${i}-${j}`}
                      id={`gradient-${i}-${j}`}
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.6">
                        {isSyncing && (
                          <animate
                            attributeName="stop-opacity"
                            values="0.3;0.8;0.3"
                            dur="2s"
                            repeatCount="indefinite"
                          />
                        )}
                      </stop>
                      <stop offset="100%" stopColor="#10B981" stopOpacity="0.6">
                        {isSyncing && (
                          <animate
                            attributeName="stop-opacity"
                            values="0.3;0.8;0.3"
                            dur="2s"
                            repeatCount="indefinite"
                            begin="1s"
                          />
                        )}
                      </stop>
                    </linearGradient>
                  ))}
                </defs>
              </svg>

              {/* Network Nodes */}
              {networkNodes.map((node, index) => (
                <NetworkNode
                  key={index}
                  type={node.type}
                  position={node.position}
                  isSyncing={isSyncing && index < 3}
                  index={index}
                />
              ))}
            </div>

            {/* Data Stream Status */}
            <div className="bg-gradient-to-br from-white/80 to-gray-50/80 dark:from-gray-800/80 dark:to-gray-900/80 rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-emerald-500/20">
                    <Activity className="w-6 h-6 text-blue-500" />
                  </div>
                  <div>
                    <h4 className="text-gray-900 dark:text-white font-semibold text-lg">Status Aliran Data</h4>
                    <p className="text-gray-600 dark:text-gray-400">Komunikasi real-time terenkripsi antar platform</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <div
                        key={i}
                        className="w-1 h-4 bg-green-500 rounded-full animate-equalizer"
                        style={{ animationDelay: `${i * 0.1}s` }}
                      />
                    ))}
                  </div>
                  <span className={`text-sm font-medium ${isSyncing ? 'text-green-600 dark:text-green-400' : 'text-yellow-600 dark:text-yellow-400'}`}>
                    {isSyncing ? 'Menyinkronkan...' : 'Siap'}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { 
                    platform: 'Platform Web', 
                    status: isSyncing ? 'Menyinkronkan dokumen...' : 'Terhubung',
                    speed: '1.2 Gbps',
                    icon: Globe,
                    color: 'blue'
                  },
                  { 
                    platform: 'Aplikasi Mobile', 
                    status: isSyncing ? 'Mengunggah transaksi...' : 'Standby',
                    speed: '850 Mbps',
                    icon: Smartphone,
                    color: 'emerald'
                  },
                  { 
                    platform: 'Desktop Client', 
                    status: isSyncing ? 'Memproses laporan...' : 'Siap',
                    speed: '2.4 Gbps',
                    icon: Monitor,
                    color: 'purple'
                  },
                ].map((stream, i) => {
                  const StreamIcon = stream.icon;
                  return (
                    <div 
                      key={i}
                      className="group flex items-center justify-between p-4 rounded-xl bg-white/60 dark:bg-gray-800/60 
                        hover:bg-white/80 dark:hover:bg-gray-700/60 transition-all duration-300 cursor-pointer"
                      data-aos="fade-up"
                      data-aos-delay={i * 100}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg bg-gradient-to-br from-${stream.color}-500/20 to-${stream.color}-600/20`}>
                          <StreamIcon className={`w-5 h-5 text-${stream.color}-500`} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-gray-900 dark:text-white font-medium">{stream.platform}</span>
                            <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                              {stream.speed}
                            </span>
                          </div>
                          <span className="text-gray-600 dark:text-gray-400 text-sm group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors">
                            {stream.status}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <div className={`text-xs px-2 py-1 rounded-full ${isSyncing ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'}`}>
                          {isSyncing ? 'LIVE' : 'READY'}
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 
                          group-hover:translate-x-1 transition-all" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(180deg); }
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-20px) scale(1.05); }
        }
        
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        @keyframes gradient-border {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        @keyframes equalizer {
          0%, 100% { height: 4px; }
          50% { height: 16px; }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }
        
        .animate-gradient {
          animation: gradient 3s ease infinite;
          background-size: 200% auto;
        }
        
        .animate-gradient-border {
          animation: gradient-border 4s linear infinite;
        }
        
        .animate-equalizer {
          animation: equalizer 0.5s ease infinite alternate;
        }
        
        @media (prefers-reduced-motion: reduce) {
          .animate-float,
          .animate-float-slow,
          .animate-gradient,
          .animate-gradient-border,
          .animate-equalizer,
          .animate-pulse {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}

// Helper component untuk sync icon
const SyncIcon = ({ isSyncing }) => {
  if (isSyncing) {
    return <RefreshCw className="w-4 h-4 text-green-500 animate-spin" />;
  }
  return <WifiOff className="w-4 h-4 text-yellow-500" />;
};