// src/landing/ui/_index.jsx
import React from 'react';

// Buat semua UI components dengan default export
export const Hero = () => <div id="hero">Hero Section</div>;
export const Features = () => <div id="features">Features Section</div>;
export const Platform = () => <div id="platform">Platform Section</div>;
export const Pricing = () => <div id="pricing">Pricing Section</div>;
export const Testimonials = () => <div id="testimonials">Testimonials</div>;
export const HowItWorks = () => <div id="how-it-works">How It Works</div>;
export const FAQ = () => <div id="faq">FAQ Section</div>;
export const CTA = () => <div id="cta">CTA Section</div>;

// Buat default exports juga
export default {
//  Hero,
//  Features,
//  Platform,
  Pricing,
  Testimonials,
  HowItWorks,
  FAQ,
  CTA
};