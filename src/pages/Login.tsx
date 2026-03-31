"use client";

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Video, Mail, Smartphone, ArrowRight, ShieldCheck } from 'lucide-react';
import { showSuccess, showError } from '@/utils/toast';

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
    showSuccess(`OTP sent to your ${loginType}! (Use 123456)`);
  };

  const handleVerify = () => {
    if (otp === '123456') {
      verifyOtp(otp);
      showSuccess("Login successful!");
      navigate('/');
    } else {
      showError("Invalid OTP. Try 123456");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <Card className="w-full max-w-md border-none shadow-2xl overflow-hidden">
        <div className="bg-primary p-8 text-center text-white">
          <div className="flex justify-center mb-4">
            <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md">
              <Video className="h-8 w-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold">TubeAI</CardTitle>
          <p className="text-white/70 text-sm mt-2">Your AI Video Companion</p>
        </div>

        <CardContent className="p-8">
          {step === 'input' ? (
            <div className="space-y-6">
              <Tabs defaultValue="email" onValueChange={(v) => setLoginType(v as any)}>
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="email" className="gap-2">
                    <Mail className="h-4 w-4" /> Email
                  </TabsTrigger>
                  <TabsTrigger value="mobile" className="gap-2">
                    <Smartphone className="h-4 w-4" /> Mobile
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="email" className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="name@example.com" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </TabsContent>

                <TabsContent value="mobile" className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Mobile Number</Label>
                    <Input 
                      id="phone" 
                      type="tel" 
                      placeholder="+91 98765 43210" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </TabsContent>
              </Tabs>

              <Button className="w-full py-6 rounded-xl text-lg font-bold group" onClick={handleSendOtp}>
                Send OTP <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 text-green-600 mb-2">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold">Verify OTP</h3>
                <p className="text-sm text-slate-500">Enter the 6-digit code sent to your {loginType}</p>
              </div>

              <div className="space-y-4">
                <Input 
                  placeholder="000000" 
                  className="text-center text-2xl tracking-[1em] font-bold py-8"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                />
                <Button className="w-full py-6 rounded-xl text-lg font-bold" onClick={handleVerify}>
                  Verify & Login
                </Button>
                <Button variant="ghost" className="w-full text-slate-500" onClick={() => setStep('input')}>
                  Change {loginType}
                </Button>
              </div>
            </div>
          )}

          <p className="text-center text-xs text-slate-400 mt-8">
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginPage;