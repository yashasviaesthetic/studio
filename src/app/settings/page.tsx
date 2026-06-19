
"use client";

import React, { useState } from "react";
import { Sparkles } from "@/components/Sparkles";
import { GlassContainer } from "@/components/GlassContainer";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Settings as SettingsIcon, Palette, Zap, Volume2, Type } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function SettingsPage() {
  const [animations, setAnimations] = useState(true);
  const [sounds, setSounds] = useState(false);
  const [fontSize, setFontSize] = useState([16]);

  return (
    <main className="min-h-screen py-20 px-6 relative flex flex-col items-center">
      <Sparkles />
      <div className="max-w-2xl w-full z-10 relative space-y-12">
        <header className="text-center space-y-4">
          <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
            <SettingsIcon className="w-10 h-10 text-primary" />
          </div>
          <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground text-xl">Personalize your hub experience.</p>
        </header>

        <div className="space-y-6">
          <GlassContainer className="p-10 space-y-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Palette className="w-6 h-6 text-primary" />
                <div className="space-y-1">
                  <h4 className="font-bold">Appearance</h4>
                  <p className="text-xs text-muted-foreground">Switch between light and dark themes.</p>
                </div>
              </div>
              <ThemeToggle />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Zap className="w-6 h-6 text-primary" />
                <div className="space-y-1">
                  <h4 className="font-bold">Smooth Animations</h4>
                  <p className="text-xs text-muted-foreground">Enable high-performance UI transitions.</p>
                </div>
              </div>
              <Switch checked={animations} onCheckedChange={setAnimations} />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Volume2 className="w-6 h-6 text-primary" />
                <div className="space-y-1">
                  <h4 className="font-bold">Sound Effects</h4>
                  <p className="text-xs text-muted-foreground">Play soft chimes on interactions.</p>
                </div>
              </div>
              <Switch checked={sounds} onCheckedChange={setSounds} />
            </div>

            <div className="space-y-6 pt-4 border-t border-white/10">
              <div className="flex items-center gap-4">
                <Type className="w-6 h-6 text-primary" />
                <div className="space-y-1">
                  <h4 className="font-bold">Font Scaling</h4>
                  <p className="text-xs text-muted-foreground">Adjust text size for readability.</p>
                </div>
              </div>
              <Slider 
                value={fontSize} 
                onValueChange={setFontSize} 
                max={24} 
                min={12} 
                step={1} 
                className="w-full"
              />
              <div className="text-right font-mono text-xs opacity-50">{fontSize}px</div>
            </div>
          </GlassContainer>

          <div className="flex justify-center gap-4">
             <Button variant="ghost" className="rounded-full px-8 h-12 glass">Reset Defaults</Button>
             <Button className="rounded-full px-8 h-12 bg-primary text-primary-foreground shadow-lg">Save Settings</Button>
          </div>
        </div>
      </div>
    </main>
  );
}
