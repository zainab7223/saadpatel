"use client";

import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sparkles, Video, Wand2, Loader2, AlertCircle } from 'lucide-react';
import { showSuccess, showError } from '@/utils/toast';
import { Link } from 'react-router-dom';

const GeneratorPage = () => {
  const location = useLocation();
  const { user, useCredit } = useAuth();
  const [isGenerating, setIsGenerating] = useState(false);
  const [title, setTitle] = useState('');
  const [prompt, setPrompt] = useState('');

  useEffect(() => {
    if (location.state) {
      if (location.state.title) setTitle(location.state.title);
      if (location.state.prompt) setPrompt(location.state.prompt);
    }
  }, [location.state]);

  const handleGenerate = () => {
    if (!user) return;
    
    if (user.credits <= 0) {
      showError("No credits left! Please upgrade your plan or verify your mobile.");
      return;
    }

    setIsGenerating(true);
    setTimeout(() => {
      const success = useCredit();
      if (success) {
        setIsGenerating(false);
        showSuccess("Video generation started! Check your dashboard in a few minutes.");
      } else {
        setIsGenerating(false);
        showError("Failed to use credit. Please try again.");
      }
    }, 2000);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50 pb-20 md:pt-20">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 text-left">AI Video Generator</h1>
          <p className="text-slate-500 text-left">Transform your ideas into high-quality YouTube videos.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle>Video Details</CardTitle>
                <CardDescription>Provide the context for your AI-generated video.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Video Title</Label>
                  <Input 
                    id="title" 
                    placeholder="e.g., The Future of Space Exploration" 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="prompt">Detailed Prompt</Label>
                  <Textarea 
                    id="prompt" 
                    placeholder="Describe what you want the video to be about, the tone, and key points to cover..." 
                    className="min-h-[150px]"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                  />
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Video Style</Label>
                    <Select defaultValue="cinematic">
                      <SelectTrigger>
                        <SelectValue placeholder="Select style" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cinematic">Cinematic</SelectItem>
                        <SelectItem value="minimalist">Minimalist</SelectItem>
                        <SelectItem value="vibrant">Vibrant</SelectItem>
                        <SelectItem value="educational">Educational</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Voiceover Tone</Label>
                    <Select defaultValue="professional">
                      <SelectTrigger>
                        <SelectValue placeholder="Select tone" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="professional">Professional</SelectItem>
                        <SelectItem value="energetic">Energetic</SelectItem>
                        <SelectItem value="calm">Calm</SelectItem>
                        <SelectItem value="storyteller">Storyteller</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button 
                size="lg" 
                className="rounded-full px-8 shadow-lg" 
                onClick={handleGenerate}
                disabled={isGenerating || user.credits <= 0}
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Generating...
                  </>
                ) : (
                  <>
                    <Wand2 className="mr-2 h-5 w-5" /> Generate Video (1 Credit)
                  </>
                )}
              </Button>
            </div>
          </div>

          <div className="space-y-6">
            <Card className="border-none bg-slate-900 text-white shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-yellow-400" />
                  Your Credits
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-4">
                  <span className="text-5xl font-bold">{user.credits}</span>
                  <p className="mt-2 text-slate-400">Videos remaining</p>
                </div>
                {user.credits <= 0 && (
                  <div className="mb-4 flex items-start gap-2 rounded-lg bg-red-500/10 p-3 text-xs text-red-200">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <p>You've run out of credits. Upgrade your plan to continue creating.</p>
                  </div>
                )}
                <Link to="/pricing">
                  <Button variant="secondary" className="w-full">
                    Get More Credits
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {!user.isVerified && (
              <Card className="border-none bg-amber-50 shadow-md">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-bold text-amber-800">Unlock 3 Free Credits</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-amber-700 mb-4">Verify your mobile number to get your first 3 videos for free.</p>
                  <Link to="/profile">
                    <Button variant="outline" className="w-full border-amber-200 text-amber-800 hover:bg-amber-100">
                      Verify Now
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default GeneratorPage;