"use client";

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Sparkles, Copy, RefreshCw, Lightbulb, FileText, Wand2 } from 'lucide-react';
import { showSuccess } from '@/utils/toast';

const ScriptGenerator = () => {
  const navigate = useNavigate();
  const [topic, setTopic] = useState('');
  const [generatedContent, setGeneratedContent] = useState<{ ideas: string[], script: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const generateContent = () => {
    if (!topic) return;
    setIsLoading(true);
    setTimeout(() => {
      setGeneratedContent({
        ideas: [
          `The Hidden Truth about ${topic}`,
          `How to Master ${topic} in 10 Minutes`,
          `Why I stopped doing ${topic} (and what I do instead)`,
        ],
        script: `[Intro]\nHey everyone! Today we're diving deep into ${topic}. Most people think it's complicated, but I'm going to show you the simple way.\n\n[Point 1]\nFirst, let's talk about the foundation...`
      });
      setIsLoading(false);
      showSuccess("Content ideas and script generated!");
    }, 1500);
  };

  const sendToGenerator = () => {
    if (!generatedContent) return;
    navigate('/generate', { 
      state: { 
        title: topic, 
        prompt: generatedContent.script 
      } 
    });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    showSuccess("Copied to clipboard!");
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20 md:pt-20">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 text-left">Script & Idea Generator</h1>
          <p className="text-slate-500 text-left">Generate viral video ideas and full scripts in seconds.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle>Input Topic</CardTitle>
                <CardDescription>What should the AI focus on?</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="topic">Topic or Keyword</Label>
                  <Input 
                    id="topic" 
                    placeholder="e.g., Remote Work, Healthy Eating..." 
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                  />
                </div>
                <Button 
                  className="w-full rounded-full" 
                  onClick={generateContent}
                  disabled={isLoading || !topic}
                >
                  {isLoading ? <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                  Generate Content
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2 space-y-6">
            {generatedContent ? (
              <>
                <Card className="border-none shadow-md">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-yellow-500" />
                      <CardTitle>Video Ideas</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {generatedContent.ideas.map((idea, i) => (
                      <div key={i} className="flex items-center justify-between rounded-lg border p-3 bg-white">
                        <p className="text-sm font-medium">{idea}</p>
                        <Button variant="ghost" size="icon" onClick={() => copyToClipboard(idea)}>
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-none shadow-md">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileText className="h-5 w-5 text-blue-500" />
                      <CardTitle>Generated Script</CardTitle>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => copyToClipboard(generatedContent.script)}>
                        <Copy className="mr-2 h-4 w-4" /> Copy
                      </Button>
                      <Button size="sm" onClick={sendToGenerator} className="bg-primary text-white">
                        <Wand2 className="mr-2 h-4 w-4" /> Create Video
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="rounded-lg bg-slate-900 p-4 text-slate-300 font-mono text-sm whitespace-pre-wrap">
                      {generatedContent.script}
                    </div>
                  </CardContent>
                </Card>
              </>
            ) : (
              <div className="flex h-[400px] flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 bg-white/50 text-slate-400">
                <Sparkles className="h-12 w-12 mb-4 opacity-20" />
                <p>Enter a topic to generate ideas and scripts</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ScriptGenerator;