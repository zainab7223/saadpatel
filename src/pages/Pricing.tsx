"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, Zap, ShieldCheck, Smartphone } from 'lucide-react';

const PricingPage = () => {
  const plans = [
    {
      name: 'Free Starter',
      price: '$0',
      description: 'Perfect for trying out the platform.',
      features: [
        '3 AI Video Credits',
        'Mobile Number Verification Required',
        'Standard Quality',
        'Basic Hook Generator',
      ],
      buttonText: 'Current Plan',
      variant: 'outline' as const,
    },
    {
      name: 'Creator Pro',
      price: '$20',
      videos: '15 videos',
      description: 'For consistent content creators.',
      features: [
        '15 AI Video Credits',
        'High Definition Quality',
        'Advanced Content Calendar',
        'Priority Support',
        'No Watermark',
      ],
      buttonText: 'Upgrade to Pro',
      variant: 'default' as const,
      popular: true,
    },
    {
      name: 'Agency Elite',
      price: '$50',
      videos: '65 videos',
      description: 'For high-volume production.',
      features: [
        '65 AI Video Credits',
        '4K Ultra HD Quality',
        'Custom Brand Kits',
        'API Access',
        'Dedicated Account Manager',
      ],
      buttonText: 'Go Elite',
      variant: 'default' as const,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-20 md:pt-20">
      <Navbar />
      <main className="container mx-auto px-4 py-12">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">Simple, Transparent Pricing</h1>
          <p className="mt-4 text-lg text-slate-500">Choose the plan that fits your content goals.</p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <Card key={plan.name} className={`relative flex flex-col border-none shadow-lg ${plan.popular ? 'ring-2 ring-primary' : ''}`}>
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-bold text-white">
                  MOST POPULAR
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.videos && <span className="text-slate-500">/ {plan.videos}</span>}
                </div>
                <p className="mt-2 text-sm text-slate-500">{plan.description}</p>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-slate-600">
                      <Check className="h-4 w-4 text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button variant={plan.variant} className="w-full rounded-full py-6 text-lg font-semibold">
                  {plan.buttonText}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-16 rounded-2xl bg-white p-8 shadow-sm">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 rounded-full bg-blue-50 p-3">
                <Smartphone className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-bold">Mobile Verified</h3>
              <p className="text-sm text-slate-500">Verify your number to unlock your first 3 free videos.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 rounded-full bg-yellow-50 p-3">
                <Zap className="h-6 w-6 text-yellow-600" />
              </div>
              <h3 className="font-bold">Instant Generation</h3>
              <p className="text-sm text-slate-500">AI processes your videos in minutes, not hours.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 rounded-full bg-green-50 p-3">
                <ShieldCheck className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-bold">Secure Payments</h3>
              <p className="text-sm text-slate-500">Safe and encrypted transactions via Stripe.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PricingPage;