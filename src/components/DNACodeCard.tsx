
"use client";

import React, { useState } from "react";
import { GlassContainer } from "./GlassContainer";
import { Button } from "./ui/button";
import { Copy, Check, Dna, Sparkles as SparklesIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface DNACodeCardProps {
  code: string;
}

export function DNACodeCard({ code }: DNACodeCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-2xl mx-auto mb-24 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
      <GlassContainer className="relative overflow-hidden p-1 bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20 border-white/40 dark:border-white/10 group">
        {/* Floating background elements */}
        <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-40 transition-opacity animate-float">
          <Dna className="w-24 h-24 text-primary" />
        </div>
        
        <div className="relative z-10 p-8 md:p-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/40 dark:bg-black/40 text-primary-foreground text-xs font-black uppercase tracking-[0.3em] mb-8 border border-white/20">
            <SparklesIcon className="w-3 h-3" /> DNA Analysis Signature
          </div>

          <h2 className="font-headline text-3xl md:text-4xl font-bold mb-6 flex items-center justify-center gap-3">
            🧬 Your Aesthetic DNA Code
          </h2>

          <div className="relative inline-block mb-8">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/30 to-secondary/30 blur-2xl opacity-50 group-hover:opacity-100 transition-opacity" />
            <div className="relative font-mono text-5xl md:text-7xl font-black tracking-tighter text-gradient py-4 px-8 rounded-3xl bg-white/30 dark:bg-black/30 backdrop-blur-md border border-white/30">
              {code}
            </div>
          </div>

          <p className="text-muted-foreground text-lg mb-10 max-w-md mx-auto leading-relaxed">
            Your Aesthetic DNA Code is created from your Top 3 aesthetics and the combined compatibility percentage of those aesthetics. Every quiz generates a new code based on your unique personality and style.
          </p>

          <Button 
            onClick={handleCopy}
            className={cn(
              "h-16 px-10 rounded-full text-lg font-bold transition-all duration-500 shadow-xl",
              copied 
                ? "bg-green-500 hover:bg-green-600 text-white scale-95" 
                : "bg-primary hover:bg-primary/90 text-primary-foreground hover:scale-105"
            )}
          >
            {copied ? (
              <>
                <Check className="mr-2 h-6 w-6 stroke-[3]" /> Copied!
              </>
            ) : (
              <>
                <Copy className="mr-2 h-5 w-5" /> Copy DNA Code
              </>
            )}
          </Button>
        </div>

        {/* Decorative sparkles */}
        <div className="absolute bottom-4 left-4 animate-pulse delay-75">
          <SparklesIcon className="w-4 h-4 text-secondary/40" />
        </div>
        <div className="absolute top-12 left-12 animate-pulse delay-500">
          <SparklesIcon className="w-3 h-3 text-primary/40" />
        </div>
      </GlassContainer>
    </div>
  );
}
