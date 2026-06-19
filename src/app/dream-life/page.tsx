
"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Sparkles } from "@/components/Sparkles";
import { GlassContainer } from "@/components/GlassContainer";
import { AESTHETICS } from "@/lib/data/aesthetics";
import { QuizResult } from "@/lib/types";
import { 
  Home, 
  Bed, 
  MapPin, 
  Coffee, 
  Cat, 
  Flower, 
  Car, 
  Cake, 
  GlassWater, 
  BookOpen, 
  Briefcase,
  ArrowRight,
  Sparkle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function DreamLifePage() {
  const router = useRouter();
  const [result, setResult] = useState<QuizResult | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("aesthetic_dna_result");
    if (saved) {
      setResult(JSON.parse(saved));
    }
  }, []);

  const top = useMemo(() => {
    if (!result) return null;
    const sorted = Object.entries(result.scores).sort(([, a], [, b]) => b - a);
    return AESTHETICS.find(a => a.name === sorted[0][0]);
  }, [result]);

  if (!result || !top) {
    return (
      <main className="min-h-screen py-20 px-6 relative flex flex-col items-center justify-center text-center">
        <Sparkles />
        <GlassContainer className="max-w-md p-12 space-y-6">
          <div className="w-20 h-20 rounded-full bg-secondary/20 flex items-center justify-center mx-auto">
            <Sparkle className="w-10 h-10 text-secondary" />
          </div>
          <h2 className="text-3xl font-bold font-headline">Manifest Your Life</h2>
          <p className="text-muted-foreground">Discover your dream house, career, and more by completing your Aesthetic DNA analysis.</p>
          <Link href="/quiz">
            <Button className="rounded-full h-12 px-8 bg-gradient-to-r from-primary to-secondary text-white border-none">
              Start Analysis <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </GlassContainer>
      </main>
    );
  }

  const lifeItems = [
    { label: "Dream House", value: top.roomDecor[0] || "Aesthetic Haven", icon: Home },
    { label: "Bedroom Style", value: top.roomDecor[1] || "Cozy Retreat", icon: Bed },
    { label: "Dream Country", value: top.dreamVacation, icon: MapPin },
    { label: "Dream Café", value: top.name + " Themed Bistro", icon: Coffee },
    { label: "Dream Pet", value: top.name.toLowerCase().includes("core") ? "Exotic Companion" : "Elegant Purebred", icon: Cat },
    { label: "Favorite Flower", value: top.flowers[0] || "Mystic Bloom", icon: Flower },
    { label: "Dream Vehicle", value: "Custom " + top.name + " Cruiser", icon: Car },
    { label: "Favorite Dessert", value: top.desserts[0] || "Artisan Treat", icon: Cake },
    { label: "Favorite Drink", value: top.drinks[0] || "Signature Brew", icon: GlassWater },
    { label: "Dream Hobby", value: top.hobbies[0] || "Creative Arts", icon: BookOpen },
    { label: "Dream Career", value: top.name + " Creative Director", icon: Briefcase },
  ];

  return (
    <main className="min-h-screen py-20 px-6 relative">
      <Sparkles />
      <div className="max-w-4xl mx-auto z-10 relative">
        <header className="text-center mb-16 space-y-4">
          <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight text-gradient">
            Your Dream Life
          </h1>
          <p className="text-muted-foreground text-xl italic">"Manifesting your {top.name} reality."</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {lifeItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <GlassContainer key={i} delay={i * 50} className="flex items-center gap-6 p-10 hover:bg-white/40 group">
                <div className="w-16 h-16 rounded-[2rem] bg-gradient-to-tr from-primary/20 to-secondary/20 flex items-center justify-center text-primary group-hover:rotate-12 transition-transform">
                  <Icon className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">{item.label}</span>
                  <p className="font-headline text-2xl font-bold">{item.value}</p>
                </div>
              </GlassContainer>
            );
          })}
        </div>
      </div>
    </main>
  );
}
