// src/landing/pages/HomePage.jsx (FIXED VERSION)
import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../ui/Hero';
import Features from '../ui/Features';
import Platform from '../ui/Platform';
import Pricing from '../ui/Pricing';
import Testimonials from '../ui/Testimonials';
import HowItWorks from '../ui/HowItWork'; // Perbaiki nama file
import FAQ from '../ui/FAQ';
import CTA from '../ui/CTA'; // Uncomment atau hapus jika tidak ada

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      
      <main>
        <Hero id="home" />
        <Features id="features" />
        <Platform id="platform" />
        <Pricing id="pricing" />
        <Testimonials id="testimonials" />
        <HowItWorks id="how-it-works" />
        <FAQ id="faq" />
        {/* Uncomment baris berikut jika file CTA.jsx sudah ada */}
        <CTA id="cta" />
      </main>
      
      <Footer />
    </div>
  );
}