
"use client";

import React, { useState } from "react";
import { AESTHETICS } from "@/lib/data/aesthetics";
import { Sparkles } from "@/components/Sparkles";
import { GlassContainer } from "@/components/GlassContainer";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, ExternalLink, X, Map, Sparkle } from "lucide-react";
import { AestheticDetail } from "@/lib/types";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export default function AtlasPage() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<AestheticDetail | null>(null);

  const filtered = AESTHETICS.filter(a => 
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen py-20 px-6 relative">
      <Sparkles />
      
      <div className="max-w-7xl mx-auto z-10 relative">
        <header className="text-center mb-16">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center mx-auto mb-6 shadow-xl rotate-3">
            <Map className="text-white w-10 h-10" />
          </div>
          <h1 className="font-headline text-5xl md:text-6xl font-bold mb-6 tracking-tight">
            The Aesthetic Atlas
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A comprehensive explorer of the 45 distinct aesthetics that shape our modern cultural identity.
          </p>
        </header>

        {/* Search Bar */}
        <div className="max-w-xl mx-auto mb-16 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
          <Input 
            className="h-16 pl-12 pr-6 rounded-full glass border-white/20 text-lg" 
            placeholder="Search by name, hobby, or fashion style..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((aesthetic, index) => (
            <GlassContainer 
              key={aesthetic.id} 
              delay={index * 50}
              className="group cursor-pointer hover:bg-white/40 active:scale-95 transition-all"
            >
              <div 
                className="flex flex-col h-full"
                onClick={() => setSelected(aesthetic)}
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <Sparkle className="w-6 h-6" />
                  </div>
                  <Button 
                    variant="secondary" 
                    size="sm"
                    className="rounded-full bg-primary/20 text-primary hover:bg-primary/30 border-none transition-all"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelected(aesthetic);
                    }}
                  >
                    Discover
                  </Button>
                </div>
                
                <h3 className="font-headline text-3xl font-bold mb-3">{aesthetic.name}</h3>
                <p className="text-muted-foreground mb-6 line-clamp-3">
                  {aesthetic.description}
                </p>
                
                <div className="mt-auto pt-6 border-t border-white/10 flex items-center text-sm font-bold text-primary uppercase tracking-widest">
                  View Detail <ExternalLink className="ml-2 h-4 w-4" />
                </div>
              </div>
            </GlassContainer>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-6">🧭</div>
            <h3 className="text-2xl font-bold text-muted-foreground">No aesthetics found matching your search.</h3>
          </div>
        )}
      </div>

      {/* Detail Dialog */}
      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-3xl rounded-[2.5rem] p-0 overflow-hidden glass border-white/20 max-h-[90vh] overflow-y-auto">
          {selected && (
            <div className="relative">
              <div className="h-48 bg-gradient-to-r from-primary/30 to-secondary/30 relative">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20" />
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="absolute top-4 right-4 rounded-full glass z-50"
                  onClick={() => setSelected(null)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="px-6 md:px-10 pb-10 -mt-10 relative">
                <div className="w-24 h-24 rounded-3xl bg-white dark:bg-slate-900 shadow-2xl flex items-center justify-center mb-6 ring-8 ring-white/10">
                  <span className="font-headline text-4xl font-bold text-primary">{selected.name[0]}</span>
                </div>

                <DialogHeader className="mb-8">
                  <DialogTitle className="font-headline text-4xl font-bold mb-2">{selected.name}</DialogTitle>
                  <DialogDescription className="text-lg leading-relaxed">
                    {selected.overview}
                  </DialogDescription>
                </DialogHeader>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <section>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground mb-4">Fashion DNA</h4>
                    <div className="flex flex-wrap gap-2">
                      {selected.fashion.map(item => (
                        <Badge key={item} variant="secondary" className="glass py-1 px-3 border-none">{item}</Badge>
                      ))}
                    </div>
                  </section>
                  
                  <section>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground mb-4">Core Hobbies</h4>
                    <div className="flex flex-wrap gap-2">
                      {selected.hobbies.map(item => (
                        <Badge key={item} variant="outline" className="border-primary/20 py-1 px-3">{item}</Badge>
                      ))}
                    </div>
                  </section>

                  <section className="md:col-span-2">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground mb-4">Color Palette</h4>
                    <div className="flex flex-wrap gap-4">
                      {selected.colorPalette.map(color => (
                        <div key={color} className="flex flex-col items-center gap-2">
                          <div className="w-10 h-10 rounded-full shadow-inner border border-white/20" style={{ backgroundColor: color }} />
                          <span className="text-[10px] font-mono opacity-50 uppercase">{color}</span>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="md:col-span-2 p-6 rounded-3xl bg-primary/5 border border-primary/10">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground mb-4">Inspirational Quote</h4>
                    <p className="italic text-xl font-headline text-primary-foreground/80 leading-relaxed">
                      {selected.quote}
                    </p>
                  </section>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
