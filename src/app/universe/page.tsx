
"use client";

import React, { useState, useMemo } from "react";
import { AESTHETICS } from "@/lib/data/aesthetics";
import { Sparkles } from "@/components/Sparkles";
import { GlassContainer } from "@/components/GlassContainer";
import { Badge } from "@/components/ui/badge";
import { Search, Globe, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { AestheticDetail } from "@/lib/types";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export default function UniversePage() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<AestheticDetail | null>(null);

  const filtered = useMemo(() => 
    AESTHETICS.filter(a => a.name.toLowerCase().includes(search.toLowerCase()))
  , [search]);

  return (
    <main className="min-h-screen py-20 px-6 relative">
      <Sparkles />
      <div className="max-w-7xl mx-auto z-10 relative">
        <header className="text-center mb-16 space-y-6">
          <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto shadow-2xl">
            <Globe className="text-primary w-10 h-10 animate-spin-slow" />
          </div>
          <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight">The Aesthetic Universe</h1>
          <p className="text-muted-foreground text-xl max-w-2xl mx-auto">Explore all 50 dimensions of modern style and personality.</p>
          
          <div className="max-w-md mx-auto relative pt-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search aesthetics..."
              className="h-14 pl-12 rounded-full glass border-white/20"
            />
          </div>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filtered.map((a, i) => (
            <button 
              key={a.id} 
              onClick={() => setSelected(a)}
              className="group"
            >
              <GlassContainer delay={i * 20} className="p-6 h-full text-center hover:bg-white/40 active:scale-95 transition-all">
                <div 
                  className="w-12 h-12 rounded-full mx-auto mb-4 border-2 border-white/40 shadow-xl" 
                  style={{ backgroundColor: a.colorPalette[0] }}
                />
                <h3 className="font-bold text-sm tracking-widest uppercase mb-1">{a.name}</h3>
                <div className="h-1 w-8 bg-primary/30 mx-auto rounded-full group-hover:w-12 transition-all" />
              </GlassContainer>
            </button>
          ))}
        </div>
      </div>

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-3xl glass p-0 overflow-hidden border-white/20 rounded-[3rem]">
          {selected && (
            <div className="max-h-[80vh] overflow-y-auto p-10 space-y-10">
              <header className="text-center space-y-4">
                <Badge className="bg-primary/20 text-primary border-none rounded-full px-6 py-1">Universe Archive</Badge>
                <h2 className="font-headline text-5xl font-bold">{selected.name}</h2>
                <p className="text-muted-foreground italic">"{selected.quote}"</p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <DetailSection title="Overview" content={selected.overview} className="md:col-span-2" />
                <DetailSection title="Personality" content={selected.personality} />
                <DetailSection title="Fashion" list={selected.fashion} />
                <DetailSection title="Color Palette" list={selected.colorPalette} isColors />
                <DetailSection title="Dream Vacation" content={selected.dreamVacation} />
                <DetailSection title="Music" list={selected.music} />
                <DetailSection title="Hobbies" list={selected.hobbies} />
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}

function DetailSection({ title, content, list, isColors, className }: { title: string, content?: string, list?: string[], isColors?: boolean, className?: string }) {
  return (
    <div className={cn("space-y-3", className)}>
      <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">{title}</h4>
      {content && <p className="text-sm text-muted-foreground leading-relaxed">{content}</p>}
      {list && !isColors && (
        <div className="flex flex-wrap gap-2">
          {list.map((item, i) => <Badge key={i} variant="secondary" className="glass border-none rounded-xl py-1 px-3 text-[10px]">{item}</Badge>)}
        </div>
      )}
      {list && isColors && (
        <div className="flex gap-2">
          {list.map((color, i) => <div key={i} className="w-8 h-8 rounded-full border border-white/20" style={{ backgroundColor: color }} />)}
        </div>
      )}
    </div>
  );
}
