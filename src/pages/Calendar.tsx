"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import { Calendar as CalendarIcon, Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const CalendarPage = () => {
  const days = Array.from({ length: 35 }, (_, i) => i + 1);
  const scheduledItems = [
    { day: 12, title: 'Tech Review', type: 'video' },
    { day: 15, title: 'Daily Vlog', type: 'short' },
    { day: 20, title: 'AI Tutorial', type: 'video' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-20 md:pt-20">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 text-left">Content Calendar</h1>
            <p className="text-slate-500 text-left">Plan and schedule your YouTube content.</p>
          </div>
          <Button className="rounded-full">
            <Plus className="mr-2 h-4 w-4" /> Schedule
          </Button>
        </div>

        <Card className="border-none shadow-lg">
          <div className="flex items-center justify-between border-b p-4">
            <h2 className="text-lg font-semibold">October 2024</h2>
            <div className="flex gap-2">
              <Button variant="outline" size="icon"><ChevronLeft className="h-4 w-4" /></Button>
              <Button variant="outline" size="icon"><ChevronRight className="h-4 w-4" /></Button>
            </div>
          </div>
          <CardContent className="p-0">
            <div className="grid grid-cols-7 border-b bg-slate-50/50 text-center text-xs font-medium text-slate-500">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="py-3">{day}</div>
              ))}
            </div>
            <div className="grid grid-cols-7">
              {days.map((day, i) => {
                const item = scheduledItems.find(si => si.day === day);
                return (
                  <div key={i} className="min-h-[100px] border-b border-r p-2 transition-colors hover:bg-slate-50">
                    <span className="text-sm font-medium text-slate-400">{day > 31 ? day - 31 : day}</span>
                    {item && (
                      <div className="mt-1">
                        <Badge variant={item.type === 'video' ? 'default' : 'secondary'} className="w-full justify-start truncate text-[10px]">
                          {item.title}
                        </Badge>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default CalendarPage;