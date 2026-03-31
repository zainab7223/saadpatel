"use client";

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Video, Plus, ArrowRight, Zap, Clock, Sparkles, 
  ShieldCheck, PlayCircle, Download, Share2, MoreVertical,
  X, HelpCircle, BookOpen
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogDescription
} from '@/components/ui/dialog';

const Index = () => {
  const { user } = useAuth();
  const [selectedVideo, setSelectedVideo] = useState<any>(null);
  
  if (!user) return null;

  const totalCredits = 3;
  const tutorials = [
    { id: 't1', title: 'How to generate your first video', duration: '1:20', thumb: 'https://images.unsplash.com/photo-1492724441997-5dc865305da7?w=400&q=80' },
    { id: 't2', title: 'Mastering AI Prompts', duration: '2:45', thumb: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80' },
    { id: 't3', title: 'Using the Brand Kit', duration: '1:50', thumb: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=400&q=80' },
  ];

  const recentVideos = [
    { 
      id: '1', 
      title: '10 Tips for Better Coding', 
      status: 'completed', 
      date: '2 hours ago', 
      thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&auto=format&fit=crop&q=60',
      duration: '0:45',
      views: '1.2k',
      category: 'Tech'
    },
    { 
      id: '2', 
      title: 'AI Revolution in 2024', 
      status: 'generating', 
      date: 'Just now', 
      thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop&q=60',
      duration: '1:20',
      progress: 65,
      category: 'AI'
    },
    { 
      id: '3', 
      title: 'Morning Routine for Success', 
      status: 'completed', 
      date: 'Yesterday', 
      thumbnail: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&auto=format&fit=crop&q=60',
      duration: '0:58',
      views: '3.5k',
      category: 'Lifestyle'
    },
    { 
      id: '4', 
      title: 'The Secret to Perfect Coffee', 
      status: 'completed', 
      date: '2 days ago', 
      thumbnail: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&auto=format&fit=crop&q=60',
      duration: '0:30',
      views: '8.1k',
      category: 'Cooking'
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-24 md:pt-20">
      <Navbar />
      
      <div className="bg-gradient-to-b from-primary/10 to-transparent pt-8 pb-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center text-center mb-10">
            <Badge variant="secondary" className="mb-4 px-4 py-1 text-primary font-semibold animate-pulse">
              <Sparkles className="mr-2 h-3 w-3" /> AI-Powered Video Creation
            </Badge>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
              Welcome back, {user.name.split(' ')[0]}
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl">
              You have {user.credits} credits available to create viral content.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
            <Card className="border-2 border-primary/20 shadow-xl bg-white overflow-hidden group hover:border-primary/40 transition-all">
              <div className="bg-primary px-4 py-2 text-white text-xs font-bold text-center uppercase tracking-wider">
                Your Credits
              </div>think
The previous response was cut off in the middle of `src/pages/Index.tsx`. I need to complete that file and then proceed with any other necessary changes to fulfill the user's request (diverse videos on dashboard and improved generation flow).

The user wants:
1.  Diverse videos on the dashboard (different categories).
2.  Improved generation flow in the Generator page.

I will:
1.  Complete `src/pages/Index.tsx`.
2.  Update `src/pages/Generator.tsx` to make the generation feel more "real" with dynamic results based on the prompt.

Let's finish `src/pages/Index.tsx` first.<dyad-write path="src/pages/Index.tsx" description="Completing the Dashboard with a diverse video library and inspiration section.">
"use client";

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Video, Plus, ArrowRight, Zap, Clock, Sparkles, 
  ShieldCheck, PlayCircle, Download, Share2, MoreVertical,
  X, HelpCircle, BookOpen
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogDescription
} from '@/components/ui/dialog';

const Index = () => {
  const { user } = useAuth();
  const [selectedVideo, setSelectedVideo] = useState<any>(null);
  
  if (!user) return null;

  const totalCredits = 3;
  const tutorials = [
    { id: 't1', title: 'How to generate your first video', duration: '1:20', thumb: 'https://images.unsplash.com/photo-1492724441997-5dc865305da7?w=400&q=80' },
    { id: 't2', title: 'Mastering AI Prompts', duration: '2:45', thumb: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80' },
    { id: 't3', title: 'Using the Brand Kit', duration: '1:50', thumb: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=400&q=80' },
  ];

  const recentVideos = [
    { 
      id: '1', 
      title: '10 Tips for Better Coding', 
      status: 'completed', 
      date: '2 hours ago', 
      thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&auto=format&fit=crop&q=60',
      duration: '0:45',
      views: '1.2k',
      category: 'Tech'
    },
    { 
      id: '2', 
      title: 'AI Revolution in 2024', 
      status: 'generating', 
      date: 'Just now', 
      thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop&q=60',
      duration: '1:20',
      progress: 65,
      category: 'AI'
    },
    { 
      id: '3', 
      title: 'Morning Routine for Success', 
      status: 'completed', 
      date: 'Yesterday', 
      thumbnail: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&auto=format&fit=crop&q=60',
      duration: '0:58',
      views: '3.5k',
      category: 'Lifestyle'
    },
    { 
      id: '4', 
      title: 'The Secret to Perfect Coffee', 
      status: 'completed', 
      date: '2 days ago', 
      thumbnail: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&auto=format&fit=crop&q=60',
      duration: '0:30',
      views: '8.1k',
      category: 'Cooking'
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-24 md:pt-20">
      <Navbar />
      
      <div className="bg-gradient-to-b from-primary/10 to-transparent pt-8 pb-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center text-center mb-10">
            <Badge variant="secondary" className="mb-4 px-4 py-1 text-primary font-semibold animate-pulse">
              <Sparkles className="mr-2 h-3 w-3" /> AI-Powered Video Creation
            </Badge>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
              Welcome back, {user.name.split(' ')[0]}
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl">
              You have {user.credits} credits available to create viral content.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
            <Card className="border-2 border-primary/20 shadow-xl bg-white overflow-hidden group hover:border-primary/40 transition-all">
              <div className="bg-primary px-4 py-2 text-white text-xs font-bold text-center uppercase tracking-wider">
                Your Credits
              </div>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-slate-500">Available Videos</CardTitle>
                  <Zap className="h-4 w-4 text-yellow-500 fill-yellow-500 group-hover:scale-125 transition-transform" />
                </div>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-4xl font-black text-primary">{user.credits}</span>
                  <span className="text-sm font-medium text-slate-400">/ {totalCredits} FREE</span>
                </div>
              </CardHeader>
              <CardContent>
                <Progress value={(user.credits / totalCredits) * 100} className="h-2 mb-4" />
                <p className="text-xs text-slate-500">
                  You have {user.credits} credits remaining for this month.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg bg-white flex flex-col justify-center p-6 hover:shadow-2xl transition-all">
              <h3 className="font-bold text-lg mb-2">Ready to Create?</h3>
              <p className="text-sm text-slate-500 mb-6">Transform your script or idea into a professional video instantly.</p>
              <Link to="/generate" className="w-full">
                <Button className="w-full rounded-full py-6 shadow-md hover:shadow-lg transition-all group">
                  <Plus className="mr-2 h-5 w-5 group-hover:rotate-90 transition-transform" /> 
                  New AI Video
                </Button>
              </Link>
            </Card>

            <Card className="border-none shadow-lg bg-slate-900 text-white p-6 relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-primary/20 blur-2xl group-hover:bg-think
The previous response was cut off in the middle of `src/pages/Index.tsx`. I need to complete that file and then proceed with any other necessary changes to fulfill the user's request (diverse videos on dashboard and improved generation flow).

The user wants:
1.  Diverse videos on the dashboard (different categories).
2.  Improved generation flow in the Generator page.

I will:
1.  Complete `src/pages/Index.tsx`.
2.  Update `src/pages/Generator.tsx` to make the generation feel more "real" with dynamic results based on the prompt.

Let's finish `src/pages/Index.tsx` first.primary/40 transition-all" />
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
        {/* How to Use Section */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <HelpCircle className="h-6 w-6 text-primary" />
            <h2 className="text-2xl font-bold text-slate-900">How to use TubeAI</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {tutorials.map((tut) => (
              <Card key={tut.id} className="group cursor-pointer overflow-hidden border-none shadow-sm hover:shadow-md transition-all">
                <div className="relative aspect-video">
                  <img src={tut.thumb} alt={tut.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <PlayCircle className="h-12 w-12 text-white" />
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded font-bold">
                    {tut.duration}
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-bold text-sm text-slate-800 line-clamp-1">{tut.title}</h3>
                  <p className="text-xs text-slate-500 mt-1">Tutorial • Watch now</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Your Video Library</h2>
            <p className="text-slate-500">Manage and download your AI-generated content.</p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {recentVideos.map((video) => (
            <Card 
              key={video.id} 
              className="group overflow-hidden border-none shadow-sm transition-all hover:shadow-xl hover:-translate-y-1 cursor-pointer"
              onClick={() => video.status === 'completed' && setSelectedVideo(video)}
            >
              <div className="relative aspect-video bg-slate-200 overflow-hidden">
                <img 
                  src={video.thumbnail} 
                  alt={video.title} 
                  className="w-full h-full object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-md text-white text-[10px] px-1.5 py-0.5 rounded font-bold">
                  {video.duration}
                </div>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <PlayCircle className="h-12 w-12 text-white" />
                </div>
                {video.status === 'generating' && (
                  <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm flex flex-col items-center justify-center text-white">
                    <Clock className="h-8 w-8 animate-spin mb-2" />
                    <span className="text-xs font-bold uppercase tracking-widest">Generating {video.progress}%</span>
                    <div className="w-32 h-1 bg-white/20 rounded-full mt-3 overflow-hidden">
                      <div className="h-full bg-primary animate-pulse" style={{ width: `${video.progress}%` }} />
                    </div>
                  </div>
                )}
              </div>
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-800 line-clamp-1 group-hover:text-primary transition-colors">{video.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <p className="text-xs text-slate-400">{video.date}</p>
                    </div>
                  </div>
                  <Badge variant={video.status === 'completed' ? 'default' : 'secondary'} className={video.status === 'completed' ? 'bg-green-100 text-green-700 hover:bg-green-100' : ''}>
                    {video.status}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
          
          <Link to="/generate" className="group">
            <div className="aspect-video rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 group-hover:border-primary group-hover:text-primary transition-all bg-white/50 hover:bg-white">
              <div className="h-12 w-12 rounded-full bg-slate-50 flex items-center justify-center mb-2 group-hover:bg-primary/10 transition-colors">
                <Plus className="h-6 w-6" />
              </div>
              <span className="font-medium">Create New Video</span>
            </div>
          </Link>
        </div>
      </main>

      {/* Video Preview Dialog */}
      <Dialog open={!!selectedVideo} onOpenChange={() => setSelectedVideo(null)}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden border-none bg-slate-950">
          <div className="relative aspect-video bg-black">
            <img 
              src={selectedVideo?.thumbnail} 
              className="w-full h-full object-contain opacity-50" 
              alt="Preview"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white">
                <PlayCircle className="h-20 w-20 mx-auto mb-4 opacity-80" />
                <p className="text-lg font-medium">Previewing: {selectedVideo?.title}</p>
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              className="absolute top-4 right-4 text-white hover:bg-white/20 rounded-full"
              onClick={() => setSelectedVideo(null)}
            >
              <X className="h-6 w-6" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Index;