"use client";

import React from 'react';
import { Play } from 'lucide-react';

const Logo = ({ className = "h-8 w-8" }: { className?: string }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Outer Glow/Ring */}
      <div className="absolute inset-0 bg-primary/20 rounded-xl blur-sm animate-pulse" />
      
      {/* Main Shape */}
      <div className="relative h-full w-full bg-gradient-to-br from-primary to-indigo-600 rounded-xl flex items-center justify-center shadow-lg transform rotate-3 hover:rotate-0 transition-transform duration-300">
        <Play className="text-white fill-white h-1/2 w-1/2 ml-0.5" />
        
        {/* Sparkle Effect */}
        <div className="absolute -top-1 -right-1 h-3 w-3 bg-yellow-400 rounded-full border-2 border-white animate-bounce" />
      </div>
    </div>
  );
};

export default Logo;