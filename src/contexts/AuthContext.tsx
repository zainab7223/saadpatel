"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
  isVerified: boolean;
  credits: number;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: () => void;
  logout: () => void;
  verifyMobile: () => void;
  useCredit: () => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  // Simulate checking for existing session
  useEffect(() => {
    const savedUser = localStorage.getItem('tubeai_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = () => {
    const mockUser: User = {
      id: '1',
      email: 'user@gmail.com',
      name: 'John Doe',
      isVerified: false,
      credits: 0, // Starts at 0 until verified
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John'
    };
    setUser(mockUser);
    localStorage.setItem('tubeai_user', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('tubeai_user');
  };

  const verifyMobile = () => {
    if (user) {
      const updatedUser = { ...user, isVerified: true, credits: 3 };
      setUser(updatedUser);
      localStorage.setItem('tubeai_user', JSON.stringify(updatedUser));
    }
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
    <AuthContext.Provider value={{ user, login, logout, verifyMobile, useCredit }}>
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