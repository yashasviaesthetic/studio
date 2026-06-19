
"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Sparkles } from "@/components/Sparkles";
import { GlassContainer } from "@/components/GlassContainer";
import { AESTHETICS } from "@/lib/data/aesthetics";
import { QuizResult } from "@/lib/types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Book, Film, Tv, Monitor, Gamepad, Music } from "lucide-react";

export default function RecommendationsPage() {
  const router = useRouter();
  const [result, setResult] = useState<QuizResult | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("aesthetic_dna_result");
    if (!saved) {
      router.push("/quiz");
      return;
    }
    setResult(JSON.parse(saved));
  }, [router]);

  const topAesthetics = useMemo(() => {
    if (!result) return [];
    return Object.entries(result.scores)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3)
      .map(([name]) => AESTHETICS.find(a => a.name === name))
      .filter(Boolean);
  }, [result]);

  if (!result || topAesthetics.length === 0) return null;

  const tabs = [
    { id: "books", label: "Books", icon: Book, data: topAesthetics.flatMap(a => a?.books || []) },
    { id: "movies", label: "Movies", icon: Film, data: topAesthetics.flatMap(a => a?.moviesTv || []) },
    { id: "anime", label: "Anime", icon: Monitor, data: topAesthetics.flatMap(a => a?.anime || []) },
    { id: "games", label: "Games", icon: Gamepad, data: topAesthetics.flatMap(a => a?.games || []) },
    { id: "music", label: "Music", icon: Music, data: topAesthetics.flatMap(a => a?.music || []) },
  ];

  return (
    <main className="min-h-screen py-20 px-6 relative">
      <Sparkles />
      <div className="max-w-5xl mx-auto z-10 relative">
        <header className="text-center mb-16 space-y-4">
          <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight text-gradient">Recommendations</h1>
          <p className="text-muted-foreground text-xl">Handpicked content based on your unique profile.</p>
        </header>

        <Tabs defaultValue="books" className="w-full">
          <TabsList className="w-full h-auto glass p-2 rounded-full grid grid-cols-5 gap-2 mb-12">
            {tabs.map(tab => (
              <TabsTrigger key={tab.id} value={tab.id} className="rounded-full py-4 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <tab.icon className="w-5 h-5 md:mr-2" />
                <span className="hidden md:block">{tab.label}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map(tab => (
            <TabsContent key={tab.id} value={tab.id}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from(new Set(tab.data)).map((item, i) => (
                  <GlassContainer key={i} delay={i * 50} className="p-8 text-center hover:bg-white/40 group">
                    <h3 className="font-headline text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{item}</h3>
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-50">Selected Highlight</p>
                  </GlassContainer>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </main>
  );
}
