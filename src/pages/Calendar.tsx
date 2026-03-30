"use client";

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import { Calendar as CalendarIcon, Plus, ChevronLeft, ChevronRight, Video, Zap, MoreHorizontal, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { showSuccess } from '@/utils/toast';

const CalendarPage = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const days = Array.from({ length: 35 }, (_, i) => i + 1);
  
  const scheduledItems = [
    { day: 12, title: 'Tech Review', type: 'video', status: 'scheduled' },
    { day: 15, title: 'Daily Vlog', type: 'short', status: 'completed' },
    { day: 20, title: 'AI Tutorial', type: 'video', status: 'draft' },
    { day: 25, title: 'Productivity Hack', type: 'short', status: 'scheduled' },
  ];

  const handleSchedule = () => {
    showSuccess("Opening scheduler...");
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20 md:pt-20">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 text-left">Content Calendar</h1>
            <p className="text-slate-500 text-left">Plan and schedule your YouTube content strategy.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex bg-white rounded-full p-1 shadow-sm border">
              <Button variant="ghost" size="sm" className="rounded-full px-4 bg-slate-100">Month</Button>
              <Button variant="ghost" size="sm" className="rounded-full px-4">Week</Button>
            </div>
            <Button className="rounded-full shadow-lg" onClick={handleSchedule}>
              <Plus className="mr-2 h-4 w-4" /> Schedule Content
            </Button>
          </div>
        </div>

        <Card className="border-none shadow-xl overflow-hidden bg-white">
          <div className="flex items-center justify-between border-b p-6">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl font-bold text-slate-900">
                {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
              </h2>
              <div className="flex gap-1">
                <Button variant="outline" size="icon" className="h-8 w-8 rounded-full"><ChevronLeft className="h-4 w-4" /></Button>
                <Button variant="outline" size="icon" className="h-8 w-8 rounded-full"><ChevronRight className="h-4 w-4" /></Button>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1.5">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-slate-500">Videos</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-2 w-2 rounded-full bg-purple-500" />
                <span className="text-slate-500">Shorts</span>
              </div>
            </div>
          </div>
          
          <CardContent className="p-0">
            <div className="grid grid-cols-7 border-b bg-slate-50/50 text-center text-xs font-bold uppercase tracking-wider text-slate-400">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="py-4">{day}</div>
              ))}
            </div>
            <div className="grid grid-cols-7">
              {days.map((day, i) => {
                const items = scheduledItems.filter(si => si.day === day);
                const isToday = day === 24; // Mock today
                
                return (
                  <div 
                    key={i} 
                    className={cn(
                      "min-h-[120px] border-b border-r p-2 transition-all hover:bg-slate-50 group relative",
                      isToday && "bg-blue-50/30"
                    )}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <span className={cn(
                        "text-sm font-bold h-7 w-7 flex items-center justify-center rounded-full transition-colors",
                        isToday ? "bg-primary text-white" : "text-slate-400 group-hover:text-slate-900",
                        day > 31 && "opacity-20"
                      )}>
                        {day > 31 ? day - 31 : day}
                      </span>
                      <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                    
                    <div className="space-y-1">
                      {items.map((item, idx) => (
                        <div 
                          key={idx} 
                          className={cn(
                            "px-2 py-1 rounded-md text-[10px] font-bold truncate flex items-center gap-1.5 shadow-sm border",
                            item.type === 'video' 
                              ? "bg-blue-50 text-blue-700 border-blue-100" 
                              : "bg-purple-50 text-purple-700 border-purple-100"
                          )}
                        >
                          {item.type === 'video' ? <Video className="h-2.5 w-2.5" /> : <Zap className="h-2.5 w-2.5" />}
                          {item.title}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Card className="border-none shadow-md bg-white">
            <CardContent className="p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" /> Upcoming This Week
              </h3>
              <div className="space-y-4">
                {scheduledItems.slice(0, 2).map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "h-10 w-10 rounded-lg flex items-center justify-center",
                        item.type === 'video' ? "bg-blue-100 text-blue-600" : "bg-purple-100 text-purple-600"
                      )}>
                        {item.type === 'video' ? <Video className="h-5 w-5" /> : <Zap className="h-5 w-5" />}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{item.title}</p>
                        <p className="text-xs text-slate-500">Scheduled for Oct {item.day}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md bg-primary text-white">
            <CardContent className="p-6 flex flex-col justify-between h-full">
              <div>
                <h3 className="font-bold text-lg mb-2">Content Strategy Tip</h3>
                <p className="text-sm opacity-80 leading-relaxed">
                  Consistency is key! Try to schedule at least 2 videos and 3 shorts per week to maximize the YouTube algorithm's reach.
                </p>
              </div>
              <Button variant="secondary" className="mt-6 w-full rounded-full">
                Generate Weekly Plan
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default CalendarPage;