// src/App.jsx (FIXED)
import React, { useEffect } from "react";
import Navbar from "./landing/components/Navbar";
import { ThemeProvider } from "./landing/contexts/ThemeContext"; // ← PERBAIKI
import "aos/dist/aos.css";
import HomePage from './landing/pages/HomePage';

export default function App() {
  useEffect(() => {
    if (window.AOS) {
      window.AOS.init({
        duration: 1000,
        offset: 120,
        easing: "ease-in-out",
        once: false,
      });
    }
  }, []);

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <Navbar />
        <HomePage/>
      </div>
    </ThemeProvider>
  );
}