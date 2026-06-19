
"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles } from "@/components/Sparkles";
import { GlassContainer } from "@/components/GlassContainer";
import { Button } from "@/components/ui/button";
import { Trophy, Share2, RefreshCcw, Sparkle, Star, Crown } from "lucide-react";
import { AestheticCategory, QuizResult } from "@/lib/types";
import { generateAestheticDnaAnalysis } from "@/ai/flows/generate-aesthetic-dna-analysis";
import Link from "next/link";

export default function ResultsPage() {
  const router = useRouter();
  const [result, setResult] = useState<QuizResult | null>(null);
  const [loadingAI, setLoadingAI] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string>("");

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

  const sortedScores = Object.entries(result.scores)
    .sort(([, a], [, b]) => b - a);
  
  const topThree = sortedScores.slice(0, 3);
  const others = sortedScores.slice(3, 10);

  return (
    <main className="min-h-screen py-20 px-6 relative">
      <Sparkles />
      
      <div className="max-w-5xl mx-auto z-10 relative">
        <header className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-primary/20 text-primary-foreground text-sm font-bold mb-4">
            <Crown className="w-4 h-4" /> Analysis Complete
          </div>
          <h1 className="font-headline text-5xl md:text-7xl font-bold mb-4 tracking-tight">
            Your Aesthetic DNA
          </h1>
          <p className="text-muted-foreground text-lg">
            A precise synthesis of your style, soul, and spirit.
          </p>
        </header>

        {/* Top 3 Ranking */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Silver - Rank 2 */}
          <div className="md:order-1 order-2 mt-0 md:mt-10">
            <GlassContainer className="text-center border-slate-300 dark:border-slate-700 bg-slate-100/20">
              <div className="w-16 h-16 rounded-full bg-slate-300 flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Star className="text-white w-8 h-8" />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Primary Match</p>
              <h3 className="font-headline text-3xl font-bold mb-4">{topThree[1]?.[0] || 'Soulful'}</h3>
              <div className="text-5xl font-bold text-slate-400 opacity-50">2nd</div>
            </GlassContainer>
          </div>

          {/* Gold - Rank 1 */}
          <div className="md:order-2 order-1 transform scale-110">
            <GlassContainer className="text-center border-amber-300 dark:border-amber-700 bg-amber-50/20 ring-4 ring-amber-400/20">
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-200 flex items-center justify-center mx-auto mb-6 shadow-xl animate-float">
                <Crown className="text-white w-10 h-10" />
              </div>
              <p className="text-sm font-bold uppercase tracking-widest text-amber-600 mb-2">Dominant DNA</p>
              <h3 className="font-headline text-4xl font-bold mb-4">{topThree[0]?.[0]}</h3>
              <div className="text-6xl font-bold text-amber-500">1st</div>
            </GlassContainer>
          </div>

          {/* Bronze - Rank 3 */}
          <div className="md:order-3 order-3 mt-0 md:mt-20">
            <GlassContainer className="text-center border-orange-300 dark:border-orange-700 bg-orange-50/20">
              <div className="w-16 h-16 rounded-full bg-orange-300 flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Trophy className="text-white w-8 h-8" />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-orange-500 mb-2">Influence</p>
              <h3 className="font-headline text-3xl font-bold mb-4">{topThree[2]?.[0] || 'Inspired'}</h3>
              <div className="text-5xl font-bold text-orange-400 opacity-50">3rd</div>
            </GlassContainer>
          </div>
        </div>

        {/* AI Analysis Section */}
        <section className="mb-16">
          <GlassContainer className="relative overflow-hidden p-10 bg-gradient-to-br from-primary/5 to-secondary/5">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                <Sparkle className="text-white w-6 h-6 animate-pulse" />
              </div>
              <h2 className="font-headline text-3xl font-bold">AI Stylist Synthesis</h2>
            </div>
            
            {loadingAI ? (
              <div className="space-y-4">
                <div className="h-4 bg-muted animate-pulse rounded w-full" />
                <div className="h-4 bg-muted animate-pulse rounded w-3/4" />
                <div className="h-4 bg-muted animate-pulse rounded w-5/6" />
              </div>
            ) : (
              <p className="text-xl leading-relaxed font-body italic text-muted-foreground">
                "{aiAnalysis}"
              </p>
            )}
            
            <div className="mt-8 flex gap-4">
              <Button onClick={() => triggerAIAnalysis(result)} variant="ghost" className="rounded-full glass text-xs">
                <RefreshCcw className="mr-2 h-3 w-3" /> Regenerate Analysis
              </Button>
            </div>
          </GlassContainer>
        </section>

        {/* Percentage Breakdown */}
        <section className="mb-16">
          <h2 className="font-headline text-3xl font-bold mb-8 text-center">Full Spectrum Breakdown</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {others.map(([name, score], i) => (
              <div key={name} className="glass p-6 rounded-2xl flex justify-between items-center group hover:bg-white/20 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center font-bold text-xs opacity-50">
                    #{i + 4}
                  </div>
                  <span className="font-headline text-xl font-medium">{name}</span>
                </div>
                <div className="font-bold text-primary">{score} pts</div>
              </div>
            ))}
          </div>
        </section>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pb-20">
          <Button size="lg" className="rounded-full px-10 h-16 shadow-xl bg-gradient-to-r from-primary to-secondary text-white border-none">
            <Share2 className="mr-2 h-5 w-5" /> Share Result
          </Button>
          <Link href="/quiz">
            <Button variant="outline" size="lg" className="rounded-full px-10 h-16 glass">
              <RefreshCcw className="mr-2 h-5 w-5" /> Retake Quiz
            </Button>
          </Link>
          <Link href="/atlas">
            <Button variant="ghost" size="lg" className="rounded-full px-10 h-16 glass">
              Explore All Aesthetics
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
