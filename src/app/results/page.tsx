
"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Sparkles } from "@/components/Sparkles";
import { GlassContainer } from "@/components/GlassContainer";
import { Button } from "@/components/ui/button";
import { 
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
  Trophy,
  Search,
  X
} from "lucide-react";
import { QuizResult, AestheticDetail, AestheticCategory } from "@/lib/types";
import { generateAestheticDnaAnalysis } from "@/ai/flows/generate-aesthetic-dna-analysis";
import { AESTHETICS } from "@/lib/data/aesthetics";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";

export default function ResultsPage() {
  const router = useRouter();
  const [result, setResult] = useState<QuizResult | null>(null);
  const [loadingAI, setLoadingAI] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string>("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setMounted(true);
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
        .map(([name, score]) => ({ name: name as string, score: score as number }));

      const { analysis } = await generateAestheticDnaAnalysis({
        aestheticMatches: topMatches
      });
      
      setAiAnalysis(analysis);
      const updated = { ...res, aiAnalysis: analysis };
      localStorage.setItem("aesthetic_dna_result", JSON.stringify(updated));
    } catch (error) {
      // Fail silently to avoid crashing
    } finally {
      setLoadingAI(false);
    }
  };

  const allAesthetics = useMemo(() => {
    if (!result) return [];
    const rawScores = Object.entries(result.scores);
    const maxRawScore = Math.max(...rawScores.map(([, s]) => s as number)) || 1;
    
    return AESTHETICS.map(a => {
      const score = (result.scores[a.name] as number) || 0;
      const percent = Math.round((score / maxRawScore) * 100);
      return { ...a, percent };
    }).sort((a, b) => b.percent - a.percent);
  }, [result]);

  const topThree = useMemo(() => allAesthetics.slice(0, 3), [allAesthetics]);

  const filteredAesthetics = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return allAesthetics;
    return allAesthetics.filter(a => 
      a.name.toLowerCase().includes(q)
    );
  }, [allAesthetics, searchQuery]);

  const dnaCode = useMemo(() => {
    if (topThree.length < 3) return "---";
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
    if ((s['Cottagecore'] || 0) > 40) earned.push({ icon: "🌿", label: "Nature Lover" });
    if ((s['Mooncore'] || 0) > 40) earned.push({ icon: "🌙", label: "Night Dreamer" });
    if ((s['Old Money'] || 0) > 40) earned.push({ icon: "👑", label: "Elegant Soul" });
    if ((s['Dark Academia'] || 0) > 40) earned.push({ icon: "📚", label: "Bookworm" });
    if ((s['Dreamcore'] || 0) > 40) earned.push({ icon: "🎨", label: "Creative Mind" });
    return earned.slice(0, 4);
  }, [result]);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(dnaCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!result) return;
    const content = `
✨ AESTHETIC DNA PASSPORT ✨
----------------------------
ID HOLDER: ${result.userName}
DNA SIGNATURE: ${dnaCode}
ISSUE DATE: ${new Date(result.timestamp).toLocaleDateString()}

PRIMARY INFLUENCES:
${topThree.map((a, i) => `${i + 1}. ${a.name} (${a.percent}% Match)`).join('\n')}

STYLE DNA ANALYSIS:
"${aiAnalysis || "Analysis complete."}"

----------------------------
Stay unique. Stay you.
Generated by Aesthetic DNA Hub.
    `;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Aesthetic_Passport_${result.userName.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (!mounted || !result) return null;

  return (
    <main className="min-h-screen py-12 md:py-20 px-4 md:px-6 relative bg-background/50 selection:bg-primary/30">
      <Sparkles />
      
      <div className="max-w-5xl mx-auto z-10 relative space-y-12">
        <header className="text-center space-y-4 animate-in fade-in slide-in-from-top-4 duration-1000">
          <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight text-gradient">
            ✨ Your Aesthetic Passport ✨
          </h1>
          <p className="text-muted-foreground text-xl md:text-2xl font-medium">
            "A complete summary of your unique aesthetic identity."
          </p>
        </header>

        <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
          <GlassContainer className="p-0 overflow-hidden border-white/40 dark:border-white/10 shadow-2xl">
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
                      <p className="font-mono text-lg font-bold">
                        {new Date(result.timestamp).toLocaleDateString()}
                      </p>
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

        <section className="space-y-8">
          <div className="text-center space-y-2">
            <h3 className="font-headline text-3xl font-bold">Primary Influences</h3>
            <p className="text-muted-foreground">The dominant archetypes of your style identity.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {topThree.map((aesthetic, index) => (
              <ResultPodiumCard key={aesthetic.id} aesthetic={aesthetic} rank={index + 1} />
            ))}
          </div>
        </section>

        <section className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
           <GlassContainer className="p-12 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 relative overflow-hidden">
              <div className="space-y-8 relative z-10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center">
                    <Sparkle className="text-primary w-6 h-6 animate-pulse" />
                  </div>
                  <h3 className="font-headline text-3xl font-bold">Style DNA Analysis</h3>
                </div>
                
                {loadingAI ? (
                  <div className="space-y-4">
                    <div className="h-4 bg-muted/40 animate-pulse rounded-full w-full" />
                    <div className="h-4 bg-muted/40 animate-pulse rounded-full w-5/6" />
                  </div>
                ) : (
                  <p className="text-xl md:text-2xl font-body leading-relaxed text-muted-foreground italic border-l-4 border-primary/20 pl-8">
                    "{aiAnalysis || "Decoding your unique style narrative..."}"
                  </p>
                )}
              </div>
           </GlassContainer>
        </section>

        {/* Identity Lookup Section */}
        <section className="space-y-8 pt-12 border-t border-white/10">
          <div className="text-center space-y-4">
            <h3 className="font-headline text-3xl font-bold">Identity Lookup</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Find and explore any aesthetic profile by name.
            </p>
          </div>
          
          <div className="max-w-xl mx-auto relative mb-12 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5 group-focus-within:text-primary transition-colors" />
            <Input 
              placeholder="Search aesthetics (e.g. 'Coquette', 'Dark Academia')..." 
              className="h-14 pl-12 pr-12 rounded-full glass border-white/20 text-lg focus:ring-primary focus:border-primary"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          <div className="space-y-4 max-h-[600px] overflow-y-auto p-4 glass rounded-[2.5rem] border-white/10 scrollbar-hide">
            {filteredAesthetics.map((a, i) => (
              <ExpandableAestheticCard 
                key={a.id} 
                aesthetic={a} 
                isExpanded={expandedId === a.id}
                onToggle={() => setExpandedId(expandedId === a.id ? null : a.id)}
                rank={i + 1}
                isSearchMatch={!!searchQuery}
              />
            ))}
            {filteredAesthetics.length === 0 && (
              <div className="text-center py-20 opacity-50">
                <Search className="w-16 h-16 mx-auto mb-4 animate-pulse" />
                <p className="font-bold uppercase tracking-widest text-xs">No matching aesthetics found</p>
              </div>
            )}
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <GlassContainer className="p-10 space-y-8">
              <div className="flex items-center gap-4">
                <Palette className="text-primary w-6 h-6" />
                <h3 className="font-headline text-2xl font-bold">Signature Palette</h3>
              </div>
              <div className="flex items-end gap-3 h-40">
                {signaturePalette.map((color, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-3 group">
                    <div 
                      className="w-full h-full rounded-2xl shadow-inner border border-white/20 transition-all duration-500 hover:scale-110 hover:-translate-y-2" 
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
                {badges.length > 0 ? badges.map((badge, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-2xl glass border-white/20 group hover:bg-white/40 transition-all">
                    <span className="text-3xl group-hover:scale-125 transition-transform">{badge.icon}</span>
                    <span className="text-xs font-black uppercase tracking-widest">{badge.label}</span>
                  </div>
                )) : (
                  <p className="text-muted-foreground italic col-span-2 text-center py-4">Take more quizzes to earn badges!</p>
                )}
              </div>
           </GlassContainer>
        </div>

        <section className="pt-20 pb-32 flex flex-col items-center gap-12">
           <div className="flex flex-wrap justify-center gap-6">
              <Button 
                size="lg" 
                onClick={handleDownload}
                className="rounded-full h-16 px-10 text-lg bg-gradient-to-r from-primary to-secondary border-none shadow-xl hover:scale-105 transition-all text-white"
              >
                <Download className="mr-3 h-6 w-6" /> Download Passport
              </Button>
              <Link href="/quiz">
                <Button variant="ghost" size="lg" className="rounded-full h-16 px-10 text-lg glass border-white/20 hover:bg-white/20">
                  <RefreshCcw className="mr-3 h-6 w-6" /> Retake Quiz
                </Button>
              </Link>
           </div>
        </section>
      </div>
    </main>
  );
}

function ResultPodiumCard({ aesthetic, rank }: { aesthetic: any, rank: number }) {
  const Icon = rank === 1 ? Crown : (rank === 2 ? Star : Trophy);
  const colors = {
    1: "border-primary bg-primary/5",
    2: "border-secondary bg-secondary/5",
    3: "border-accent bg-accent/5",
  }[rank as 1|2|3];

  return (
    <GlassContainer className={cn("p-10 text-center relative overflow-hidden group border-2", colors)}>
       <div className="space-y-6 relative z-10">
          <div className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center bg-white dark:bg-slate-900 shadow-xl group-hover:rotate-12 transition-transform">
            <Icon className="w-8 h-8 text-primary" />
          </div>
          
          <div className="space-y-1">
            <span className="text-[10px] font-black uppercase tracking-widest opacity-50">
              {rank === 1 ? "Dominant DNA" : rank === 2 ? "Primary Influence" : "Significant Match"}
            </span>
            <h4 className="font-headline text-3xl font-bold">{aesthetic.name}</h4>
          </div>

          <div className="space-y-4">
             <div className="flex items-center justify-between text-xs font-bold px-2">
                <span>Compatibility</span>
                <span>{aesthetic.percent}%</span>
             </div>
             <Progress value={aesthetic.percent} className="h-2 glass border-none" />
          </div>
       </div>
    </GlassContainer>
  );
}

function ExpandableAestheticCard({ 
  aesthetic, 
  isExpanded, 
  onToggle, 
  rank,
  isSearchMatch 
}: { 
  aesthetic: AestheticDetail & { percent: number }, 
  isExpanded: boolean, 
  onToggle: () => void, 
  rank: number,
  isSearchMatch?: boolean
}) {
  return (
    <div className={cn(
      "glass rounded-[2.5rem] overflow-hidden transition-all duration-500 border-white/20",
      isExpanded ? "shadow-2xl ring-2 ring-primary/20 bg-white/20" : "hover:bg-white/10",
      isSearchMatch && !isExpanded && "border-primary/30"
    )}>
      <button 
        onClick={onToggle}
        className="w-full p-6 flex items-center justify-between text-left group"
      >
        <div className="flex items-center gap-6 flex-1">
          <div className={cn(
            "w-12 h-12 rounded-2xl flex items-center justify-center font-black text-sm transition-colors",
            isExpanded ? "bg-primary text-primary-foreground" : "bg-muted/50 text-muted-foreground group-hover:bg-primary/20 group-hover:text-primary"
          )}>
            {isSearchMatch ? <Search className="w-4 h-4" /> : `#${rank}`}
          </div>
          <div className="flex-1">
            <h4 className="font-headline text-2xl font-bold mb-1">{aesthetic.name}</h4>
            <div className="flex items-center gap-3">
              <span className="font-bold text-primary text-[10px] tracking-[0.2em] uppercase">{aesthetic.percent}% Match</span>
              {isSearchMatch && (
                <Badge variant="outline" className="text-[8px] uppercase tracking-widest h-5 px-2 border-primary/20 text-primary">Library Record</Badge>
              )}
            </div>
          </div>
        </div>
        <div className="w-10 h-10 rounded-full glass flex items-center justify-center group-hover:scale-110 transition-transform">
          {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </button>

      {isExpanded && (
        <div className="p-8 pt-0 border-t border-white/10 animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 mt-8">
            <ResultSection title="💖 Description" content={aesthetic.description} className="md:col-span-2" />
            <ResultSection title="🎨 Color Palette" list={aesthetic.colorPalette} isColors />
            <ResultSection title="👗 Outfit Ideas" list={aesthetic.fashion} />
            <ResultSection title="👜 Accessories" list={aesthetic.accessories} />
            <ResultSection title="🎵 Playlist Vibe" list={aesthetic.music} />
            <ResultSection title="📚 Books" list={aesthetic.books} />
            <ResultSection title="🎬 Movies" list={aesthetic.moviesTv} />
            <ResultSection title="🏡 Room Inspiration" list={aesthetic.roomDecor} />
            
            <div className="md:col-span-2 mt-4 p-8 rounded-[2rem] bg-primary/5 border border-primary/10 italic text-lg font-headline text-center text-primary/80">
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
      {content && <p className="text-muted-foreground leading-relaxed text-sm">{content}</p>}
      {list && !isColors && (
        <div className="flex flex-wrap gap-2">
          {list.map((item, idx) => (
            <Badge key={idx} variant="secondary" className="glass py-1.5 px-4 border-none text-[10px] rounded-xl">{item}</Badge>
          ))}
        </div>
      )}
      {list && isColors && (
        <div className="flex gap-4">
          {list.map((color, idx) => (
            <div 
              key={idx} 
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
