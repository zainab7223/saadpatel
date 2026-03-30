"use client";

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Video, Calendar, Sparkles, LayoutDashboard, User, Zap, FileText, Palette } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  const location = useLocation();
  
  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Calendar', path: '/calendar', icon: Calendar },
    { name: 'Generator', path: '/generate', icon: Sparkles },
    { name: 'Scripts', path: '/scripts', icon: FileText },
    { name: 'Hooks', path: '/hooks', icon: Zap },
    { name: 'Brand', path: '/brand', icon: Palette },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/80 backdrop-blur-lg md:top-0 md:bottom-auto md:border-b md:border-t-0">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="hidden items-center gap-2 md:flex">
            <Video className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold tracking-tight">TubeAI</span>
          </div>
          
          <div className="flex w-full items-center justify-around md:w-auto md:justify-end md:gap-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex flex-col items-center gap-1 text-xs font-medium transition-colors hover:text-primary md:flex-row md:text-sm",
                  location.pathname === item.path ? "text-primary" : "text-muted-foreground"
                )}
              >
                <item.icon className="h-5 w-5" />
                <span className="hidden lg:inline">{item.name}</span>
              </Link>
            ))}
            <Link to="/profile">
              <Button variant="ghost" size="icon" className="rounded-full">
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