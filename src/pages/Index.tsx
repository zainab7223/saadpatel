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
  X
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
  const recentVideos = [
    { 
      id: '1', 
      title: '10 Tips for Better Coding', 
      status: 'completed', 
      date: '2 hours ago', 
      thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&auto=format&fit=crop&q=60',
      duration: '0:45',
      views: '1.2k'
    },
    { 
      id: '2', 
      title: 'AI Revolution in 2024', 
      status: 'generating', 
      date: 'Just now', 
      thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop&q=60',
      duration: '1:20',
      progress: 65
    },
    { 
      id: '3', 
      title: 'Morning Routine for Success', 
      status: 'completed', 
      date: 'Yesterday', 
      thumbnail: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=800&auto=format&fit=crop&q=60',
      duration: '0:58',
      views: '850'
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
                Your Free Credits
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
                {!user.isVerified ? (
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
                    You have {user.credits} credits remaining for this month.
                  </p>
                )}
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
              <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-primary/20 blur-2xl group-hover:bg-primary/40 transition-all" />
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
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="hidden md:flex rounded-full">
              Filter
            </Button>
            <Button variant="outline" size="sm" className="hidden md:flex rounded-full">
              View All
            </Button>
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
                      {video.views && (
                        <>
                          <span className="text-slate-300">•</span>
                          <p className="text-xs text-slate-400">{video.views} views</p>
                        </>
                      )}
                    </div>
                  </div>
                  <Badge variant={video.status === 'completed' ? 'default' : 'secondary'} className={video.status === 'completed' ? 'bg-green-100 text-green-700 hover:bg-green-100' : ''}>
                    {video.status}
                  </Badge>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button variant="ghost" size="sm" className="flex-1 text-xs rounded-full hover:bg-slate-100">
                    <Download className="mr-1.5 h-3 w-3" /> Download
                  </Button>
                  <Button variant="ghost" size="sm" className="flex-1 text-xs rounded-full hover:bg-slate-100">
                    <Share2 className="mr-1.5 h-3 w-3" /> Share
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                    <MoreVertical className="h-4 w-4 text-slate-400" />
                  </Button>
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
                <p className="text-sm opacity-60">Video player would initialize here</p>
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
          <div className="p-6 bg-white">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">{selectedVideo?.title}</h2>
                <p className="text-slate-500 text-sm">Generated {selectedVideo?.date} • {selectedVideo?.duration}</p>
              </div>
              <div className="flex gap-2">
                <Button className="rounded-full">
                  <Download className="mr-2 h-4 w-4" /> Download HD
                </Button>
                <Button variant="outline" className="rounded-full">
                  <Share2 className="mr-2 h-4 w-4" /> Share
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-4 border-t">
              <div className="text-center p-3 rounded-xl bg-slate-50">
                <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Resolution</p>
                <p className="font-bold text-slate-900">1080p (HD)</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-slate-50">
                <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Aspect Ratio</p>
                <p className="font-bold text-slate-900">16:9</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-slate-50">
                <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">AI Model</p>
                <p className="font-bold text-slate-900">TubeAI v2.4</p>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Index;