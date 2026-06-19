
"use client";

import React, { useState } from "react";
import { AESTHETICS } from "@/lib/data/aesthetics";
import { Sparkles } from "@/components/Sparkles";
import { GlassContainer } from "@/components/GlassContainer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FlaskConical, Sparkle, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export default function BlendLabPage() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [blended, setBlended] = useState<any>(null);
  const [search, setSearch] = useState("");

  const filtered = AESTHETICS.filter(a => a.name.toLowerCase().includes(search.toLowerCase()));

  const toggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(i => i !== id));
    } else if (selectedIds.length < 3) {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleGenerate = () => {
    if (selectedIds.length < 2) return;
    const selected = selectedIds.map(id => AESTHETICS.find(a => a.id === id)!);
    
    setBlended({
      name: selected.map(s => s.name.split(' ')[0]).join('-') + " Core",
      personality: selected.map(s => s.personality.split(',')[0]).join(', ') + " fusion.",
      fashion: Array.from(new Set(selected.flatMap(s => s.fashion))).slice(0, 6),
      colors: Array.from(new Set(selected.flatMap(s => s.colorPalette))).slice(0, 5),
      season: selected[0].favoriteSeason,
      weather: selected[1].favoriteWeather,
      music: selected.map(s => s.music[0]).join(', '),
      destination: selected[selected.length - 1].dreamVacation,
    });
  };

  return (
    <main className="min-h-screen py-20 px-6 relative">
      <Sparkles />
      <div className="max-w-5xl mx-auto z-10 relative space-y-12">
        <header className="text-center space-y-4">
          <div className="w-20 h-20 rounded-3xl bg-primary/20 flex items-center justify-center mx-auto mb-6">
            <FlaskConical className="w-10 h-10 text-primary" />
          </div>
          <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight">The Blend Lab</h1>
          <p className="text-muted-foreground text-xl">Mix 2-3 aesthetics to create your custom style fusion.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                  Step 1: Choose Components
                </h3>
                <Badge variant="secondary" className="rounded-full">{selectedIds.length}/3</Badge>
              </div>
              
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search components..." 
                  className="pl-10 glass"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-3 max-h-[400px] overflow-y-auto p-2 glass rounded-3xl">
                {filtered.map(a => (
                  <button 
                    key={a.id}
                    onClick={() => toggleSelect(a.id)}
                    className={cn(
                      "p-3 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all glass border border-white/10",
                      selectedIds.includes(a.id) ? "bg-primary text-primary-foreground scale-95" : "hover:bg-white/20"
                    )}
                  >
                    {a.name}
                  </button>
                ))}
              </div>
            </div>

            <Button 
              className="w-full h-16 rounded-[2rem] text-lg font-bold bg-gradient-to-r from-primary to-secondary text-white shadow-xl hover:scale-105 disabled:opacity-50"
              disabled={selectedIds.length < 2}
              onClick={handleGenerate}
            >
              Generate Blend <Sparkle className="ml-2 w-5 h-5" />
            </Button>
          </div>

          <div className="relative">
            {blended ? (
              <GlassContainer className="p-10 space-y-8 animate-in zoom-in duration-500 sticky top-32">
                <header className="text-center space-y-2">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Experimental Hybrid</span>
                  <h2 className="font-headline text-4xl font-bold">{blended.name}</h2>
                </header>

                <div className="grid gap-6 text-sm">
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-black uppercase tracking-widest opacity-50">Combined Personality</h4>
                    <p className="text-muted-foreground">{blended.personality}</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-black uppercase tracking-widest opacity-50">Fusion Palette</h4>
                    <div className="flex gap-2">
                      {blended.colors.map((c: string, i: number) => <div key={i} className="w-8 h-8 rounded-full" style={{ backgroundColor: c }} />)}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <InfoItem label="Season" value={blended.season} />
                    <InfoItem label="Weather" value={blended.weather} />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-black uppercase tracking-widest opacity-50">Vibe Samples</h4>
                    <p className="text-xs italic">Music: {blended.music}</p>
                    <p className="text-xs italic">Destination: {blended.destination}</p>
                  </div>
                </div>
              </GlassContainer>
            ) : (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center glass rounded-[3rem] p-12 text-center border-dashed border-2 border-white/20 opacity-50">
                <FlaskConical className="w-16 h-16 mb-4 animate-pulse" />
                <p className="text-sm font-bold tracking-widest uppercase">Select components to start synthesis</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

function InfoItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="space-y-1">
      <h4 className="text-[8px] font-black uppercase tracking-widest opacity-50">{label}</h4>
      <p className="text-xs font-bold">{value}</p>
    </div>
  );
}
