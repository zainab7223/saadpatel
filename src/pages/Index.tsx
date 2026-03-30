"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Video, Plus, ArrowRight, Zap, Clock, Sparkles, ShieldCheck, PlayCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';

const Index = () => {
  // Mock data for demonstration
  const credits = 3;
  const totalCredits = 3;
  const isVerified = false;

  const recentVideos = [
    { id: '1', title: '10 Tips for Better Coding', status: 'completed', date: '2 hours ago', thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&auto=format&fit=crop&q=60' },
    { id: '2', title: 'AI Revolution in 2024', status: 'generating', date: 'Just now', thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop&q=60' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-24 md:pt-20">
      <Navbar />
      
      {/* Hero / Credit Alert Section */}
      <div className="bg-gradient-to-b from-primary/10 to-transparent pt-8 pb-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center text-center mb-10">
            <Badge variant="secondary" className="mb-4 px-4 py-1 text-primary font-semibold">
              <Sparkles className="mr-2 h-3 w-3" /> AI-Powered Video Creation
            </Badge>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
              Create Viral Content in Seconds
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl">
              Generate high-quality YouTube videos and shorts using advanced AI. 
              Get started with your first 3 videos for free!
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
            {/* Credit Status Card - High Visibility */}
            <Card className="border-2 border-primary/20 shadow-xl bg-white overflow-hidden">
              <div className="bg-primary px-4 py-2 text-white text-xs font-bold text-center uppercase tracking-wider">
                Your Free Credits
              </div>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-slate-500">Available Videos</CardTitle>
                  <Zap className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                </div>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-4xl font-black text-primary">{credits}</span>
                  <span className="text-sm font-medium text-slate-400">/ {totalCredits} FREE</span>
                </div>
              </CardHeader>
              <CardContent>
                <Progress value={(credits / totalCredits) * 100} className="h-2 mb-4" />
                {!isVerified ? (
                  <div className="rounded-lg bg-amber-50 p-3 border border-amber-100">
                    <p className="text-xs text-amber-800 flex items-start gap-2">
                      <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>Verify mobile number to unlock your <strong>3 free credits</strong>.</span>
                    </p>
                    <Link to="/profile">
                      <Button variant="link" className="h-auto p-0 text-xs text-amber-900 font-bold mt-1">
                        Verify Now <ArrowRight className="ml-1 h-3 w-3" />
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <p className="text-xs text-slate-500">
                    You have {credits} credits remaining for this month.
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Quick Action Card */}
            <Card className="border-none shadow-lg bg-white flex flex-col justify-center p-6">
              <h3 className="font-bold text-lg mb-2">Ready to Create?</h3>
              <p className="text-sm text-slate-500 mb-6">Transform your script or idea into a professional video instantly.</p>
              <Link to="/generate" className="w-full">
                <Button className="w-full rounded-full py-6 shadow-md hover:shadow-lg transition-all group">
                  <Plus className="mr-2 h-5 w-5 group-hover:rotate-90 transition-transform" /> 
                  New AI Video
                </Button>
              </Link>
            </Card>

            {/* Subscription Teaser */}
            <Card className="border-none shadow-lg bg-slate-900 text-white p-6">
              <div className="flex items-center gap-2 mb-2">
                <Badge className="bg-yellow-500 text-slate-900 hover:bg-yellow-400">PRO</Badge>
                <span className="text-sm font-medium opacity-80">Need more?</span>
              </div>
              <h3 className="font-bold text-lg mb-1">Creator Pro</h3>
              <p className="text-sm opacity-70 mb-6">Get 15 videos for just $20/mo. No watermarks, 4K quality.</p>
              <Link to="/pricing">
                <Button variant="secondary" className="w-full rounded-full">
                  View Plans
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Your Video Library</h2>
            <p className="text-slate-500">Manage and download your AI-generated content.</p>
          </div>
          <Button variant="outline" size="sm" className="hidden md:flex">
            View All Projects
          </Button>
        </div>

        {recentVideos.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {recentVideos.map((video) => (
              <Card key={video.id} className="group overflow-hidden border-none shadow-sm transition-all hover:shadow-xl hover:-translate-y-1">
                <div className="relative aspect-video bg-slate-200 overflow-hidden">
                  <img 
                    src={video.thumbnail} 
                    alt={video.title} 
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <PlayCircle className="h-12 w-12 text-white" />
                  </div>
                  {video.status === 'generating' && (
                    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm flex flex-col items-center justify-center text-white">
                      <Clock className="h-8 w-8 animate-spin mb-2" />
                      <span className="text-xs font-bold uppercase tracking-widest">Generating...</span>
                    </div>
                  )}
                </div>
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-bold text-slate-800 line-clamp-1">{video.title}</h3>
                      <p className="text-xs text-slate-400 mt-1">{video.date}</p>
                    </div>
                    <Badge variant={video.status === 'completed' ? 'default' : 'secondary'} className={video.status === 'completed' ? 'bg-green-100 text-green-700 hover:bg-green-100' : ''}>
                      {video.status}
                    </Badge>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Button variant="ghost" size="sm" className="flex-1 text-xs">Edit</Button>
                    <Button variant="ghost" size="sm" className="flex-1 text-xs">Download</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            {/* Empty State / Add New Placeholder */}
            <Link to="/generate" className="group">
              <div className="aspect-video rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 group-hover:border-primary group-hover:text-primary transition-all bg-white/50">
                <Plus className="h-10 w-10 mb-2" />
                <span className="font-medium">Create New Video</span>
              </div>
            </Link>
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl shadow-inner border border-slate-100">
            <Video className="h-16 w-16 text-slate-200 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-800">No videos yet</h3>
            <p className="text-slate-500 mb-8">Start your journey by creating your first AI video.</p>
            <Link to="/generate">
              <Button className="rounded-full px-8">Create My First Video</Button>
            </Link>
          </div>
        )}

        {/* Features Section for Viewers */}
        <div className="mt-24 grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <div className="h-12 w-12 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600">
              <Sparkles className="h-6 w-6" />
            </div>
            <h4 className="font-bold text-lg">AI Script Writing</h4>
            <p className="text-sm text-slate-500 leading-relaxed">Our AI researches trending topics and writes high-retention scripts for your niche.</p>
          </div>
          <div className="space-y-3">
            <div className="h-12 w-12 rounded-2xl bg-purple-100 flex items-center justify-center text-purple-600">
              <Video className="h-6 w-6" />
            </div>
            <h4 className="font-bold text-lg">Auto-Visuals</h4>
            <p className="text-sm text-slate-500 leading-relaxed">Automatically matches your script with relevant stock footage, AI images, and transitions.</p>
          </div>
          <div className="space-y-3">
            <div className="h-12 w-12 rounded-2xl bg-green-100 flex items-center justify-center text-green-600">
              <Zap className="h-6 w-6" />
            </div>
            <h4 className="font-bold text-lg">Viral Hooks</h4>
            <p className="text-sm text-slate-500 leading-relaxed">Generate the perfect opening line to stop the scroll and boost your CTR.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;