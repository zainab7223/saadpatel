"use client";

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Zap, Copy, RefreshCw } from 'lucide-react';
import { showSuccess } from '@/utils/toast';

const HooksPage = () => {
  const [topic, setTopic] = useState('');
  const [hooks, setHooks] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const generateHooks = () => {
    if (!topic) return;
    setIsLoading(true);
    setTimeout(() => {
      setHooks([
        `Stop doing ${topic} the wrong way! Here is why...`,
        `I tried ${topic} for 30 days and this happened.`,
        `The secret to ${topic} that nobody tells you.`,
        `Why 99% of people fail at ${topic}.`,
      ]);
      setIsLoading(false);
    }, 1000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    showSuccess("Hook copied to clipboard!");
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20 md:pt-20">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 text-left">Hook Generator</h1>
          <p className="text-slate-500 text-left">Create viral-worthy hooks for your YouTube Shorts and Videos.</p>
        </div>

        <Card className="mb-8 border-none shadow-md">
          <CardContent className="pt-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-end">
              <div className="flex-1 space-y-2">
                <Label htmlFor="topic">What is your video about?</Label>
                <Input 
                  id="topic" 
                  placeholder="e.g., Productivity, Cooking, Crypto..." 
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                />
              </div>
              <Button onClick={generateHooks} disabled={isLoading} className="rounded-full px-8">
                {isLoading ? <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> : <Zap className="mr-2 h-4 w-4" />}
                Generate Hooks
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-2">
          {hooks.map((hook, index) => (
            <Card key={index} className="border-none shadow-sm transition-all hover:shadow-md">
              <CardContent className="flex items-center justify-between p-6">
                <p className="font-medium text-slate-800">"{hook}"</p>
                <Button variant="ghost" size="icon" onClick={() => copyToClipboard(hook)}>
                  <Copy className="h-4 w-4 text-slate-400" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default HooksPage;