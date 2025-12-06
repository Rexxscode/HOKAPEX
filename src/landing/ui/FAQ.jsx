// src/landing/ui/FAQ.jsx - FIXED VERSION
import React, { useState, useEffect } from 'react';
import { 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Search, 
  MessageSquare,
  Shield,
  CreditCard,
  Smartphone,
  Users,
  Database,
  Globe,
  Clock,
  Download,
  Upload,
  Zap,
  Lock,
  Award,
  Star,
  TrendingUp,
  BarChart,
  BookOpen,
  Headphones,
  Mail,
  Phone,
  MessageCircle,
  FileText,
  Settings,
  Cloud,
  Server,
  ArrowRight,
  Play
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useInView } from 'react-intersection-observer';

export default function FAQ() {
  const { theme } = useTheme();
  const [openIndex, setOpenIndex] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedFAQ, setSelectedFAQ] = useState(0);
  
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const categories = [
    { id: 'cat-all', name: 'All Questions', icon: HelpCircle, count: 24 },
    { id: 'cat-getting-started', name: 'Getting Started', icon: Zap, count: 6 },
    { id: 'cat-pricing', name: 'Pricing & Billing', icon: CreditCard, count: 5 },
    { id: 'cat-security', name: 'Security & Privacy', icon: Shield, count: 4 },
    { id: 'cat-features', name: 'Features & Usage', icon: Settings, count: 6 },
    { id: 'cat-support', name: 'Support & Help', icon: Headphones, count: 3 },
  ];

  const faqs = [
    {
      id: 'faq-1',
      question: 'Is there a free trial available?',
      answer: 'Yes! We offer a 30-day free trial with full access to all features, including advanced analytics, team collaboration tools, and multi-platform access. No credit card required to start.',
      category: 'pricing',
      popularity: 98,
      readTime: '2 min',
      related: ['How do I upgrade from free trial?', 'What happens after trial ends?']
    },
    {
      id: 'faq-2',
      question: 'Can I cancel my subscription anytime?',
      answer: 'Absolutely. You can cancel your subscription at any time through your account settings. There are no cancellation fees, and you\'ll continue to have access until the end of your current billing period.',
      category: 'pricing',
      popularity: 96,
      readTime: '1 min',
      related: ['How do I cancel my subscription?', 'Do you offer refunds?']
    },
    {
      id: 'faq-3',
      question: 'Is there a mobile app available?',
      answer: 'Yes! We have native mobile apps for both iOS and Android devices. The apps include all core features like inventory management, sales tracking, and real-time notifications. You can download them from the App Store or Google Play Store.',
      category: 'features',
      popularity: 94,
      readTime: '1 min',
      related: ['Does the mobile app work offline?', 'Are all features available on mobile?']
    },
    {
      id: 'faq-4',
      question: 'How secure is my business data?',
      answer: 'Your data security is our top priority. We use military-grade 256-bit encryption, regular automated backups, and comply with GDPR and other data protection regulations. All data is stored in secure, SOC 2 Type II certified data centers.',
      category: 'security',
      popularity: 99,
      readTime: '3 min',
      related: ['Do you perform security audits?', 'How often are backups performed?']
    },
    {
      id: 'faq-5',
      question: 'Can I import my existing data?',
      answer: 'Yes! We support importing data from various formats including Excel, CSV, and QuickBooks. Our guided import wizard makes the process smooth and our support team is available to assist with large or complex data migrations.',
      category: 'getting-started',
      popularity: 92,
      readTime: '2 min',
      related: ['What file formats are supported?', 'How long does data import take?']
    },
    {
      id: 'faq-6',
      question: 'Do you offer multi-user access?',
      answer: 'Yes, all plans support multiple users. You can create unlimited user accounts with different permission levels (admin, manager, staff). Role-based access control ensures team members only see what they need.',
      category: 'features',
      popularity: 91,
      readTime: '2 min',
      related: ['How do I add team members?', 'What permission levels are available?']
    },
    {
      id: 'faq-7',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, MasterCard, American Express), bank transfers, and popular digital wallets including GoPay, OVO, and DANA in Indonesia. All payments are processed securely through PCI-DSS compliant payment gateways.',
      category: 'pricing',
      popularity: 95,
      readTime: '1 min',
      related: ['Are there transaction fees?', 'Do you accept PayPal?']
    },
    {
      id: 'faq-8',
      question: 'Is offline mode available?',
      answer: 'Yes! Our mobile and desktop apps offer full offline functionality. You can continue managing your business even without internet connection, and all changes will automatically sync when you\'re back online.',
      category: 'features',
      popularity: 93,
      readTime: '2 min',
      related: ['How does offline sync work?', 'What features work offline?']
    },
    {
      id: 'faq-9',
      question: 'Do you provide customer support?',
      answer: 'We offer 24/7 customer support via live chat, email, and phone for paid plans. Free users have access to our comprehensive knowledge base and community forum. Average response time is under 5 minutes for premium support.',
      category: 'support',
      popularity: 97,
      readTime: '1 min',
      related: ['What are your support hours?', 'Do you offer dedicated support?']
    },
    {
      id: 'faq-10',
      question: 'Can I customize the platform for my business?',
      answer: 'Yes! We offer extensive customization options including custom fields, workflows, reports, and even white-label solutions for enterprise clients. Our API also allows for deep integration with your existing systems.',
      category: 'features',
      popularity: 90,
      readTime: '3 min',
      related: ['Do you offer API access?', 'Can I change the interface colors?']
    },
    {
      id: 'faq-11',
      question: 'How does data backup work?',
      answer: 'We perform automatic daily backups of all customer data, with 30-day retention. Additionally, we maintain real-time replication across multiple geographic locations to ensure data durability and quick recovery in case of emergencies.',
      category: 'security',
      popularity: 98,
      readTime: '2 min',
      related: ['Can I download my own backups?', 'How long are backups kept?']
    },
    {
      id: 'faq-12',
      question: 'Is there a limit on data storage?',
      answer: 'Free plans include 5GB of storage, Professional plans get 100GB, and Enterprise plans have unlimited storage. All file uploads count toward storage, including product images, documents, and reports.',
      category: 'pricing',
      popularity: 89,
      readTime: '1 min',
      related: ['What file types are supported?', 'How can I check my storage usage?']
    }
  ];

  const popularFAQs = faqs.sort((a, b) => b.popularity - a.popularity).slice(0, 4);
  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = searchQuery === '' || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || 
      categories.find(cat => cat.name === activeCategory)?.id.includes(faq.category);
    
    return matchesSearch && matchesCategory;
  });

  const stats = [
    { id: 'stat-1', value: '24/7', label: 'Support Available', icon: Headphones },
    { id: 'stat-2', value: '<5 min', label: 'Avg Response Time', icon: Clock },
    { id: 'stat-3', value: '98%', label: 'Satisfaction Rate', icon: Star },
    { id: 'stat-4', value: '10k+', label: 'Questions Answered', icon: MessageSquare },
  ];

  const supportOptions = [
    { id: 'support-1', type: 'Live Chat', icon: MessageCircle, response: 'Instant', availability: '24/7' },
    { id: 'support-2', type: 'Email', icon: Mail, response: 'Within 2 hours', availability: '24/7' },
    { id: 'support-3', type: 'Phone', icon: Phone, response: 'Within 15 min', availability: 'Business Hours' },
    { id: 'support-4', type: 'Community', icon: Users, response: 'Varies', availability: 'Always' },
  ];

  const handleFAQClick = (index, id) => {
    setOpenIndex(openIndex === index ? null : index);
    setSelectedFAQ(index);
  };

  const handleCategoryClick = (categoryName) => {
    setActiveCategory(categoryName);
    setSearchQuery('');
    setOpenIndex(null);
  };

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    setOpenIndex(null);
  };

  return (
    <section 
      id="faq" 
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
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-green-500/5 to-emerald-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        
        {/* Pattern overlay */}
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(${theme === 'dark' ? '#64748b' : '#94a3b8'} 1px, transparent 1px)`,
            backgroundSize: '30px 30px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-200/30 dark:border-blue-700/30">
            <HelpCircle className="w-4 h-4 text-blue-500" />
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              HAVE QUESTIONS? WE HAVE ANSWERS
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-[length:200%_auto] animate-gradient">
              Frequently Asked Questions
            </span>
            <br />
            <span className="text-gray-800 dark:text-gray-100">
              Everything You Need to Know
            </span>
          </h2>

          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Find quick answers to common questions. Can't find what you're looking for? 
            Our support team is always ready to help.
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
                  <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/10 to-purple-500/10">
                    <Icon className="w-5 h-5 text-blue-500 dark:text-blue-400" />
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

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search for answers (e.g., 'billing', 'security', 'features')..."
              value={searchQuery}
              onChange={handleSearch}
              className="w-full pl-12 pr-4 py-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-2xl border-2 border-gray-200/50 dark:border-gray-700/50 focus:border-blue-500 dark:focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-gray-900 dark:text-white"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                Clear
              </button>
            )}
          </div>
          {searchQuery && (
            <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              Found {filteredFAQs.length} results for "{searchQuery}"
            </div>
          )}
        </div>

        {/* Categories */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Browse by Category
            </h3>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.name;
              
              return (
                <button
                  key={category.id}
                  onClick={() => handleCategoryClick(category.name)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                      : 'bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 backdrop-blur-sm'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-medium">{category.name}</span>
                  <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                    isActive ? 'bg-white/20' : 'bg-gray-200 dark:bg-gray-700'
                  }`}>
                    {category.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* FAQ List */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {filteredFAQs.map((faq, index) => {
                const isOpen = openIndex === index;
                
                return (
                  <div 
                    key={faq.id}
                    className={`bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-2xl border-2 transition-all duration-300 overflow-hidden ${
                      isOpen 
                        ? 'border-blue-400/50 dark:border-blue-500/50 shadow-lg' 
                        : 'border-gray-200/50 dark:border-gray-700/50 hover:border-blue-300/50 dark:hover:border-blue-700/50'
                    }`}
                  >
                    <button
                      className="w-full p-6 text-left flex justify-between items-center transition-colors hover:bg-gray-50/50 dark:hover:bg-gray-800/50"
                      onClick={() => handleFAQClick(index, faq.id)}
                    >
                      <div className="flex-1 pr-8">
                        <div className="flex items-center gap-3 mb-2">
                          <div className={`w-2 h-2 rounded-full ${isOpen ? 'bg-blue-500' : 'bg-gray-300'}`} />
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            {faq.question}
                          </h3>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                          <span className="flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" />
                            {faq.popularity}% helpful
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {faq.readTime} read
                          </span>
                        </div>
                      </div>
                      <div className={`p-2 rounded-lg transition-colors ${
                        isOpen 
                          ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' 
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                      }`}>
                        {isOpen ? (
                          <ChevronUp className="w-5 h-5" />
                        ) : (
                          <ChevronDown className="w-5 h-5" />
                        )}
                      </div>
                    </button>
                    
                    {isOpen && (
                      <div className="p-6 pt-0 border-t border-gray-200/50 dark:border-gray-700/50">
                        <div className="pl-4 border-l-2 border-blue-500">
                          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                            {faq.answer}
                          </p>
                          
                          {faq.related && faq.related.length > 0 && (
                            <div className="mt-4 pt-4 border-t border-gray-200/30 dark:border-gray-700/30">
                              <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                                Related Questions:
                              </h4>
                              <ul className="space-y-1">
                                {faq.related.map((related, i) => (
                                  <li key={`${faq.id}-related-${i}`} className="flex items-center gap-2 text-sm">
                                    <div className="w-1 h-1 rounded-full bg-gray-400" />
                                    <span className="text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">
                                      {related}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            
            {/* No results message */}
            {filteredFAQs.length === 0 && (
              <div className="text-center py-12">
                <HelpCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  No results found
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  We couldn't find any answers matching "{searchQuery}"
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('All');
                  }}
                  className="px-6 py-2 rounded-lg font-medium bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:shadow-lg transition-all"
                >
                  View All Questions
                </button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Most Popular Questions */}
            <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-blue-500" />
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  Most Popular Questions
                </h3>
              </div>
              <ul className="space-y-3">
                {popularFAQs.map((faq) => (
                  <li key={`popular-${faq.id}`}>
                    <button
                      onClick={() => {
                        const index = faqs.findIndex(f => f.id === faq.id);
                        setSelectedFAQ(index);
                        setOpenIndex(index);
                      }}
                      className="w-full text-left p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500/10 to-purple-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                            {faq.popularity}%
                          </span>
                        </div>
                        <span className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                          {faq.question}
                        </span>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support Options */}
            <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50">
              <div className="flex items-center gap-2 mb-4">
                <Headphones className="w-5 h-5 text-green-500" />
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  Get Help Faster
                </h3>
              </div>
              <ul className="space-y-4">
                {supportOptions.map((option) => {
                  const Icon = option.icon;
                  return (
                    <li key={option.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50/50 dark:bg-gray-800/50">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/10 to-purple-500/10">
                          <Icon className="w-4 h-4 text-blue-500" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">
                            {option.type}
                          </div>
                          <div className="text-xs text-gray-600 dark:text-gray-400">
                            {option.response}
                          </div>
                        </div>
                      </div>
                      <div className="text-xs px-2 py-1 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                        {option.availability}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Quick Links */}
            <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-purple-500" />
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  Quick Links
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button className="p-3 rounded-lg bg-gradient-to-br from-blue-500/5 to-purple-500/5 hover:from-blue-500/10 hover:to-purple-500/10 transition-all border border-gray-200/50 dark:border-gray-700/50">
                  <div className="flex flex-col items-center text-center">
                    <FileText className="w-5 h-5 text-blue-500 mb-1" />
                    <span className="text-xs font-medium text-gray-900 dark:text-white">Documentation</span>
                  </div>
                </button>
                <button className="p-3 rounded-lg bg-gradient-to-br from-blue-500/5 to-purple-500/5 hover:from-blue-500/10 hover:to-purple-500/10 transition-all border border-gray-200/50 dark:border-gray-700/50">
                  <div className="flex flex-col items-center text-center">
                    <Download className="w-5 h-5 text-green-500 mb-1" />
                    <span className="text-xs font-medium text-gray-900 dark:text-white">Download Apps</span>
                  </div>
                </button>
                <button className="p-3 rounded-lg bg-gradient-to-br from-blue-500/5 to-purple-500/5 hover:from-blue-500/10 hover:to-purple-500/10 transition-all border border-gray-200/50 dark:border-gray-700/50">
                  <div className="flex flex-col items-center text-center">
                    <BarChart className="w-5 h-5 text-yellow-500 mb-1" />
                    <span className="text-xs font-medium text-gray-900 dark:text-white">API Docs</span>
                  </div>
                </button>
                <button className="p-3 rounded-lg bg-gradient-to-br from-blue-500/5 to-purple-500/5 hover:from-blue-500/10 hover:to-purple-500/10 transition-all border border-gray-200/50 dark:border-gray-700/50">
                  <div className="flex flex-col items-center text-center">
                    <Users className="w-5 h-5 text-purple-500 mb-1" />
                    <span className="text-xs font-medium text-gray-900 dark:text-white">Community</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Still Have Questions? */}
            <div className="bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-blue-500/10 rounded-2xl p-6 border border-blue-200/30 dark:border-blue-700/30">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                Still Have Questions?
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                Can't find the answer you're looking for? Our support team is here to help.
              </p>
              <button className="w-full py-3 rounded-lg font-medium bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:shadow-lg transition-all flex items-center justify-center gap-2">
                <MessageCircle className="w-4 h-4" />
                Contact Support
              </button>
              <div className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
                Average response time: <span className="font-semibold">under 5 minutes</span>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Resources */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              More Resources
            </h3>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Explore our comprehensive knowledge base and learning materials
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50 hover:border-blue-300/50 dark:hover:border-blue-700/50 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg bg-gradient-to-br from-blue-500/10 to-purple-500/10">
                  <BookOpen className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Knowledge Base</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">300+ articles</p>
                </div>
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Detailed guides, tutorials, and best practices for getting the most out of our platform.
              </p>
              <button className="text-blue-600 dark:text-blue-400 font-medium flex items-center gap-2">
                Browse Articles
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50 hover:border-blue-300/50 dark:hover:border-blue-700/50 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg bg-gradient-to-br from-green-500/10 to-emerald-500/10">
                  <Play className="w-6 h-6 text-green-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Video Tutorials</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">50+ videos</p>
                </div>
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Step-by-step video guides covering setup, features, and advanced workflows.
              </p>
              <button className="text-blue-600 dark:text-blue-400 font-medium flex items-center gap-2">
                Watch Videos
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50 hover:border-blue-300/50 dark:hover:border-blue-700/50 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg bg-gradient-to-br from-purple-500/10 to-pink-500/10">
                  <Users className="w-6 h-6 text-purple-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Community Forum</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">10k+ members</p>
                </div>
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Connect with other users, share tips, and get help from our active community.
              </p>
              <button className="text-blue-600 dark:text-blue-400 font-medium flex items-center gap-2">
                Join Community
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-blue-500/20" />
          
          <div className="relative p-8 md:p-12 text-center">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-white/20 dark:bg-gray-900/20 backdrop-blur-sm">
              <Award className="w-4 h-4 text-blue-500" />
              <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                STILL NEED HELP?
              </span>
            </div>
            
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Can't Find What You're Looking For?
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
              Our support team is ready to assist you with any questions or issues you may have.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 rounded-xl font-semibold bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:shadow-lg hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2">
                <MessageCircle className="w-5 h-5" />
                Start Live Chat
              </button>
              <button className="px-8 py-3 rounded-xl font-semibold bg-white/90 dark:bg-gray-800/90 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 border border-gray-300 dark:border-gray-600">
                <Mail className="w-4 h-4 mr-2" />
                Send Email
              </button>
            </div>
            
            <div className="mt-8 grid grid-cols-3 gap-4 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-xl font-bold text-gray-900 dark:text-white">24/7</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Support Available</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-gray-900 dark:text-white">98%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Satisfaction Rate</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-gray-900 dark:text-white">{"<5 min"}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Response Time</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed CSS - Simple Version */}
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