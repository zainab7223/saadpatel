"use client";

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Palette, Upload, Type, Image as ImageIcon, Save, Trash2 } from 'lucide-react';
import { showSuccess } from '@/utils/toast';

const BrandKit = () => {
  const [brandName, setBrandName] = useState('My Channel');
  const [primaryColor, setPrimaryColor] = useState('#6366f1');
  
  const handleSave = () => {
    showSuccess("Brand Kit updated successfully!");
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20 md:pt-20">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 text-left">Brand Kit</h1>
          <p className="text-slate-500 text-left">Maintain a consistent look and feel across all your AI-generated content.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="h-5 w-5 text-primary" />
                  Visual Identity
                </CardTitle>
                <CardDescription>Define your brand's core visual elements.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="brandName">Brand/Channel Name</Label>
                  <Input 
                    id="brandName" 
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                  />
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Primary Brand Color</Label>
                    <div className="flex gap-2">
                      <div 
                        className="h-10 w-10 rounded-md border shadow-sm" 
                        style={{ backgroundColor: primaryColor }}
                      />
                      <Input 
                        value={primaryColor}
                        onChange={(e) => setPrimaryColor(e.target.value)}
                        className="font-mono"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Brand Font</Label>
                    <Input defaultValue="Inter" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Channel Logo (Watermark)</Label>
                  <div className="flex items-center justify-center w-full">
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="w-8 h-8 mb-3 text-slate-400" />
                        <p className="mb-2 text-sm text-slate-500"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                        <p className="text-xs text-slate-400">PNG, JPG or SVG (Max. 2MB)</p>
                      </div>
                      <input type="file" className="hidden" />
                    </label>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Type className="h-5 w-5 text-primary" />
                  Typography & Captions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Caption Style</Label>
                    <Input defaultValue="Bold Outline" />
                  </div>
                  <div className="space-y-2">
                    <Label>Caption Color</Label>
                    <Input defaultValue="#FFFFFF" className="font-mono" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="border-none shadow-md bg-slate-900 text-white overflow-hidden">
              <CardHeader>
                <CardTitle className="text-sm font-bold uppercase tracking-wider opacity-60">Live Preview</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="relative aspect-video bg-slate-800 flex items-center justify-center">
                  <div className="absolute top-4 right-4 h-8 w-8 rounded bg-white/20 backdrop-blur-md flex items-center justify-center text-[8px] font-bold">
                    LOGO
                  </div>
                  <div className="text-center">
                    <p className="text-xs opacity-40 mb-2">Video Content Preview</p>
                    <p className="text-lg font-bold" style={{ color: primaryColor }}>{brandName}</p>
                  </div>
                  <div className="absolute bottom-4 left-0 right-0 text-center">
                    <span className="bg-black/60 px-3 py-1 rounded text-[10px] font-bold border border-white/10">
                      YOUR CAPTION STYLE HERE
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-xs opacity-60 mb-4">This is how your brand elements will appear in generated videos.</p>
                  <Button className="w-full rounded-full" onClick={handleSave}>
                    <Save className="mr-2 h-4 w-4" /> Save Brand Kit
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md bg-blue-50">
              <CardContent className="p-6">
                <h3 className="font-bold text-blue-900 mb-2">Pro Tip</h3>
                <p className="text-sm text-blue-700">
                  Using a consistent brand kit increases viewer recognition by up to 80%.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default BrandKit;