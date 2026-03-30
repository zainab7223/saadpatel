"use client";

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Smartphone, Mail, LogOut, ShieldCheck } from 'lucide-react';
import { showSuccess } from '@/utils/toast';

const ProfilePage = () => {
  const { user, verifyMobile, logout } = useAuth();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [showOtp, setShowOtp] = useState(false);

  const handleSendOtp = () => {
    if (!phoneNumber) return;
    setShowOtp(true);
    showSuccess("Verification code sent to your mobile!");
  };

  const handleVerify = () => {
    if (!otp) return;
    verifyMobile();
    showSuccess("Mobile number verified! 3 credits added to your account.");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50 pb-20 md:pt-20">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 text-left">Account Settings</h1>
          <p className="text-slate-500 text-left">Manage your profile and verification status.</p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="md:col-span-2 space-y-6">
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle>Mobile Verification</CardTitle>
                <CardDescription>Verify your mobile number to receive 3 free video credits.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {user.isVerified ? (
                  <div className="flex items-center gap-3 rounded-lg bg-green-50 p-4 text-green-700">
                    <ShieldCheck className="h-6 w-6" />
                    <div>
                      <p className="font-bold">Verified</p>
                      <p className="text-sm">Your mobile number is verified and credits are active.</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {!showOtp ? (
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <div className="flex gap-2">
                          <Input 
                            id="phone" 
                            placeholder="+1 (555) 000-0000" 
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                          />
                          <Button onClick={handleSendOtp}>Send Code</Button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <Label htmlFor="otp">Enter 6-digit Code</Label>
                        <div className="flex gap-2">
                          <Input 
                            id="otp" 
                            placeholder="000000" 
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                          />
                          <Button onClick={handleVerify}>Verify</Button>
                        </div>
                        <Button variant="link" className="px-0 text-xs" onClick={() => setShowOtp(false)}>
                          Resend code
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input defaultValue={user.name} />
                  </div>
                  <div className="space-y-2">
                    <Label>Email Address</Label>
                    <div className="flex items-center gap-2 rounded-md border bg-slate-50 px-3 py-2 text-sm text-slate-500">
                      <Mail className="h-4 w-4" />
                      {user.email}
                    </div>
                  </div>
                </div>
                <Button className="rounded-full">Save Changes</Button>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle>Subscription</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Current Plan</span>
                  <Badge variant="secondary">Free Starter</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Credits Left</span>
                  <span className="font-bold">{user.credits} / 3</span>
                </div>
                <Button variant="outline" className="w-full">Manage Billing</Button>
              </CardContent>
            </Card>

            <Button variant="destructive" className="w-full gap-2" onClick={logout}>
              <LogOut className="h-4 w-4" /> Sign Out
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProfilePage;