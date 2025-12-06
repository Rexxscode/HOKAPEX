// src/landing/ui/Features.jsx (HOKAPEX - FINAL VERSION WITH HERO SYNC)
import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { 
  ShoppingCart, Package, Users, 
  Zap, Shield, TrendingUp, Clock,
  Sparkles, Target, RefreshCw, ChevronRight,
  CreditCard, FileText, DollarSign, TrendingDown,
  UserCheck, ShieldCheck, Users2, Key, DatabaseBackup,
  Monitor as Desktop, Globe as Web, Smartphone as Mobile,
  Check, Cloud, Maximize2, Minimize2,
  RotateCw, Layers, Cpu,
  ArrowRight, Play, Globe as Earth,
  X, Loader2
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useInView } from 'react-intersection-observer';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Performance-optimized Three.js imports
const loadThreeJS = () => import('three');
const loadOrbitControls = () => import('three/examples/jsm/controls/OrbitControls');

export default function Features() {
  const { theme } = useTheme();
  const [activeFeature, setActiveFeature] = useState(0);
  const [activePlatform, setActivePlatform] = useState('all');
  const [is3DLoaded, setIs3DLoaded] = useState(false);
  const [show3DView, setShow3DView] = useState(true);
  const [isFullscreen3D, setIsFullscreen3D] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isLoading3D, setIsLoading3D] = useState(false);
  const [time, setTime] = useState(0);
  
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: false,
  });

  const canvasRef = useRef(null);
  const threeContainerRef = useRef(null);
  const logoCanvasRef = useRef(null);
  const threeSceneRef = useRef({ current: null });
  const rafRef = useRef(null);

  // Update time for animations
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(prev => prev + 0.016);
    }, 16);
    return () => clearInterval(interval);
  }, []);

  // Check mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth < 1024) {
        setShow3DView(false);
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      mirror: false,
      offset: 50,
      disable: window.innerWidth < 768,
    });
  }, []);

  // Enhanced 3D Logo Animation (matching Hero section)
  useEffect(() => {
    const canvas = logoCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const resizeCanvas = () => {
      canvas.width = 300;
      canvas.height = 300;
    };
    resizeCanvas();

    let animationId;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const radius = 100;
      
      // Create gradient matching Hero section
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

      // Draw business modules orbiting
      const modules = [
        { icon: 'S', color: '#3b82f6', label: 'Sales' },
        { icon: 'I', color: '#10b981', label: 'Inventory' },
        { icon: 'F', color: '#8b5cf6', label: 'Finance' },
        { icon: 'C', color: '#06b6d4', label: 'Customers' },
      ];

      modules.forEach((module, i) => {
        const angle = (i / modules.length) * Math.PI * 2 + time * 0.002;
        const x = centerX + Math.cos(angle) * 80;
        const y = centerY + Math.sin(angle) * 80;
        
        // Draw glowing circle
        const circleGradient = ctx.createRadialGradient(x, y, 0, x, y, 25);
        circleGradient.addColorStop(0, `${module.color}80`);
        circleGradient.addColorStop(1, 'transparent');
        
        ctx.beginPath();
        ctx.arc(x, y, 25, 0, Math.PI * 2);
        ctx.fillStyle = circleGradient;
        ctx.fill();
        
        // Draw module circle
        ctx.beginPath();
        ctx.arc(x, y, 18, 0, Math.PI * 2);
        ctx.fillStyle = module.color;
        ctx.fill();
        
        // Draw module icon
        ctx.save();
        ctx.font = 'bold 14px Arial';
        ctx.fillStyle = 'white';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(module.icon, x, y);
        ctx.restore();
      });

      // Draw connecting lines
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.4;
      
      for (let i = 0; i < modules.length; i++) {
        const startAngle = (i / modules.length) * Math.PI * 2 + time * 0.002;
        const endAngle = ((i + 1) % modules.length / modules.length) * Math.PI * 2 + time * 0.002;
        
        const startX = centerX + Math.cos(startAngle) * 80;
        const startY = centerY + Math.sin(startAngle) * 80;
        const endX = centerX + Math.cos(endAngle) * 80;
        const endY = centerY + Math.sin(endAngle) * 80;
        
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [time]);

  // Memoized feature data
  const features = useMemo(() => [
    {
      id: 'pos',
      icon: ShoppingCart,
      title: 'Modern POS System',
      description: 'Complete point-of-sale with cash & cashless payment support including QRIS and e-wallet',
      color: 'from-blue-500 to-blue-600',
      platforms: ['web', 'mobile', 'desktop'],
      highlights: [
        'QRIS & E-wallet integration (GoPay, OVO, DANA, etc)',
        'Cash management with automatic change calculation',
        'Offline mode with cloud sync',
        'Receipt printing & digital receipts'
      ],
      metrics: [
        { label: 'Payment Methods', value: '12+', icon: CreditCard },
        { label: 'Transaction Speed', value: '<3s', icon: Zap },
      ],
      details: {
        paymentMethods: ['Cash', 'QRIS', 'GoPay', 'OVO', 'DANA', 'ShopeePay'],
        features: ['Barcode Scanner', 'Discount Management', 'Tax Calculation']
      }
    },
    {
      id: 'inventory',
      icon: Package,
      title: 'Smart Inventory Management',
      description: 'Real-time stock tracking with low stock alerts and supplier management',
      color: 'from-green-500 to-green-600',
      platforms: ['web', 'mobile', 'desktop'],
      highlights: [
        'Real-time stock level monitoring',
        'Low stock alerts & auto-reorder suggestions',
        'Supplier & vendor management',
        'Barcode & QR code support'
      ],
      metrics: [
        { label: 'Accuracy Rate', value: '99.8%', icon: Target },
        { label: 'Waste Reduction', value: '40%', icon: TrendingDown },
      ],
      details: {
        tracking: ['Real-time Updates', 'Stock History', 'Multi-location'],
        alerts: ['Low Stock', 'Expiry Dates', 'Slow Movers']
      }
    },
    {
      id: 'finance',
      icon: DollarSign,
      title: 'Financial Reporting',
      description: 'Complete financial analysis, profit margin calculation, and tax reporting',
      color: 'from-purple-500 to-purple-600',
      platforms: ['web', 'desktop'],
      highlights: [
        'Sales analysis & profit margin calculation',
        'Automatic tax calculation & reporting',
        'Cash flow monitoring',
        'Financial statement generation'
      ],
      metrics: [
        { label: 'Report Types', value: '25+', icon: FileText },
        { label: 'Time Saved', value: '15h/week', icon: Clock },
      ],
      details: {
        reports: ['Profit & Loss', 'Balance Sheet', 'Cash Flow'],
        features: ['Tax Ready', 'Export to Excel', 'Multi-period']
      }
    },
    {
      id: 'customers',
      icon: Users,
      title: 'Customer Management',
      description: 'Complete customer database with purchase history and loyalty programs',
      color: 'from-cyan-500 to-cyan-600',
      platforms: ['web', 'mobile', 'desktop'],
      highlights: [
        'Customer database with detailed profiles',
        'Purchase history & behavior tracking',
        'Loyalty & rewards program',
        'Automated marketing campaigns'
      ],
      metrics: [
        { label: 'Retention Rate', value: '45% ↑', icon: RefreshCw },
        { label: 'Customer Growth', value: '2.5x', icon: TrendingUp },
      ],
      details: {
        features: ['Customer Segmentation', 'Purchase History', 'Contact Management'],
        loyalty: ['Points System', 'Tier Levels', 'Reward Vouchers']
      }
    },
    {
      id: 'multi-user',
      icon: Users2,
      title: 'Multi-User & Role Management',
      description: 'Secure multi-user access with role-based permissions and activity logs',
      color: 'from-orange-500 to-orange-600',
      platforms: ['web', 'desktop'],
      highlights: [
        'Role-based access control',
        'Individual user permissions',
        'Activity logs & audit trails',
        'Secure authentication'
      ],
      metrics: [
        { label: 'Max Users', value: 'Unlimited', icon: Users2 },
        { label: 'Role Types', value: '8+', icon: Key },
      ],
      details: {
        roles: ['Owner', 'Manager', 'Cashier', 'Staff'],
        security: ['2FA Support', 'IP Whitelisting', 'Session Management']
      }
    },
    {
      id: 'backup',
      icon: Cloud,
      title: 'Cloud Backup & Security',
      description: 'Automatic cloud backup to protect your data even if devices are lost or damaged',
      color: 'from-pink-500 to-pink-600',
      platforms: ['web', 'mobile', 'desktop'],
      highlights: [
        'Automatic daily cloud backup',
        'Data encryption & security',
        'Cross-device synchronization',
        'Disaster recovery'
      ],
      metrics: [
        { label: 'Data Safety', value: '99.99%', icon: ShieldCheck },
        { label: 'Recovery Time', value: '<5min', icon: DatabaseBackup },
      ],
      details: {
        backup: ['Daily Auto-backup', 'Manual Backup', 'Version History'],
        security: ['End-to-End Encryption', 'GDPR Compliance', 'Security Audits']
      }
    },
  ], []);

  const platformFeatures = useMemo(() => [
    { 
      icon: Web, 
      label: 'Web Platform', 
      desc: 'Full management via browser',
      features: ['Complete Dashboard', 'Advanced Reports', 'User Management'],
      color: 'blue'
    },
    { 
      icon: Mobile, 
      label: 'Mobile App', 
      desc: 'On-the-go operations',
      features: ['Mobile POS', 'Stock Check', 'Customer Lookup'],
      color: 'green'
    },
    { 
      icon: Desktop, 
      label: 'Desktop App', 
      desc: 'Powerful offline mode',
      features: ['Offline Operation', 'Fast Performance', 'Bulk Operations'],
      color: 'purple'
    },
  ], []);

  // Initialize 3D Scene
  useEffect(() => {
    if (!threeContainerRef.current || !show3DView || isMobile) return;

    let mounted = true;
    let threeSceneCleanup = () => {};

    const initialize3DScene = async () => {
      try {
        setIsLoading3D(true);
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
        camera.position.set(0, 1.5, 4);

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

        // Enhanced lighting matching Hero
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0x3b82f6, 0.8);
        directionalLight.position.set(3, 3, 3);
        scene.add(directionalLight);

        const pointLight = new THREE.PointLight(0x10b981, 0.4, 100);
        pointLight.position.set(-3, 2, 3);
        scene.add(pointLight);

        // Create business cubes with different colors
        const createBusinessCube = (color, size = 0.7) => {
          const geometry = new THREE.BoxGeometry(size, size, size);
          const material = new THREE.MeshPhysicalMaterial({
            color: color,
            metalness: 0.7,
            roughness: 0.2,
            clearcoat: 0.8,
            clearcoatRoughness: 0.1,
            transmission: 0.2,
            opacity: 0.9,
            transparent: true,
            emissive: color,
            emissiveIntensity: 0.1
          });
          return new THREE.Mesh(geometry, material);
        };

        // Create 4 business cubes in a diamond formation
        const cubes = [
          { mesh: createBusinessCube(0x3b82f6), position: [-1.5, 0.5, 0] },    // Blue - POS
          { mesh: createBusinessCube(0x10b981), position: [0, 0.5, -1.5] },   // Green - Inventory
          { mesh: createBusinessCube(0x8b5cf6), position: [1.5, 0.5, 0] },    // Purple - Finance
          { mesh: createBusinessCube(0x06b6d4), position: [0, 0.5, 1.5] },    // Cyan - Customers
        ];

        cubes.forEach(cube => {
          cube.mesh.position.set(...cube.position);
          scene.add(cube.mesh);
        });

        // Add connecting lines between cubes
        const lineMaterial = new THREE.LineBasicMaterial({ 
          color: 0x3b82f6,
          transparent: true,
          opacity: 0.3
        });

        const connections = [
          [0, 1], [1, 2], [2, 3], [3, 0],
          [0, 2], [1, 3]
        ];

        connections.forEach(([i, j]) => {
          const points = [
            new THREE.Vector3().copy(cubes[i].mesh.position),
            new THREE.Vector3().copy(cubes[j].mesh.position)
          ];
          const geometry = new THREE.BufferGeometry().setFromPoints(points);
          const line = new THREE.Line(geometry, lineMaterial);
          scene.add(line);
        });

        // Add floating particles
        const particleCount = 80;
        const particles = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount; i++) {
          const i3 = i * 3;
          positions[i3] = (Math.random() - 0.5) * 8;
          positions[i3 + 1] = (Math.random() - 0.5) * 8;
          positions[i3 + 2] = (Math.random() - 0.5) * 8;

          colors[i3] = 0.2;
          colors[i3 + 1] = 0.5;
          colors[i3 + 2] = 1;
        }

        particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        particles.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const particleMaterial = new THREE.PointsMaterial({
          size: 0.02,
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

          rafRef.current = requestAnimationFrame(animate);

          // Update cubes
          cubes.forEach((cube, i) => {
            cube.mesh.rotation.x += 0.005;
            cube.mesh.rotation.y += 0.008;
            
            // Pulse active cube
            if (i === activeFeature % cubes.length) {
              const scale = 1.2 + Math.sin(Date.now() * 0.002) * 0.1;
              cube.mesh.scale.setScalar(scale);
              cube.mesh.material.emissiveIntensity = 0.3 + Math.sin(Date.now() * 0.003) * 0.2;
            } else {
              cube.mesh.scale.setScalar(1);
              cube.mesh.material.emissiveIntensity = 0.1;
            }
          });

          // Rotate particles slowly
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

        threeSceneRef.current = { scene, camera, renderer, controls, cubes };
        setIs3DLoaded(true);
        setIsLoading3D(false);
      } catch (error) {
        console.warn('3D scene initialization failed:', error);
        setIs3DLoaded(false);
        setIsLoading3D(false);
      }
    };

    initialize3DScene();

    return () => {
      mounted = false;
      threeSceneCleanup();
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      setIs3DLoaded(false);
    };
  }, [theme, activeFeature, show3DView, isMobile]);

  // Particle background matching Hero
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;
    
    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.scale(dpr, dpr);
    };

    // Create particles matching Hero
    const particles = [];
    const particleCount = 40;

    const initParticles = () => {
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 1,
          speedX: (Math.random() - 0.5) * 0.3,
          speedY: (Math.random() - 0.5) * 0.3,
          color: `hsla(${200 + Math.random() * 60}, 100%, 70%, ${0.1 + Math.random() * 0.2})`,
          orbitRadius: Math.random() * 100 + 50,
          orbitSpeed: Math.random() * 0.01 + 0.005,
          orbitAngle: Math.random() * Math.PI * 2,
        });
      }
    };

    const animate = () => {
      if (!canvas) return;

      // Clear with dark/light theme
      if (theme === 'dark') {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.05)';
      } else {
        ctx.fillStyle = 'rgba(241, 245, 249, 0.05)';
      }
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      particles.forEach(particle => {
        particle.orbitAngle += particle.orbitSpeed;
        particle.x = canvas.width / 2 + Math.cos(particle.orbitAngle) * particle.orbitRadius;
        particle.y = canvas.height / 2 + Math.sin(particle.orbitAngle) * particle.orbitRadius;

        // Draw particle with glow
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        
        const particleGradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.size * 3
        );
        particleGradient.addColorStop(0, particle.color);
        particleGradient.addColorStop(1, 'transparent');
        
        ctx.fillStyle = particleGradient;
        ctx.fill();
      });

      // Draw quantum wave effect
      const waveCount = 3;
      for (let w = 0; w < waveCount; w++) {
        ctx.beginPath();
        ctx.strokeStyle = theme === 'dark' 
          ? `rgba(59, 130, 246, ${0.05 + w * 0.03})`
          : `rgba(59, 130, 246, ${0.03 + w * 0.02})`;
        ctx.lineWidth = 1.5;
        
        for (let x = 0; x < canvas.width; x += 10) {
          const y = canvas.height / 2 + 
            Math.sin((x * 0.01) + (time * 0.5) + (w * 0.5)) * 30 +
            Math.cos((x * 0.005) + time + (w * 0.3)) * 20;
          
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      animationId = requestAnimationFrame(animate);
    };

    resizeCanvas();
    initParticles();
    animate();

    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
      particles.length = 0;
      initParticles();
    });
    resizeObserver.observe(canvas);

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
    };
  }, [theme, time]);

  // Auto-rotate features
  useEffect(() => {
    if (!inView) return;
    
    const interval = setInterval(() => {
      setActiveFeature(prev => (prev + 1) % features.length);
    }, 8000);

    return () => clearInterval(interval);
  }, [inView, features.length]);

  // Memoized filtered features
  const filteredFeatures = useMemo(() => 
    features.filter(feature => 
      activePlatform === 'all' || feature.platforms.includes(activePlatform)
    ),
    [features, activePlatform]
  );

  // Memoized PlatformBadge component
  const PlatformBadge = React.memo(({ platform }) => {
    const icons = {
      web: <Web className="w-3 h-3" />,
      mobile: <Mobile className="w-3 h-3" />,
      desktop: <Desktop className="w-3 h-3" />,
    };

    const colors = {
      web: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      mobile: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      desktop: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    };

    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${colors[platform]}`}>
        {icons[platform]}
        {platform}
      </span>
    );
  });

  // Memoized helper function
  const getPlatformsText = useCallback((platforms) => {
    return platforms.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(', ');
  }, []);

  return (
    <section 
      id="features" 
      ref={ref}
      className="relative py-20 md:py-32 overflow-hidden"
      style={{
        background: theme === 'dark' 
          ? 'radial-gradient(ellipse at center, #0f172a 0%, #1e293b 100%)'
          : 'radial-gradient(ellipse at center, #f8fafc 0%, #f1f5f9 100%)',
      }}
      data-aos="fade-in"
    >
      {/* Animated Particle Background (matching Hero) */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
      />

      {/* Quantum Orbital Rings (matching Hero) */}
      <div className="absolute inset-0 pointer-events-none">
        {[1, 2, 3].map((ring) => (
          <div
            key={ring}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border border-dashed rounded-full animate-spin-slow"
            style={{
              width: `${200 + ring * 150}px`,
              height: `${200 + ring * 150}px`,
              borderColor: theme === 'dark' 
                ? `rgba(59, 130, 246, ${0.1 - ring * 0.02})` 
                : `rgba(59, 130, 246, ${0.05 - ring * 0.01})`,
              animation: `spin ${20 + ring * 5}s linear infinite`,
              animationDelay: `${ring * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Glowing Orbs (matching Hero) */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500/10 to-green-500/10 backdrop-blur-sm px-4 py-2 rounded-full mb-4 md:mb-6">
            <Sparkles className="w-4 h-4 text-blue-500" />
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
              Complete Business Solution
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="block">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 via-green-500 to-purple-600 animate-gradient">
                Everything Your Business Needs
              </span>
            </span>
            <span className="block mt-2 text-lg md:text-xl text-gray-600 dark:text-gray-300">
              In One Integrated Platform
            </span>
          </h2>

          <p className="text-base md:text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-6 md:mb-8">
            From point-of-sale to inventory, finance to customer management - all in one place.
          </p>

          {/* Platform Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-8 overflow-x-auto pb-2 no-scrollbar">
            <button
              onClick={() => setActivePlatform('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 whitespace-nowrap ${
                activePlatform === 'all'
                  ? 'bg-gradient-to-r from-blue-600 to-green-600 text-white shadow-md'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
              }`}
            >
              All Platforms
            </button>
            {platformFeatures.map((platform) => (
              <button
                key={platform.label}
                onClick={() => setActivePlatform(platform.label.toLowerCase().split(' ')[0])}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap ${
                  activePlatform === platform.label.toLowerCase().split(' ')[0]
                    ? `bg-gradient-to-r from-${platform.color}-600 to-${platform.color}-700 text-white shadow-md`
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
                }`}
              >
                <platform.icon className="w-4 h-4" />
                <span className="text-sm">{platform.label}</span>
              </button>
            ))}
          </div>

          {/* 3D Toggle Button */}
          {!isMobile && (
            <div className="flex justify-center mb-4">
              <button
                onClick={() => setShow3DView(!show3DView)}
                className="px-4 py-2 rounded-lg font-medium transition-all duration-200 bg-gradient-to-r from-blue-500/10 to-green-500/10 backdrop-blur-sm hover:from-blue-500/20 hover:to-green-500/20 text-blue-600 dark:text-blue-400 flex items-center gap-2 text-sm"
              >
                {show3DView ? (
                  <>
                    <Minimize2 className="w-4 h-4" />
                    Hide 3D View
                  </>
                ) : (
                  <>
                    <Maximize2 className="w-4 h-4" />
                    Show 3D View
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Main Content Grid - Clean 2 Column Layout */}
        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 mb-16 md:mb-20">
          {/* Left Column - Feature Navigation */}
          <div className="space-y-4 md:space-y-6">
            {/* Animated Logo Preview (Top Left) */}
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 p-6 border border-gray-200/50 dark:border-gray-700/50">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="relative w-32 h-32 mx-auto md:mx-0">
                  <canvas
                    ref={logoCanvasRef}
                    className="w-full h-full"
                  />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    Integrated Business Modules
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    All modules connected and working together seamlessly
                  </p>
                </div>
              </div>
            </div>

            {/* Feature Cards - 2 per row on desktop */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {filteredFeatures.map((feature, index) => {
                const Icon = feature.icon;
                const isActive = activeFeature === index;
                
                return (
                  <div
                    key={feature.id}
                    className={`relative group cursor-pointer transition-all duration-300 ${
                      isActive ? 'scale-[1.02]' : ''
                    }`}
                    onClick={() => setActiveFeature(index)}
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                  >
                    {/* Card */}
                    <div className={`
                      relative bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm
                      rounded-xl p-4 border transition-all duration-200 h-full
                      ${isActive 
                        ? 'border-blue-500 shadow-lg' 
                        : 'border-gray-200/50 dark:border-gray-700/50 hover:border-blue-300 dark:hover:border-blue-700'
                      }
                      hover:shadow-md
                    `}>
                      {/* Feature Icon */}
                      <div className={`
                        relative w-10 h-10 rounded-lg bg-gradient-to-br ${feature.color} 
                        flex items-center justify-center shadow-md transform transition-all duration-200 mb-3 mx-auto
                        ${isActive ? 'scale-110' : 'group-hover:scale-105'}
                      `}>
                        <Icon className="w-5 h-5 text-white" />
                        {isActive && (
                          <div className="absolute inset-0 rounded-lg border-2 border-white/30 animate-ping" />
                        )}
                      </div>

                      {/* Feature Content */}
                      <div className="text-center">
                        <h3 className="font-bold text-gray-900 dark:text-white mb-1 text-base">
                          {feature.title}
                        </h3>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">
                          {feature.description}
                        </p>
                        
                        {/* Platform Badges */}
                        <div className="flex justify-center gap-1 mb-3 flex-wrap">
                          {feature.platforms.map(platform => (
                            <PlatformBadge key={platform} platform={platform} />
                          ))}
                        </div>

                        {/* Metrics */}
                        <div className="grid grid-cols-2 gap-2 mb-3">
                          {feature.metrics.map((metric, i) => {
                            const MetricIcon = metric.icon;
                            return (
                              <div 
                                key={i}
                                className="bg-gray-50/50 dark:bg-gray-800/50 rounded-lg p-2 backdrop-blur-sm"
                              >
                                <div className="flex items-center gap-1 mb-1">
                                  <MetricIcon className="w-3 h-3 text-blue-500" />
                                  <span className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                    {metric.label}
                                  </span>
                                </div>
                                <div className="text-sm font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                                  {metric.value}
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {/* Highlights */}
                        <div className="space-y-1">
                          {feature.highlights.slice(0, 2).map((highlight, i) => (
                            <div 
                              key={i}
                              className="flex items-center gap-2 text-xs text-gray-700 dark:text-gray-300"
                            >
                              <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${feature.color} flex-shrink-0`} />
                              <span className="line-clamp-1 text-left">{highlight}</span>
                            </div>
                          ))}
                        </div>

                        {/* Active Indicator */}
                        {isActive && (
                          <div className="mt-3 flex items-center justify-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                            <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                              Currently Selected
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column - 3D View & Feature Details */}
          <div className="lg:sticky lg:top-24 h-fit">
            {/* 3D Preview Container */}
            {show3DView && !isMobile && (
              <div className={`relative rounded-2xl overflow-hidden shadow-lg border border-gray-200/50 dark:border-gray-700/50 mb-8 ${
                isFullscreen3D ? 'fixed inset-4 md:inset-20 z-50' : 'h-96'
              }`}>
                <div 
                  ref={threeContainerRef}
                  className="absolute inset-0"
                />
                
                {/* Loading State */}
                {isLoading3D && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/10 backdrop-blur-sm">
                    <div className="flex flex-col items-center gap-3">
                      <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
                      <span className="text-sm text-gray-600 dark:text-gray-300">
                        Loading 3D Visualization...
                      </span>
                    </div>
                  </div>
                )}

                {/* Controls */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs text-white">3D VISUALIZATION</span>
                  </div>
                  
                  <div className="flex gap-1">
                    <button
                      onClick={() => setIsFullscreen3D(!isFullscreen3D)}
                      className="p-1.5 bg-black/40 backdrop-blur-sm rounded-lg hover:bg-black/60 transition-colors"
                      title={isFullscreen3D ? "Exit Fullscreen" : "Fullscreen"}
                    >
                      {isFullscreen3D ? (
                        <Minimize2 className="w-4 h-4 text-white" />
                      ) : (
                        <Maximize2 className="w-4 h-4 text-white" />
                      )}
                    </button>
                    {isFullscreen3D && (
                      <button
                        onClick={() => setIsFullscreen3D(false)}
                        className="p-1.5 bg-black/40 backdrop-blur-sm rounded-lg hover:bg-black/60 transition-colors"
                        title="Close"
                      >
                        <X className="w-4 h-4 text-white" />
                      </button>
                    )}
                  </div>
                </div>
                
                {/* Instructions */}
                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <p className="text-xs text-white/70 bg-black/30 px-2 py-1 rounded-lg inline-block">
                    Drag to rotate • Scroll to zoom
                  </p>
                </div>
              </div>
            )}

            {/* Feature Details Panel */}
            {filteredFeatures[activeFeature] && (
              <div className="relative bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50 dark:border-gray-700/50">
                <div className="flex items-center gap-4 mb-6">
  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${filteredFeatures[activeFeature].color} flex items-center justify-center shadow-md`}>
    {
      (() => {
        const Icon = filteredFeatures[activeFeature].icon;
        return <Icon className="w-8 h-8 text-white" />;
      })()
    }
  </div>

  <div className="flex-1">
    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
      {filteredFeatures[activeFeature].title}
    </h3>
    <p className="text-sm text-gray-600 dark:text-gray-400">
      Available on: {getPlatformsText(filteredFeatures[activeFeature].platforms)}
    </p>
  </div>
</div>


                {/* Detailed Description */}
                <p className="text-gray-700 dark:text-gray-300 mb-6">
                  {filteredFeatures[activeFeature].description}
                </p>

                {/* Detailed Features */}
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  {Object.entries(filteredFeatures[activeFeature].details).map(([key, items], idx) => (
                    <div key={key} data-aos="fade-up" data-aos-delay={idx * 50}>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                        {key.replace(/([A-Z])/g, ' $1')}
                      </h4>
                      <ul className="space-y-2">
                        {items.map((item, i) => (
                          <li key={i} className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                            <div className="w-5 h-5 rounded-md bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center flex-shrink-0">
                              <Check className="w-3 h-3 text-white" />
                            </div>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* All Highlights */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                    Key Features
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {filteredFeatures[activeFeature].highlights.map((highlight, i) => (
                      <div 
                        key={i}
                        className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
                        data-aos="fade-right"
                        data-aos-delay={i * 50}
                      >
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${filteredFeatures[activeFeature].color}`} />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5">
                    Try Live Demo
                  </button>
                  <button className="px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                    View Documentation
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Platform Showcase */}
        <div className="mb-16" data-aos="fade-up">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-green-600">
                Access Anywhere
              </span>
            </h3>
            <p className="text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
              Choose the platform that works best for your workflow
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {platformFeatures.map((platform, index) => {
              const Icon = platform.icon;
              return (
                <div
                  key={platform.label}
                  className="group"
                  data-aos="zoom-in"
                  data-aos-delay={index * 100}
                >
                  <div className="
                    relative bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm
                    rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50
                    hover:border-blue-300 dark:hover:border-blue-700
                    transition-all duration-200 hover:-translate-y-1
                    text-center h-full
                  ">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-${platform.color}-500 to-${platform.color}-600 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-200`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      {platform.label}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {platform.desc}
                    </p>
                    
                    <div className="space-y-2 text-left mb-4">
                      {platform.features.slice(0, 3).map((feature, i) => (
                        <div key={i} className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                          <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <button className={`w-full py-3 rounded-xl font-semibold transition-all duration-200 bg-gradient-to-r from-${platform.color}-500 to-${platform.color}-600 text-white hover:shadow-md`}>
                      Explore {platform.label.split(' ')[0]}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Integration Benefits */}
        <div className="bg-gradient-to-br from-blue-500/10 via-green-500/10 to-purple-500/10 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 dark:border-gray-700/50">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                Seamless Integration
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                All modules work together in perfect harmony
              </p>
              
              <div className="space-y-3">
                {[
                  'Real-time data sync across all modules',
                  'Automatic reporting and analytics',
                  'Unified customer insights',
                  'Cross-platform access and updates'
                ].map((benefit, i) => (
                  <div key={i} className="flex items-center gap-3" data-aos="fade-right" data-aos-delay={i * 50}>
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700 dark:text-gray-300">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative h-64">
              {/* Simplified integration visualization */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  {/* Center hub */}
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-green-600 flex items-center justify-center animate-pulse shadow-xl">
                    <div className="w-12 h-12 rounded-full bg-white/20" />
                  </div>

                  {/* Orbiting nodes */}
                  {['POS', 'Inventory', 'Finance', 'Customers'].map((node, i) => {
                    const angle = (i / 4) * Math.PI * 2 + Date.now() * 0.0005;
                    const radius = 100;
                    const x = Math.cos(angle) * radius;
                    const y = Math.sin(angle) * radius;
                    
                    return (
                      <div
                        key={node}
                        className="absolute top-1/2 left-1/2 w-14 h-14 rounded-xl bg-white dark:bg-gray-800 shadow-lg flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2"
                        style={{
                          transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                        }}
                      >
                        <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{node}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom animations */}
      <style jsx global>{`
        @keyframes spin-slow {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        
        .line-clamp-1 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 1;
        }
        
        .line-clamp-2 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
        }
      `}</style>
    </section>
  );
}