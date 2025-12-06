// src/landing/components/Footer.jsx
import { 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram, 
  Phone, 
  Mail, 
  MapPin,
  Building,
  PieChart,
  Users,
  Smartphone,
  FileText,
  Moon,
  Sun
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { theme, toggleTheme, isDark } = useTheme();
  
  return (
    <footer className="bg-white dark:bg-gray-900 text-gray-800 dark:text-white transition-colors duration-300">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          
          {/* Company Info Column */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="bg-blue-600 dark:bg-blue-500 w-10 h-10 rounded-lg flex items-center justify-center">
                  <span className="font-bold text-xl text-white">H</span>
                </div>
                <h3 className="text-2xl font-bold">Hokapex</h3>
              </div>
              
              {/* Theme Toggle Button */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              >
                {isDark ? (
                  <Sun size={20} className="text-yellow-300" />
                ) : (
                  <Moon size={20} className="text-gray-700" />
                )}
              </button>
            </div>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Integrated business management platform for SMEs. Complete solution to manage your operations, finances, and customers in one place.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white transition-colors duration-300" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-blue-400 dark:hover:text-white transition-colors duration-300" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-blue-700 dark:hover:text-white transition-colors duration-300" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-pink-600 dark:hover:text-white transition-colors duration-300" aria-label="Instagram">
                <Instagram size={20} />
              </a>
            </div>
          </div>
          
          {/* Quick Links Column */}
          <div>
            <h4 className="text-xl font-semibold mb-6 pb-2 border-b border-gray-300 dark:border-gray-700">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition-colors duration-300 hover:pl-2 block">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition-colors duration-300 hover:pl-2 block">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition-colors duration-300 hover:pl-2 block">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition-colors duration-300 hover:pl-2 block">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition-colors duration-300 hover:pl-2 block">
                  Blog
                </a>
              </li>
            </ul>
          </div>
          
          {/* Solutions Column */}
          <div>
            <h4 className="text-xl font-semibold mb-6 pb-2 border-b border-gray-300 dark:border-gray-700">Solutions</h4>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <Building size={16} className="text-blue-500 dark:text-blue-400 flex-shrink-0" />
                <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition-colors duration-300">
                  Inventory Management
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <FileText size={16} className="text-blue-500 dark:text-blue-400 flex-shrink-0" />
                <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition-colors duration-300">
                  Accounting & Finance
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Users size={16} className="text-blue-500 dark:text-blue-400 flex-shrink-0" />
                <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition-colors duration-300">
                  Customer Management (CRM)
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <PieChart size={16} className="text-blue-500 dark:text-blue-400 flex-shrink-0" />
                <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition-colors duration-300">
                  Analytics & Reports
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Smartphone size={16} className="text-blue-500 dark:text-blue-400 flex-shrink-0" />
                <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition-colors duration-300">
                  Mobile Application
                </a>
              </li>
            </ul>
          </div>
          
          {/* Contact Info Column */}
          <div>
            <h4 className="text-xl font-semibold mb-6 pb-2 border-b border-gray-300 dark:border-gray-700">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="text-blue-500 dark:text-blue-400 mt-1 flex-shrink-0" size={18} />
                <span className="text-gray-600 dark:text-gray-300">
                  Jl. Sudirman No. 123, Central Jakarta<br />
                  DKI Jakarta, Indonesia
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-blue-500 dark:text-blue-400 flex-shrink-0" size={18} />
                <a href="tel:+62211234567" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition-colors duration-300">
                  +62 21 1234 567
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="text-blue-500 dark:text-blue-400 flex-shrink-0" size={18} />
                <a href="mailto:info@hokapex.com" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition-colors duration-300">
                  info@hokapex.com
                </a>
              </li>
            </ul>
            
            {/* Newsletter Subscription */}
            <div className="mt-8 pt-6 border-t border-gray-300 dark:border-gray-700">
              <p className="text-gray-600 dark:text-gray-300 mb-3">Subscribe to our newsletter</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white px-4 py-2 rounded-l-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500 border border-gray-300 dark:border-gray-700"
                  aria-label="Email for newsletter subscription"
                />
                <button className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 px-4 py-2 rounded-r-lg transition-colors duration-300 font-medium text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Divider */}
        <div className="border-t border-gray-300 dark:border-gray-800 my-8"></div>
        
        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-6">
          <div className="mb-4 md:mb-0">
            <p className="text-gray-500 dark:text-gray-400">
              © {currentYear} Hokapex. All rights reserved.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 text-gray-500 dark:text-gray-400 text-sm">
            <a href="#" className="hover:text-blue-600 dark:hover:text-white transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-blue-600 dark:hover:text-white transition-colors duration-300">
              Terms & Conditions
            </a>
            <a href="#" className="hover:text-blue-600 dark:hover:text-white transition-colors duration-300">
              Cookie Policy
            </a>
            <a href="#" className="hover:text-blue-600 dark:hover:text-white transition-colors duration-300">
              Sitemap
            </a>
          </div>
        </div>
      </div>
      
      {/* Extra bottom bar for attribution */}
      <div className="bg-gray-50 dark:bg-gray-950 py-4 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-500 dark:text-gray-500 text-sm">
            Business Management Platform for SMEs | Empowering Indonesian SMEs to Grow and Thrive
          </p>
        </div>
      </div>
    </footer>
  );
}