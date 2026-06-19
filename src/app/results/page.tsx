
"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles } from "@/components/Sparkles";
import { GlassContainer } from "@/components/GlassContainer";
import { Button } from "@/components/ui/button";
import { Trophy, Share2, RefreshCcw, Sparkle, Star, Crown, ChevronDown, ChevronUp } from "lucide-react";
import { AestheticCategory, QuizResult, AestheticDetail } from "@/lib/types";
import { generateAestheticDnaAnalysis } from "@/ai/flows/generate-aesthetic-dna-analysis";
import { AESTHETICS } from "@/lib/data/aesthetics";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function ResultsPage() {
  const router = useRouter();
  const [result, setResult] = useState<QuizResult | null>(null);
  const [loadingAI, setLoadingAI] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string>("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("aesthetic_dna_result");
    if (!saved) {
      router.push("/");
      return;
    }
    const parsed: QuizResult = JSON.parse(saved);
    setResult(parsed);
    
    if (parsed.aiAnalysis) {
      setAiAnalysis(parsed.aiAnalysis);
    } else {
      triggerAIAnalysis(parsed);
    }
  }, [router]);

  const triggerAIAnalysis = async (res: QuizResult) => {
    setLoadingAI(true);
    try {
      const topMatches = Object.entries(res.scores)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5)
        .map(([name, score]) => ({ name, score }));

      const { analysis } = await generateAestheticDnaAnalysis({
        aestheticMatches: topMatches
      });
      
      setAiAnalysis(analysis);
      const updated = { ...res, aiAnalysis: analysis };
      localStorage.setItem("aesthetic_dna_result", JSON.stringify(updated));
    } catch (error) {
      console.error("AI Analysis failed", error);
    } finally {
      setLoadingAI(false);
    }
  };

  if (!result) return null;

  // Normalization logic
  const rawScores = Object.entries(result.scores);
  const maxRawScore = Math.max(...rawScores.map(([, s]) => s)) || 1;
  
  const allAesthetics = AESTHETICS.map(a => {
    const score = result.scores[a.name] || 0;
    const percent = Math.round((score / maxRawScore) * 100);
    return { ...a, percent };
  }).sort((a, b) => b.percent - a.percent);

  const topThree = allAesthetics.slice(0, 3);
  const rest = allAesthetics.slice(3);

  return (
    <main className="min-h-screen py-20 px-6 relative bg-background/50">
      <Sparkles />
      
      <div className="max-w-6xl mx-auto z-10 relative">
        <header className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-primary/20 text-primary-foreground text-sm font-bold mb-6 border border-primary/20 backdrop-blur-sm">
            <Crown className="w-4 h-4" /> Comprehensive Analysis Complete
          </div>
          <h1 className="font-headline text-6xl md:text-8xl font-bold mb-6 tracking-tight text-gradient">
            Your Aesthetic DNA
          </h1>
          <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
            A precise synthesis across 45 cultural archetypes, normalized for your unique profile.
          </p>
        </header>

        {/* Podium Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24 items-end">
          {/* Silver - Rank 2 */}
          <div className="order-2 md:order-1">
            <ResultPodiumCard aesthetic={topThree[1]} rank={2} color="slate" />
          </div>

          {/* Gold - Rank 1 */}
          <div className="order-1 md:order-2 transform md:scale-110 md:-translate-y-6">
            <ResultPodiumCard aesthetic={topThree[0]} rank={1} color="amber" />
          </div>

          {/* Bronze - Rank 3 */}
          <div className="order-3">
            <ResultPodiumCard aesthetic={topThree[2]} rank={3} color="orange" />
          </div>
        </div>

        {/* AI Stylist Synthesis */}
        <section className="mb-24">
          <GlassContainer className="relative overflow-hidden p-12 bg-gradient-to-br from-primary/10 to-secondary/10 border-white/30 dark:border-white/5">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center shadow-lg">
                <Sparkle className="text-white w-8 h-8 animate-pulse" />
              </div>
              <div>
                <h2 className="font-headline text-4xl font-bold">AI Stylist Synthesis</h2>
                <p className="text-muted-foreground">Synthesizing your top matches into a cohesive DNA profile</p>
              </div>
            </div>
            
            {loadingAI ? (
              <div className="space-y-4 py-4">
                <div className="h-6 bg-muted/40 animate-pulse rounded-full w-full" />
                <div className="h-6 bg-muted/40 animate-pulse rounded-full w-3/4" />
                <div className="h-6 bg-muted/40 animate-pulse rounded-full w-5/6" />
              </div>
            ) : (
              <p className="text-2xl leading-relaxed font-body italic text-muted-foreground border-l-4 border-primary/30 pl-8 py-2">
                "{aiAnalysis || "Compiling your unique style narrative..."}"
              </p>
            )}
            
            <div className="mt-10 flex gap-4">
              <Button onClick={() => triggerAIAnalysis(result)} variant="ghost" className="rounded-full glass hover:bg-white/20">
                <RefreshCcw className="mr-2 h-4 w-4" /> Regenerate Analysis
              </Button>
            </div>
          </GlassContainer>
        </section>

        {/* Full Spectrum Breakdown */}
        <section className="mb-24">
          <h2 className="font-headline text-4xl font-bold mb-12 text-center">Full Spectrum DNA Breakdown</h2>
          <div className="grid grid-cols-1 gap-6">
            {allAesthetics.map((a, i) => (
              <ExpandableAestheticCard 
                key={a.id} 
                aesthetic={a} 
                isExpanded={expandedId === a.id}
                onToggle={() => setExpandedId(expandedId === a.id ? null : a.id)}
                rank={i + 1}
              />
            ))}
          </div>
        </section>

        {/* Final Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pb-32">
          <Button size="lg" className="rounded-full px-12 h-18 text-lg shadow-2xl bg-gradient-to-r from-primary to-secondary text-white border-none hover:scale-105 transition-all">
            <Share2 className="mr-3 h-6 w-6" /> Share Your DNA
          </Button>
          <Link href="/quiz">
            <Button variant="outline" size="lg" className="rounded-full px-12 h-18 text-lg glass border-white/30">
              <RefreshCcw className="mr-3 h-6 w-6" /> Retake Analysis
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}

function ResultPodiumCard({ aesthetic, rank, color }: { aesthetic: any, rank: number, color: string }) {
  const Icon = rank === 1 ? Crown : (rank === 2 ? Star : Trophy);
  const colors = {
    amber: "from-amber-400 to-yellow-200 border-amber-300 ring-amber-400/20 text-amber-600",
    slate: "from-slate-400 to-slate-200 border-slate-300 ring-slate-400/20 text-slate-600",
    orange: "from-orange-400 to-orange-200 border-orange-300 ring-orange-400/20 text-orange-600",
  }[color as keyof typeof colors];

  return (
    <GlassContainer className={cn("text-center group", rank === 1 ? "p-12" : "p-10")}>
      <div className={cn("w-20 h-20 rounded-3xl bg-gradient-to-tr flex items-center justify-center mx-auto mb-8 shadow-2xl transform group-hover:rotate-12 transition-all", colors)}>
        <Icon className="text-white w-10 h-10" />
      </div>
      <p className={cn("text-sm font-bold uppercase tracking-widest mb-3", colors.split(' ').pop())}>
        {rank === 1 ? "Dominant DNA" : (rank === 2 ? "Primary Match" : "Significant Influence")}
      </p>
      <h3 className="font-headline text-4xl font-bold mb-4">{aesthetic.name}</h3>
      <div className="text-6xl font-black opacity-10 mb-2">{rank}{rank === 1 ? "st" : (rank === 2 ? "nd" : "rd")}</div>
      <div className="w-full bg-muted/30 h-3 rounded-full overflow-hidden mt-6">
        <div className="h-full bg-gradient-to-r from-primary to-secondary" style={{ width: `${aesthetic.percent}%` }} />
      </div>
      <p className="text-sm font-bold mt-3 text-muted-foreground">{aesthetic.percent}% Match</p>
    </GlassContainer>
  );
}

function ExpandableAestheticCard({ aesthetic, isExpanded, onToggle, rank }: { aesthetic: AestheticDetail & { percent: number }, isExpanded: boolean, onToggle: () => void, rank: number }) {
  return (
    <div className={cn(
      "glass rounded-[2.5rem] overflow-hidden transition-all duration-500 border-white/20",
      isExpanded ? "shadow-2xl ring-2 ring-primary/20" : "hover:bg-white/20"
    )}>
      <button 
        onClick={onToggle}
        className="w-full p-8 flex items-center justify-between text-left group"
      >
        <div className="flex items-center gap-8 flex-1">
          <div className="w-14 h-14 rounded-2xl bg-muted/50 flex items-center justify-center font-black text-xl text-muted-foreground group-hover:bg-primary/20 group-hover:text-primary transition-colors">
            #{rank}
          </div>
          <div className="flex-1">
            <h4 className="font-headline text-3xl font-bold mb-1">{aesthetic.name}</h4>
            <div className="flex items-center gap-4">
              <div className="flex-1 h-2 bg-muted/30 rounded-full max-w-[200px]">
                <div className="h-full bg-primary" style={{ width: `${aesthetic.percent}%` }} />
              </div>
              <span className="font-bold text-primary">{aesthetic.percent}%</span>
            </div>
          </div>
        </div>
        <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:scale-110 transition-transform">
          {isExpanded ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
        </div>
      </button>

      {isExpanded && (
        <div className="p-10 pt-0 border-t border-white/10 animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-10">
            {/* Main Sections */}
            <Section title="Overview" content={aesthetic.overview} className="md:col-span-2 lg:col-span-3" />
            <Section title="Personality" content={aesthetic.personality} />
            <Section title="Color Palette" list={aesthetic.colorPalette} isColors />
            <Section title="Fashion" list={aesthetic.fashion} />
            <Section title="Accessories" list={aesthetic.accessories} />
            <Section title="Hairstyles" list={aesthetic.hairstyles} />
            <Section title="Makeup" list={aesthetic.makeup} />
            <Section title="Room Decor" list={aesthetic.roomDecor} />
            <Section title="Music" list={aesthetic.music} />
            <Section title="Books" list={aesthetic.books} />
            <Section title="Movies & TV" list={aesthetic.moviesTv} />
            <Section title="Anime" list={aesthetic.anime} />
            <Section title="Games" list={aesthetic.games} />
            <Section title="Dream Vacation" content={aesthetic.dreamVacation} />
            <Section title="Hobbies" list={aesthetic.hobbies} />
            <Section title="Flowers" list={aesthetic.flowers} />
            <Section title="Drinks" list={aesthetic.drinks} />
            <Section title="Desserts" list={aesthetic.desserts} />
            <Section title="Favorite Season" content={aesthetic.favoriteSeason} />
            <Section title="Favorite Weather" content={aesthetic.favoriteWeather} />
            <Section title="Inspirational Quote" content={aesthetic.quote} className="md:col-span-2 lg:col-span-3 italic text-xl border-l-4 border-primary/20 pl-6" />
          </div>
        </div>
      )}
    </div>
  );
}

function Section({ title, content, list, className, isColors }: { title: string, content?: string, list?: string[], className?: string, isColors?: boolean }) {
  return (
    <div className={cn("space-y-3", className)}>
      <h5 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground opacity-50">{title}</h5>
      {content && <p className="text-muted-foreground leading-relaxed">{content}</p>}
      {list && !isColors && (
        <div className="flex flex-wrap gap-2">
          {list.map(item => (
            <span key={item} className="px-3 py-1 rounded-full glass text-xs font-medium border-white/10">{item}</span>
          ))}
        </div>
      )}
      {list && isColors && (
        <div className="flex gap-2">
          {list.map(color => (
            <div 
              key={color} 
              className="w-8 h-8 rounded-full border border-white/20 shadow-inner" 
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
        </div>
      )}
    </div>
  );
}
