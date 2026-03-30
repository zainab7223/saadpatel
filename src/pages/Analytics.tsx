"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area 
} from 'recharts';
import { 
  TrendingUp, Users, PlayCircle, Clock, 
  ArrowUpRight, ArrowDownRight, Calendar, Download 
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const AnalyticsPage = () => {
  const viewData = [
    { name: 'Mon', views: 400, watchTime: 240 },
    { name: 'Tue', views: 300, watchTime: 139 },
    { name: 'Wed', views: 200, watchTime: 980 },
    { name: 'Thu', views: 278, watchTime: 390 },
    { name: 'Fri', views: 189, watchTime: 480 },
    { name: 'Sat', views: 239, watchTime: 380 },
    { name: 'Sun', views: 349, watchTime: 430 },
  ];

  const stats = [
    { title: 'Total Views', value: '12.4k', change: '+12%', trend: 'up', icon: PlayCircle },
    { title: 'Watch Time', value: '450h', change: '+5%', trend: 'up', icon: Clock },
    { title: 'Subscribers', value: '1,240', change: '-2%', trend: 'down', icon: Users },
    { title: 'Avg. Retention', value: '64%', change: '+8%', trend: 'up', icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-20 md:pt-20">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 text-left">Channel Analytics</h1>
            <p className="text-slate-500 text-left">Track your growth and video performance across all platforms.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="rounded-full">
              <Calendar className="mr-2 h-4 w-4" /> Last 7 Days
            </Button>
            <Button variant="outline" className="rounded-full">
              <Download className="mr-2 h-4 w-4" /> Export
            </Button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {stats.map((stat) => (
            <Card key={stat.title} className="border-none shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-slate-100 rounded-lg">
                    <stat.icon className="h-5 w-5 text-slate-600" />
                  </div>
                  <Badge variant="secondary" className={stat.trend === 'up' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}>
                    {stat.trend === 'up' ? <ArrowUpRight className="mr-1 h-3 w-3" /> : <ArrowDownRight className="mr-1 h-3 w-3" />}
                    {stat.change}
                  </Badge>
                </div>
                <h3 className="text-sm font-medium text-slate-500">{stat.title}</h3>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-2 mb-8">
          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle>Views Overview</CardTitle>
              <CardDescription>Daily view count for the current period.</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px] pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={viewData}>
                  <defs>
                    <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="views" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorViews)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle>Watch Time (Minutes)</CardTitle>
              <CardDescription>Total engagement time across all videos.</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px] pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={viewData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                  <Tooltip 
                    cursor={{fill: '#f8fafc'}}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="watchTime" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-md">
          <CardHeader>
            <CardTitle>Top Performing Videos</CardTitle>
            <CardDescription>Your most successful AI-generated content this week.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[
                { title: '10 Tips for Better Coding', views: '4.2k', ctr: '8.4%', retention: '72%' },
                { title: 'AI Revolution in 2024', views: '3.8k', ctr: '7.1%', retention: '65%' },
                { title: 'Morning Routine for Success', views: '2.1k', ctr: '5.9%', retention: '58%' },
              ].map((video, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-20 rounded-lg bg-slate-200 overflow-hidden">
                      <div className="w-full h-full bg-slate-300 animate-pulse" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{video.title}</p>
                      <p className="text-xs text-slate-500">{video.views} views • {video.ctr} CTR</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-slate-900">{video.retention}</p>
                    <p className="text-[10px] text-slate-500 uppercase font-bold">Retention</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default AnalyticsPage;