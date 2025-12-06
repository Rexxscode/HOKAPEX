// src/landing/components/Card.jsx (NEW)
import React from 'react';

const Card = ({ children, className = "", popular = false }) => {
  return (
    <div className={`relative bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm p-6 ${className}`}>
      {popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-xs font-semibold px-4 py-1.5 rounded-full shadow-md">
          MOST POPULAR
        </div>
      )}
      {children}
    </div>
  );
};

export default Card;  // ← PASTIKAN ADA INI