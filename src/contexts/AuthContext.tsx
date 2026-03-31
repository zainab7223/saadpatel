"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { showSuccess } from '@/utils/toast';

interface User {
  id: string;
  email?: string;
  phone?: string;
  name: string;
  isVerified: boolean;
  credits: number;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  generatedOtp: string | null;
  sendOtp: (identifier: string, type: 'email' | 'mobile') => void;
  verifyOtp: (otp: string) => boolean;
  logout: () => void;
  useCredit: () => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [tempIdentifier, setTempIdentifier] = useState<{ val: string, type: 'email' | 'mobile' } | null>(null);
  const [generatedOtp, setGeneratedOtp] = useState<string | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('viraai_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const sendOtp = (identifier: string, type: 'email' | 'mobile') => {
    // Generate a unique 6-digit OTP
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(newOtp);
    setTempIdentifier({ val: identifier, type });
    
    // In a real app, this would call an API. For now, we show it in a toast.
    console.log(`[ViraAI] OTP for ${identifier}: ${newOtp}`);
    setTimeout(() => {
      showSuccess(`Your unique OTP is: ${newOtp}`);
    }, 500);
  };

  const verifyOtp = (otp: string) => {
    if (otp === generatedOtp && tempIdentifier) {
      const mockUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        email: tempIdentifier.type === 'email' ? tempIdentifier.val : undefined,
        phone: tempIdentifier.type === 'mobile' ? tempIdentifier.val : undefined,
        name: tempIdentifier.val.split('@')[0] || 'Creator',
        isVerified: true,
        credits: 3,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${tempIdentifier.val}`
      };
      setUser(mockUser);
      localStorage.setItem('viraai_user', JSON.stringify(mockUser));
      setGeneratedOtp(null);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('viraai_user');
  };

  const useCredit = () => {
    if (user && user.credits > 0) {
      const updatedUser = { ...user, credits: user.credits - 1 };
      setUser(updatedUser);
      localStorage.setItem('viraai_user', JSON.stringify(updatedUser));
      return true;
    }
    return false;
  };

  return (
    <AuthContext.Provider value={{ user, generatedOtp, sendOtp, verifyOtp, logout, useCredit }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};