"use client";

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Calendar, Sparkles, LayoutDashboard, 
  User, Zap, FileText, Palette, BarChart3 
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import Logo from './Logo';

const Navbar = () => {
  const location = useLocation();
  
  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Calendar', path: '/calendar', icon: Calendar },
    { name: 'Generator', path: '/generate', icon: Sparkles },
    { name: 'Scripts', path: '/scripts', icon: FileText },
    { name: 'Hooks', path: '/hooks', icon: Zap },
    { name: 'Brand', path: '/brand', icon: Palette },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-white/80 backdrop-blur-xl md:top-0 md:bottom-auto md:border-b md:border-t-0">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 group">
            <Logo className="h-8 w-8" />
            <span className="text-xl font-black tracking-tighter text-slate-900 group-hover:text-primary transition-colors">ViraAI</span>
          </Link>
          
          <div className="flex w-full items-center justify-around md:w-auto md:justify-end md:gap-6 overflow-x-auto no-scrollbar">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex flex-col items-center gap-1 text-[10px] font-bold transition-all hover:text-primary md:flex-row md:text-sm shrink-0 px-2 py-1 rounded-lg",
                  location.pathname === item.path 
                    ? "text-primary bg-primary/5" 
                    : "text-slate-500 hover:bg-slate-50"
                )}
              >
                <item.icon className={cn("h-5 w-5", location.pathname === item.path && "animate-pulse")} />
                <span className="hidden lg:inline">{item.name}</span>
              </Link>
            ))}
            <Link to="/profile" className="shrink-0 ml-2">
              <Button variant="ghost" size="icon" className="rounded-full bg-slate-100 hover:bg-primary hover:text-white transition-all">
                <User className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;