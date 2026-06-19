
"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Sparkles } from "@/components/Sparkles";
import { GlassContainer } from "@/components/GlassContainer";
import { AESTHETICS } from "@/lib/data/aesthetics";
import { QuizResult } from "@/lib/types";
import { Palette, Image as ImageIcon, Shirt, Home as HomeIcon, Leaf, Camera, Paintbrush, Utensils, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function MoodBoardPage() {
  const router = useRouter();
  const [result, setResult] = useState<QuizResult | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("aesthetic_dna_result");
    if (saved) {
      setResult(JSON.parse(saved));
    }
  }, []);

  const topAesthetics = useMemo(() => {
    if (!result) return [];
    return Object.entries(result.scores)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3)
      .map(([name]) => AESTHETICS.find(a => a.name === name))
      .filter(Boolean);
  }, [result]);

  if (!result) {
    return (
      <main className="min-h-screen py-20 px-6 relative flex flex-col items-center justify-center text-center">
        <Sparkles />
        <GlassContainer className="max-w-md p-12 space-y-6">
          <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto">
            <Palette className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-3xl font-bold font-headline">No Board Found</h2>
          <p className="text-muted-foreground">Take the Aesthetic DNA analysis to generate your personal inspiration board.</p>
          <Link href="/quiz">
            <Button className="rounded-full h-12 px-8 bg-gradient-to-r from-primary to-secondary text-white border-none">
              Start Analysis <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </GlassContainer>
      </main>
    );
  }

  return (
    <main className="min-h-screen py-20 px-6 relative">
      <Sparkles />
      <div className="max-w-7xl mx-auto z-10 relative">
        <header className="text-center mb-16 space-y-4">
          <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight text-gradient">
            Personal Mood Board
          </h1>
          <p className="text-muted-foreground text-xl">Curated inspiration from your top matches: {topAesthetics.map(a => a?.name).join(', ')}</p>
        </header>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          <MoodCard title="Fashion" icon={Shirt} items={topAesthetics.flatMap(a => a?.fashion || [])} delay={100} />
          <MoodCard title="Room Decor" icon={HomeIcon} items={topAesthetics.flatMap(a => a?.roomDecor || [])} delay={200} />
          <MoodCard title="Nature" icon={Leaf} items={topAesthetics.flatMap(a => a?.flowers || [])} delay={300} />
          <MoodCard title="Lifestyle" icon={ImageIcon} items={topAesthetics.flatMap(a => a?.hobbies || [])} delay={400} />
          <MoodCard title="Photography" icon={Camera} items={[...(topAesthetics.map(a => a?.favoriteWeather || ""))]} delay={500} />
          <MoodCard title="Colors" icon={Palette} items={topAesthetics.flatMap(a => a?.colorPalette || [])} isColors delay={600} />
          <MoodCard title="Objects" icon={Paintbrush} items={topAesthetics.flatMap(a => a?.accessories || [])} delay={700} />
          <MoodCard title="Senses" icon={Utensils} items={topAesthetics.flatMap(a => [...(a?.drinks || []), ...(a?.desserts || [])])} delay={800} />
        </div>
      </div>
    </main>
  );
}

function MoodCard({ title, icon: Icon, items, isColors, delay }: { title: string, icon: any, items: string[], isColors?: boolean, delay: number }) {
  const uniqueItems = Array.from(new Set(items.filter(Boolean))).slice(0, 12);
  
  return (
    <GlassContainer delay={delay} className="break-inside-avoid h-fit">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-2xl bg-primary/20 flex items-center justify-center text-primary">
          <Icon className="w-5 h-5" />
        </div>
        <h3 className="font-headline text-2xl font-bold">{title}</h3>
      </div>

      <div className="flex flex-wrap gap-2">
        {isColors ? (
          <div className="grid grid-cols-4 gap-3 w-full">
            {uniqueItems.map((color, i) => (
              <div key={i} className="group relative">
                <div 
                  className="aspect-square rounded-2xl border border-white/20 shadow-inner transition-transform group-hover:scale-110"
                  style={{ backgroundColor: color }}
                />
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[8px] font-mono opacity-0 group-hover:opacity-100 transition-opacity uppercase whitespace-nowrap">
                  {color}
                </span>
              </div>
            ))}
          </div>
        ) : (
          uniqueItems.map((item, i) => (
            <Badge key={i} variant="secondary" className="glass py-2 px-5 border-none rounded-2xl text-xs">
              {item}
            </Badge>
          ))
        )}
      </div>
    </GlassContainer>
  );
}
