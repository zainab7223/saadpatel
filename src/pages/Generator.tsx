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
import { Sparkles, Video, Wand2, Loader2, PlayCircle, Download, Share2, CheckCircle2 } from 'lucide-react';
import { showSuccess, showError } from '@/utils/toast';
import { Link } from 'react-router-dom';

const GeneratorPage = () => {
  const location = useLocation();
  const { user, useCredit } = useAuth();
  const [isGenerating, setIsGenerating] = useState(false);
  const<dyad-write path="src/pages/Generator.tsx" description="Completing the AI Video Generator with a simulated result preview and download options.">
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
import { Sparkles, Video, Wand2, Loader2, PlayCircle, Download, Share2, CheckCircle2 } from 'lucide-react';
import { showSuccess, showError } from '@/utils/toast';
import { Link } from 'react-router-dom';

const GeneratorPage = () => {
  const location = useLocation();
  const { user, useCredit } = useAuth();
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [title, setTitle] = useState('');
  const [prompt, setPrompt] = useState('');
  const [generatedVideo, setGeneratedVideo] = useState<any>(null);

  useEffect(() => {
    if (location.state) {
      if (location.state.title) setTitle(location.state.title);
      if (location.state.prompt) setPrompt(location.state.prompt);
    }
  }, [location.state]);

  const handleGenerate = () => {
    if (!user) return;
    if (!prompt) {
      showError("Please enter a prompt first!");
      return;
    }
    
    if (user.credits <= 0) {
      showError("No credits left! Please upgrade your plan.");
      return;
    }

    setIsGenerating(true);
    setProgress(0);
    setGeneratedVideo(null);

    // Simulate progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 5;
      });
    }, 200);

    setTimeout(() => {
      const success = useCredit();
      if (success) {
        setIsGenerating(false);
        setGeneratedVideo({
          title: title || "AI Generated Masterpiece",
          thumbnail: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80",
          duration: "0:55"
        });
        showSuccess("Video generated successfully!");
      } else {
        setIsGenerating(false);
        showError("Failed to use credit.");
      }
    }, 4500);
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
            {!generatedVideo ? (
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
                      placeholder="Describe what you want the video to be about..." 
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
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {isGenerating && (
                    <div className="pt-4 space-y-2">
                      <div className="flex justify-between text-sm font-medium">
                        <span>AI is working...</span>
                        <span>{progress}%</span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary transition-all duration-300" 
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <Button 
                    size="lg" 
                    className="w-full rounded-xl py-6 shadow-lg mt-4" 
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
                </CardContent>
              </Card>
            ) : (
              <Card className="border-none shadow-xl overflow-hidden bg-white animate-in fade-in zoom-in duration-500">
                <div className="relative aspect-video bg-slate-900">
                  <img src={generatedVideo.thumbnail} className="w-full h-full object-cover opacity-60" alt="Result" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <PlayCircle className="h-20 w-20 text-white cursor-pointer hover:scale-110 transition-transform" />
                  </div>
                  <div className="absolute bottom-4 right-4 bg-black/60 text-white text-xs px-2 py-1 rounded font-bold">
                    {generatedVideo.duration}
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900">{generatedVideo.title}</h2>
                      <p className="text-slate-500">Your AI video is ready to download.</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="icon" className="rounded-full"><Share2 className="h-4 w-4" /></Button>
                      <Button variant="outline" size="icon" className="rounded-full"><Download className="h-4 w-4" /></Button>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button className="flex-1 rounded-xl py-6" onClick={() => setGeneratedVideo(null)}>
                      Create Another
                    </Button>
                    <Link to="/" className="flex-1">
                      <Button variant="outline" className="w-full rounded-xl py-6">
                        Go to Dashboard
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )}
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
                <Link to="/pricing">
                  <Button variant="secondary" className="w-full">
                    Get More Credits
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md bg-blue-50">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-2 text-blue-900 font-bold">
                  <CheckCircle2 className="h-5 w-5" />
                  <span>Pro Tip</span>
                </div>
                <p className="text-sm text-blue-700">
                  Be specific in your prompt! Mention lighting, camera angles, and specific details for the best AI results.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default GeneratorPage;