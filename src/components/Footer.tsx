
"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full py-20 px-6 relative z-10 border-t border-white/10 glass mt-20">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-10">
        <div className="flex items-center gap-3 group">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
            <Sparkles className="text-white w-6 h-6" />
          </div>
          <span className="font-headline text-3xl font-bold text-gradient">Aesthetic DNA</span>
        </div>
        
        <p className="text-muted-foreground text-center max-w-lg leading-relaxed italic">
          "Uncovering the visual soul of a new generation. Every identity is a masterpiece of cultural influences, personal memories, and unique style."
        </p>

        <div className="flex flex-wrap justify-center gap-8 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">
          <Link href="/universe" className="hover:text-primary transition-colors">Universe</Link>
          <Link href="/atlas" className="hover:text-primary transition-colors">Atlas</Link>
          <Link href="/blend-lab" className="hover:text-primary transition-colors">Blend Lab</Link>
          <Link href="/random" className="hover:text-primary transition-colors">Random</Link>
          <Link href="/settings" className="hover:text-primary transition-colors">Settings</Link>
        </div>

        <div className="flex flex-col items-center gap-4 pt-10 border-t border-white/5 w-full">
          <p className="text-muted-foreground text-sm flex items-center gap-2">
            Made with <Heart className="w-4 h-4 text-red-400 fill-red-400" /> by Aesthetic DNA
          </p>
          <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-30">
            © {new Date().getFullYear()} Aesthetic DNA • Every aesthetic is beautiful in its own way.
          </p>
        </div>
      </div>
    </footer>
  );
}
