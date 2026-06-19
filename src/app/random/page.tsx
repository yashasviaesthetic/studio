
"use client";

import React, { useState } from "react";
import { AESTHETICS } from "@/lib/data/aesthetics";
import { Sparkles } from "@/components/Sparkles";
import { GlassContainer } from "@/components/GlassContainer";
import { Button } from "@/components/ui/button";
import { Shuffle, ArrowRight, Heart, Sparkle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function RandomAestheticPage() {
  const [random, setRandom] = useState<any>(null);
  const [isSpinning, setIsSpinning] = useState(false);

  const generateRandom = () => {
    setIsSpinning(true);
    setTimeout(() => {
      const idx = Math.floor(Math.random() * AESTHETICS.length);
      setRandom(AESTHETICS[idx]);
      setIsSpinning(false);
    }, 800);
  };

  return (
    <main className="min-h-screen py-20 px-6 relative flex flex-col items-center">
      <Sparkles />
      <div className="max-w-3xl w-full z-10 relative space-y-12 text-center">
        <header className="space-y-4">
          <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight text-gradient">Randomizer</h1>
          <p className="text-muted-foreground text-xl">Let fate decide your next aesthetic transformation.</p>
        </header>

        <div className="relative group">
          <div className="absolute -inset-8 bg-primary/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity animate-pulse" />
          <Button 
            onClick={generateRandom}
            disabled={isSpinning}
            className="h-24 w-24 rounded-full glass border-2 border-white/30 shadow-2xl relative z-10 hover:scale-110 transition-transform active:scale-95"
          >
            <Shuffle className={isSpinning ? "animate-spin" : ""} />
          </Button>
        </div>

        {random && !isSpinning && (
          <GlassContainer className="p-12 space-y-10 text-left animate-in zoom-in slide-in-from-bottom-8 duration-700">
            <header className="space-y-4">
              <div className="flex justify-between items-start">
                <Badge variant="secondary" className="glass px-4 py-1">Discovery of the Day</Badge>
                <Heart className="text-primary w-6 h-6 hover:fill-primary cursor-pointer transition-all" />
              </div>
              <h2 className="font-headline text-6xl font-bold tracking-tighter">{random.name}</h2>
              <p className="text-xl text-muted-foreground leading-relaxed">{random.description}</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <Section title="Palette" isColors list={random.colorPalette} />
              <Section title="Key Pieces" list={random.fashion.slice(0, 4)} />
              <Section title="Music" list={random.music.slice(0, 2)} />
              <Section title="Environment" list={random.roomDecor.slice(0, 2)} />
            </div>

            <footer className="pt-8 border-t border-white/10 flex justify-between items-center">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] opacity-30">Archive Ref: #{random.id}</span>
              <Button variant="ghost" className="rounded-full gap-2">Explore Similar <ArrowRight className="w-4 h-4" /></Button>
            </footer>
          </GlassContainer>
        )}
      </div>
    </main>
  );
}

function Section({ title, list, isColors }: { title: string, list: string[], isColors?: boolean }) {
  return (
    <div className="space-y-3">
      <h4 className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-2">
        <Sparkle className="w-2 h-2" /> {title}
      </h4>
      {isColors ? (
        <div className="flex gap-2">
          {list.map((c, i) => <div key={i} className="w-8 h-8 rounded-full border border-white/20" style={{ backgroundColor: c }} />)}
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          {list.map((item, i) => <Badge key={i} variant="secondary" className="glass py-1 px-3 rounded-xl text-[10px]">{item}</Badge>)}
        </div>
      )}
    </div>
  );
}
