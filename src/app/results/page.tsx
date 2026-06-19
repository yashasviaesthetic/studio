
"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Sparkles } from "@/components/Sparkles";
import { GlassContainer } from "@/components/GlassContainer";
import { Button } from "@/components/ui/button";
import { 
  Trophy, 
  Share2, 
  RefreshCcw, 
  Sparkle, 
  Star, 
  Crown, 
  ChevronDown, 
  ChevronUp, 
  User, 
  Calendar, 
  Dna, 
  Copy, 
  Check, 
  Download, 
  Palette, 
  Award,
  BookOpen,
  Music,
  Heart,
  ExternalLink
} from "lucide-react";
import { QuizResult, AestheticDetail, AestheticCategory } from "@/lib/types";
import { generateAestheticDnaAnalysis } from "@/ai/flows/generate-aesthetic-dna-analysis";
import { AESTHETICS } from "@/lib/data/aesthetics";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export default function ResultsPage() {
  const router = useRouter();
  const [result, setResult] = useState<QuizResult | null>(null);
  const [loadingAI, setLoadingAI] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string>("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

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

  const allAesthetics = useMemo(() => {
    if (!result) return [];
    const rawScores = Object.entries(result.scores);
    const maxRawScore = Math.max(...rawScores.map(([, s]) => s)) || 1;
    
    return AESTHETICS.map(a => {
      const score = result.scores[a.name as AestheticCategory] || 0;
      const percent = Math.round((score / maxRawScore) * 100);
      return { ...a, percent };
    }).sort((a, b) => b.percent - a.percent);
  }, [result]);

  const topThree = useMemo(() => allAesthetics.slice(0, 3), [allAesthetics]);

  const dnaCode = useMemo(() => {
    if (topThree.length < 3) return "";
    const initials = topThree.map(a => a.name.charAt(0)).join('').toUpperCase();
    const sum = topThree.reduce((acc, a) => acc + a.percent, 0);
    return `${initials}-${sum}`;
  }, [topThree]);

  const signaturePalette = useMemo(() => {
    if (topThree.length < 3) return [];
    const p1 = topThree[0].colorPalette.slice(0, 2);
    const p2 = topThree[1].colorPalette.slice(0, 2);
    const p3 = topThree[2].colorPalette.slice(0, 1);
    return [...p1, ...p2, ...p3].map((hex, i) => ({
      hex,
      name: ['Primary', 'Accent', 'Secondary', 'Base', 'Highlight'][i]
    }));
  }, [topThree]);

  const badges = useMemo(() => {
    if (!result) return [];
    const s = result.scores;
    const earned = [];
    if ((s['Cottagecore'] || 0) > 40 || (s['Naturecore'] || 0) > 40) earned.push({ icon: "🌿", label: "Nature Lover" });
    if ((s['Mooncore'] || 0) > 40 || (s['Stargazercore'] || 0) > 40) earned.push({ icon: "🌙", label: "Night Dreamer" });
    if ((s['Old Money'] || 0) > 40 || (s['Royalcore'] || 0) > 40) earned.push({ icon: "👑", label: "Elegant Soul" });
    if ((s['Dark Academia'] || 0) > 40 || (s['Light Academia'] || 0) > 40) earned.push({ icon: "📚", label: "Bookworm" });
    if ((s['Dreamcore'] || 0) > 40 || (s['Art Hoe'] as any || 0) > 40) earned.push({ icon: "🎨", label: "Creative Mind" });
    if ((s['Gothic'] || 0) > 40 || (s['Vampirecore'] || 0) > 40) earned.push({ icon: "🖤", label: "Mysterious Spirit" });
    if ((s['Fairycore'] || 0) > 40 || (s['Celestialcore'] || 0) > 40) earned.push({ icon: "✨", label: "Dream Chaser" });
    return earned.slice(0, 4);
  }, [result]);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(dnaCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!result) return null;

  return (
    <main className="min-h-screen py-12 md:py-20 px-4 md:px-6 relative bg-background/50 selection:bg-primary/30">
      <Sparkles />
      
      <div className="max-w-5xl mx-auto z-10 relative space-y-12">
        {/* Header Section */}
        <header className="text-center space-y-4 animate-in fade-in slide-in-from-top-4 duration-1000">
          <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight text-gradient">
            ✨ Your Aesthetic Passport ✨
          </h1>
          <p className="text-muted-foreground text-xl md:text-2xl font-medium">
            "A complete summary of your unique aesthetic identity."
          </p>
        </header>

        {/* Passport Card (Header Card) */}
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
          <GlassContainer className="p-0 overflow-hidden border-white/40 dark:border-white/10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)]">
            <div className="bg-gradient-to-r from-primary/20 via-secondary/10 to-accent/20 p-8 md:p-12 relative">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Dna className="w-48 h-48 rotate-12" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
                <div className="space-y-8">
                  <div className="space-y-2">
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Identity Identification</span>
                    <h2 className="font-headline text-4xl md:text-5xl font-bold flex items-center gap-4">
                      <User className="w-10 h-10 text-primary" /> {result.userName}
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-8">
                    <div className="space-y-1">
                      <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground flex items-center gap-2">
                        <Calendar className="w-3 h-3" /> Issue Date
                      </span>
                      <p className="font-mono text-lg font-bold">{new Date(result.timestamp).toLocaleDateString()}</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground flex items-center gap-2">
                        <Dna className="w-3 h-3" /> DNA Signature
                      </span>
                      <div className="flex items-center gap-3">
                        <p className="font-mono text-2xl font-black text-primary tracking-tighter">{dnaCode}</p>
                        <Button 
                          size="icon" 
                          variant="ghost" 
                          className="h-8 w-8 rounded-full glass"
                          onClick={handleCopyCode}
                        >
                          {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center md:justify-end">
                   <div className="w-40 h-40 md:w-48 md:h-48 rounded-[2.5rem] glass border-white/50 p-1 rotate-3 shadow-2xl relative group overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-secondary/40 animate-pulse" />
                      <div className="relative w-full h-full rounded-[2.3rem] bg-white dark:bg-slate-900 flex items-center justify-center">
                        <User className="w-20 h-20 text-muted/20" />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 backdrop-blur-sm">
                           <span className="text-white text-xs font-black uppercase tracking-widest">Passport Photo</span>
                        </div>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </GlassContainer>
        </div>

        {/* Top 3 Aesthetics */}
        <section className="space-y-8">
          <div className="text-center space-y-2">
            <h3 className="font-headline text-3xl font-bold">Primary Influences</h3>
            <p className="text-muted-foreground">The dominant archetypes of your digital soul.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {topThree.map((aesthetic, index) => (
              <ResultPodiumCard key={aesthetic.id} aesthetic={aesthetic} rank={index + 1} />
            ))}
          </div>
        </section>

        {/* Personality Summary */}
        <section className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
           <GlassContainer className="p-12 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />
              <div className="space-y-8 relative z-10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center">
                    <Sparkle className="text-primary w-6 h-6 animate-pulse" />
                  </div>
                  <h3 className="font-headline text-3xl font-bold">Personality Synthesis</h3>
                </div>
                
                {loadingAI ? (
                  <div className="space-y-4">
                    <div className="h-4 bg-muted/40 animate-pulse rounded-full w-full" />
                    <div className="h-4 bg-muted/40 animate-pulse rounded-full w-5/6" />
                    <div className="h-4 bg-muted/40 animate-pulse rounded-full w-3/4" />
                  </div>
                ) : (
                  <p className="text-xl md:text-2xl font-body leading-relaxed text-muted-foreground italic border-l-4 border-primary/20 pl-8">
                    "{aiAnalysis || "Decoding your unique style narrative..."}"
                  </p>
                )}
              </div>
           </GlassContainer>
        </section>

        {/* Signature Palette & Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <GlassContainer className="p-10 space-y-8">
              <div className="flex items-center gap-4">
                <Palette className="text-primary w-6 h-6" />
                <h3 className="font-headline text-2xl font-bold">Signature Color Palette</h3>
              </div>
              <div className="flex items-end gap-3 h-40">
                {signaturePalette.map((color, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-3 group">
                    <div 
                      className="w-full h-full rounded-2xl shadow-inner border border-white/20 transition-all duration-500 group-hover:scale-105 group-hover:-translate-y-2" 
                      style={{ backgroundColor: color.hex }}
                    />
                    <div className="text-center">
                      <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{color.name}</p>
                      <p className="font-mono text-[9px] opacity-50">{color.hex}</p>
                    </div>
                  </div>
                ))}
              </div>
           </GlassContainer>

           <GlassContainer className="p-10 space-y-8">
              <div className="flex items-center gap-4">
                <Award className="text-secondary w-6 h-6" />
                <h3 className="font-headline text-2xl font-bold">Achievement Badges</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {badges.map((badge, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-2xl glass border-white/20 group hover:bg-white/40 transition-all">
                    <span className="text-3xl group-hover:scale-125 transition-transform duration-500">{badge.icon}</span>
                    <span className="text-xs font-black uppercase tracking-widest">{badge.label}</span>
                  </div>
                ))}
              </div>
           </GlassContainer>
        </div>

        {/* Explore Detailed Profiles */}
        <section className="space-y-8">
          <div className="text-center space-y-2">
            <h3 className="font-headline text-3xl font-bold">Deep Dive Analysis</h3>
            <p className="text-muted-foreground">Expand your top matches to explore your full style blueprint.</p>
          </div>
          <div className="space-y-6">
            {topThree.map((a, i) => (
              <ExpandableAestheticCard 
                key={a.id} 
                aesthetic={a as any} 
                isExpanded={expandedId === a.id}
                onToggle={() => setExpandedId(expandedId === a.id ? null : a.id)}
                rank={i + 1}
              />
            ))}
          </div>
        </section>

        {/* Complete Aesthetic Breakdown */}
        <section className="space-y-12">
          <div className="text-center space-y-2">
            <h3 className="font-headline text-3xl font-bold">Full Spectrum DNA Breakdown</h3>
            <p className="text-muted-foreground">The complete list of all 50 aesthetics mapped to your personality.</p>
          </div>
          <div className="grid grid-cols-1 gap-4 max-w-4xl mx-auto">
            {allAesthetics.map((a, i) => (
              <div key={a.id} className="flex items-center gap-6 group">
                <div className="w-12 text-right font-mono text-xs opacity-30 font-bold">#{i + 1}</div>
                <div className="flex-1 space-y-2">
                  <div className="flex justify-between items-end">
                    <span className="text-sm font-black uppercase tracking-widest">{a.name}</span>
                    <span className="text-xs font-bold text-primary">{a.percent}%</span>
                  </div>
                  <Progress value={a.percent} className="h-1.5 glass border-none overflow-hidden" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Share Section */}
        <section className="pt-20 pb-32 flex flex-col items-center gap-12">
           <div className="flex flex-wrap justify-center gap-6">
              <Button size="lg" className="rounded-full h-16 px-10 text-lg bg-gradient-to-r from-primary to-secondary border-none shadow-xl hover:scale-105 transition-all">
                <Download className="mr-3 h-6 w-6" /> Download Passport
              </Button>
              <Button variant="outline" size="lg" className="rounded-full h-16 px-10 text-lg glass border-white/20 hover:scale-105">
                <Share2 className="mr-3 h-6 w-6" /> Share Card
              </Button>
              <Link href="/quiz">
                <Button variant="ghost" size="lg" className="rounded-full h-16 px-10 text-lg glass border-white/20 hover:bg-white/20">
                  <RefreshCcw className="mr-3 h-6 w-6" /> Retake Quiz
                </Button>
              </Link>
           </div>

           <footer className="text-center space-y-4">
              <p className="text-muted-foreground font-medium flex items-center justify-center gap-2">
                Made with <Heart className="w-4 h-4 text-red-400 fill-red-400" /> by Aesthetic DNA
              </p>
              <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-30">
                Every aesthetic is beautiful in its own way.
              </p>
           </footer>
        </section>
      </div>
    </main>
  );
}

function ResultPodiumCard({ aesthetic, rank }: { aesthetic: any, rank: number }) {
  const Icon = rank === 1 ? Crown : (rank === 2 ? Star : Trophy);
  const rankColors = {
    1: "from-amber-400/20 to-amber-200/5 text-amber-500 border-amber-500/30",
    2: "from-slate-400/20 to-slate-200/5 text-slate-400 border-slate-400/30",
    3: "from-orange-400/20 to-orange-200/5 text-orange-500 border-orange-500/30",
  }[rank as keyof typeof rankColors];

  return (
    <GlassContainer className={cn("p-10 text-center relative overflow-hidden group border-2", rankColors)}>
       <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-150 transition-transform duration-1000">
         <Icon className="w-32 h-32" />
       </div>
       
       <div className="space-y-6 relative z-10">
          <div className={cn("w-16 h-16 rounded-2xl mx-auto flex items-center justify-center bg-white dark:bg-slate-900 shadow-xl group-hover:rotate-12 transition-transform", rank === 1 ? "scale-110" : "")}>
            <Icon className="w-8 h-8" />
          </div>
          
          <div className="space-y-1">
            <span className="text-[10px] font-black uppercase tracking-widest opacity-50">
              {rank === 1 ? "Dominant DNA" : rank === 2 ? "Primary Influence" : "Significant Match"}
            </span>
            <h4 className="font-headline text-3xl font-bold">{aesthetic.name}</h4>
          </div>

          <div className="space-y-4">
             <div className="flex items-center justify-between text-xs font-bold px-2">
                <span>Match Rate</span>
                <span>{aesthetic.percent}%</span>
             </div>
             <Progress value={aesthetic.percent} className="h-2 glass border-none" />
          </div>

          <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
            {aesthetic.description}
          </p>
       </div>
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
              <span className="font-bold text-primary text-xs">{aesthetic.percent}% Match</span>
            </div>
          </div>
        </div>
        <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:scale-110 transition-transform">
          {isExpanded ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
        </div>
      </button>

      {isExpanded && (
        <div className="p-10 pt-0 border-t border-white/10 animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 mt-10">
            <ResultSection title="💖 Description" content={aesthetic.description} className="md:col-span-2" />
            <ResultSection title="🎨 Color Palette" list={aesthetic.colorPalette} isColors />
            <ResultSection title="👗 Outfit Ideas" list={aesthetic.fashion} />
            <ResultSection title="💄 Makeup" list={aesthetic.makeup} />
            <ResultSection title="👜 Accessories" list={aesthetic.accessories} />
            <ResultSection title="🎵 Playlist Vibe" list={aesthetic.music} />
            <ResultSection title="📚 Books" list={aesthetic.books} />
            <ResultSection title="🎬 Movies" list={aesthetic.moviesTv} />
            <ResultSection title="🏡 Room Inspiration" list={aesthetic.roomDecor} />
            <ResultSection title="🛍️ Shopping Suggestions" list={aesthetic.shoppingSuggestions} className="md:col-span-2" />
            
            <div className="md:col-span-2 mt-4 p-8 rounded-[2rem] bg-primary/5 border border-primary/10 italic text-xl font-headline text-center text-primary/80">
              "{aesthetic.quote}"
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ResultSection({ title, content, list, className, isColors }: { title: string, content?: string, list?: string[], className?: string, isColors?: boolean }) {
  return (
    <div className={cn("space-y-4", className)}>
      <h5 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground flex items-center gap-2">
        {title}
      </h5>
      {content && <p className="text-muted-foreground leading-relaxed">{content}</p>}
      {list && !isColors && (
        <div className="flex flex-wrap gap-2">
          {list.map(item => (
            <Badge key={item} variant="secondary" className="glass py-1.5 px-4 border-none text-xs rounded-xl">{item}</Badge>
          ))}
        </div>
      )}
      {list && isColors && (
        <div className="flex gap-4">
          {list.map(color => (
            <div 
              key={color} 
              className="w-10 h-10 rounded-full border border-white/20 shadow-inner group relative" 
              style={{ backgroundColor: color }}
            >
               <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[8px] font-mono opacity-0 group-hover:opacity-100 transition-opacity uppercase">{color}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
