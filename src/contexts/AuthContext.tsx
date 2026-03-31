"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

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
  sendOtp: (identifier: string, type: 'email' | 'mobile') => void;
  verifyOtp: (otp: string) => void;
  logout: () => void;
  useCredit: () => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [tempIdentifier, setTempIdentifier] = useState<{ val: string, type: 'email' | 'mobile' } | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('tubeai_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const sendOtp = (identifier: string, type: 'email' | 'mobile') => {
    // Simulate sending OTP
    setTempIdentifier({ val: identifier, type });
    console.log(`OTP sent to ${identifier} via ${type}`);
  };

  const verifyOtp = (otp: string) => {
    if (otp === '123456' && tempIdentifier) {
      const mockUser: User = {
        id: '1',
        email: tempIdentifier.type === 'email' ? tempIdentifier.val : undefined,
        phone: tempIdentifier.type === 'mobile' ? tempIdentifier.val : undefined,
        name: tempIdentifier.val.split('@')[0] || 'Creator',
        isVerified: true,
        credits: 3,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${tempIdentifier.val}`
      };
      setUser(mockUser);
      localStorage.setItem('tubeai_user', JSON.stringify(mockUser));
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('tubeai_user');
  };

  const useCredit = () => {
    if (user && user.credits > 0) {
      const updatedUser = { ...user, credits: user.credits - 1 };
      setUser(updatedUser);
      localStorage.setItem('tubeai_user', JSON.stringify(updatedUser));
      return true;
    }
    return false;
  };

  return (
    <AuthContext.Provider value={{ user, sendOtp, verifyOtp, logout, useCredit }}>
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