"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Video, Plus, ArrowRight, Zap, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Index = () => {
  // Mock data for demonstration
  const credits = 3;
  const totalCredits = 3;
  const recentVideos = [
    { id: '1', title: '10 Tips for Better Coding', status: 'completed', date: '2 hours ago' },
    { id: '2', title: 'AI Revolution in 2024', status: 'generating', date: 'Just now' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-20 md:pt-20">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Welcome back, Creator</h1>
            <p className="text-slate-500">Here's what's happening with your channel.</p>
          </div>
          <Link to="/generate">
            <Button className="rounded-full px-6 shadow-lg transition-all hover:scale-105">
              <Plus className="mr-2 h-4 w-4" /> Create New Video
            </Button>
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Credit Status */}
          <Card className="border-none shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">Available Credits</CardTitle>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold">{credits}</span>
                <span className="text-sm text-slate-400">/ {totalCredits} videos</span>
              </div>
            </CardHeader>
            <CardContent>
              <Progress value={(credits / totalCredits) * 100} className="h-2" />
              <p className="mt-4 text-xs text-slate-400">
                Verify your mobile number to unlock 3 free video credits.
              </p>
              <Link to="/pricing">
                <Button variant="outline" className="mt-4 w-full border-primary/20 text-primary hover:bg-primary/5">
                  Upgrade Plan
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card className="border-none shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">Content Health</CardTitle>
              <CardTitle className="text-2xl font-bold">Consistent</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-green-600">
                <Zap className="h-4 w-4" />
                <span>3 videos scheduled this week</span>
              </div>
              <Link to="/calendar">
                <Button variant="ghost" className="mt-4 w-full text-slate-500">
                  View Calendar <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* AI Suggestions */}
          <Card className="border-none bg-primary text-primary-foreground shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium opacity-80">AI Suggestion</CardTitle>
              <CardTitle className="text-lg font-semibold">Trending: "AI Agents"</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm opacity-90">
                Create a video about how AI agents are changing productivity. High search volume detected.
              </p>
              <Button variant="secondary" className="mt-4 w-full">
                Generate Script
              </Button>
            </CardContent>
          </Card>
        </div>

        <h2 className="mb-4 mt-12 text-xl font-bold text-slate-900">Recent Projects</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {recentVideos.map((video) => (
            <Card key={video.id} className="overflow-hidden border-none shadow-sm transition-all hover:shadow-md">
              <div className="aspect-video bg-slate-200 flex items-center justify-center">
                <Video className="h-12 w-12 text-slate-400" />
              </div>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-slate-800">{video.title}</h3>
                  {video.status === 'generating' ? (
                    <span className="flex items-center gap-1 text-xs font-medium text-blue-600">
                      <Clock className="h-3 w-3 animate-spin" /> Generating
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-green-600">Completed</span>
                  )}
                </div>
                <p className="mt-1 text-xs text-slate-400">{video.date}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Index;