"use client";

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Mail, Smartphone, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { showSuccess, showError } from '@/utils/toast';
import Logo from '@/components/Logo';

const LoginPage = () => {
  const { sendOtp, verifyOtp } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState<'input' | 'otp'>('input');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [loginType, setLoginType] = useState<'email' | 'mobile'>('email');

  const handleSendOtp = () => {
    const identifier = loginType === 'email' ? email : phone;
    if (!identifier) {
      showError(`Please enter your ${loginType}`);
      return;
    }
    sendOtp(identifier, loginType);
    setStep('otp');
  };

  const handleVerify = () => {
    const success = verifyOtp(otp);
    if (success) {
      showSuccess("Welcome to ViraAI!");
      navigate('/');
    } else {
      showError("Invalid OTP. Please check the code sent to you.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <Card className="w-full max-w-md border-none shadow-2xl overflow-hidden bg-white">
        <div className="bg-slate-900 p-10 text-center text-white relative overflow-hidden">
          {/* Background Decoration */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute top-[-10%] left-[-10%] w-40 h-40 bg-primary rounded-full blur-3xl" />
            <div className="absolute bottom-[-10%] right-[-10%] w-40 h-40 bg-indigo-500 rounded-full blur-3xl" />
          </div>

          <div className="flex justify-center mb-6 relative z-10">
            <Logo className="h-16 w-16" />
          </div>
          <h1 className="text-4xl font-black tracking-tighter relative z-10">ViraAI</h1>
          <p className="text-slate-400 text-sm mt-2 font-medium relative z-10">Viral Video Maker</p>
          
          <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest text-yellow-400 border border-white/10">
            <Sparkles className="h-3 w-3" /> AI-Powered Content
          </div>
        </div>

        <CardContent className="p-8">
          {step === 'input' ? (
            <div className="space-y-6">
              <Tabs defaultValue="email" onValueChange={(v) => setLoginType(v as any)}>
                <TabsList className="grid w-full grid-cols-2 mb-6 p-1 bg-slate-100 rounded-xl">
                  <TabsTrigger value="email" className="gap-2 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
                    <Mail className="h-4 w-4" /> Email
                  </TabsTrigger>
                  <TabsTrigger value="mobile" className="gap-2 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
                    <Smartphone className="h-4 w-4" /> Mobile
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="email" className="space-y-4 animate-in fade-in slide-in-from-left-2 duration-300">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-slate-600 font-semibold">Email Address</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="name@example.com" 
                      className="h-12 rounded-xl border-slate-200 focus:ring-primary"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </TabsContent>

                <TabsContent value="mobile" className="space-y-4 animate-in fade-in slide-in-from-right-2 duration-300">
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-slate-600 font-semibold">Mobile Number</Label>
                    <Input 
                      id="phone" 
                      type="tel" 
                      placeholder="+91 98765 43210" 
                      className="h-12 rounded-xl border-slate-200 focus:ring-primary"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </TabsContent>
              </Tabs>

              <Button className="w-full py-7 rounded-2xl text-lg font-bold group shadow-lg shadow-primary/20" onClick={handleSendOtp}>
                Get Unique OTP <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          ) : (
            <div className="space-y-6 animate-in zoom-in-95 duration-300">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-green-50 text-green-600 mb-2 border border-green-100">
                  <ShieldCheck className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Verify Identity</h3>
                <p className="text-sm text-slate-500">Enter the 6-digit code sent to your {loginType}</p>
              </div>

              <div className="space-y-4">
                <Input 
                  placeholder="000000" 
                  className="text-center text-3xl tracking-[0.5em] font-black py-8 rounded-2xl border-2 border-slate-100 focus:border-primary"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                />
                <Button className="w-full py-7 rounded-2xl text-lg font-bold shadow-lg shadow-primary/20" onClick={handleVerify}>
                  Verify & Start Creating
                </Button>
                <Button variant="ghost" className="w-full text-slate-400 hover:text-slate-600" onClick={() => setStep('input')}>
                  Change {loginType}
                </Button>
              </div>
            </div>
          )}

          <p className="text-center text-[10px] text-slate-400 mt-8 uppercase tracking-widest font-bold">
            Secure Login by ViraAI Cloud
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginPage;