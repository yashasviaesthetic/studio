
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Home, 
  Dna, 
  Palette, 
  Sparkles, 
  Library, 
  Globe, 
  FlaskConical, 
  Shuffle, 
  Settings, 
  Menu, 
  X,
  Search,
  Heart
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS = [
  { label: "Home", href: "/", icon: Home },
  { label: "My Results", href: "/results", icon: Dna },
  { label: "Mood Board", href: "/mood-board", icon: Palette },
  { label: "Dream Life", href: "/dream-life", icon: Sparkles },
  { label: "Recommendations", href: "/recommendations", icon: Heart },
  { label: "Universe", href: "/universe", icon: Globe },
  { label: "Blend Lab", href: "/blend-lab", icon: FlaskConical },
  { label: "Random", href: "/random", icon: Shuffle },
  { label: "Library", href: "/atlas", icon: Library },
  { label: "Settings", href: "/settings", icon: Settings },
];

export function Navigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className={cn(
        "fixed top-0 w-full z-50 px-6 py-4 transition-all duration-500",
        scrolled ? "py-3 glass border-b border-white/10" : "bg-transparent"
      )}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Sparkles className="text-white w-6 h-6" />
            </div>
            <span className="font-headline text-2xl font-bold tracking-tight text-gradient hidden md:block">Aesthetic DNA</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1 bg-white/10 dark:bg-black/20 p-1.5 rounded-full border border-white/10 backdrop-blur-md">
            {NAV_ITEMS.slice(0, 6).map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link key={item.href} href={item.href}>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className={cn(
                      "rounded-full h-9 px-4 text-xs font-bold transition-all",
                      isActive ? "bg-primary text-primary-foreground shadow-lg" : "hover:bg-white/10"
                    )}
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    {item.label}
                  </Button>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button 
              variant="ghost" 
              size="icon" 
              className="rounded-full glass lg:hidden"
              onClick={() => setIsOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </Button>
            <div className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.slice(6).map((item) => {
                const Icon = item.icon;
                return (
                  <Link key={item.href} href={item.href}>
                    <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/10">
                      <Icon className="w-5 h-5" />
                    </Button>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={cn(
        "fixed inset-0 z-[60] glass backdrop-blur-3xl transition-all duration-700 lg:hidden",
        isOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none"
      )}>
        <div className="p-8 h-full flex flex-col">
          <div className="flex justify-between items-center mb-12">
            <span className="font-headline text-2xl font-bold text-gradient">Menu</span>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="rounded-full glass">
              <X className="w-6 h-6" />
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                  <div className={cn(
                    "p-6 rounded-3xl flex flex-col items-center gap-3 transition-all",
                    isActive ? "bg-primary/20 border-primary" : "glass hover:bg-white/20"
                  )}>
                    <Icon className={cn("w-6 h-6", isActive ? "text-primary" : "text-muted-foreground")} />
                    <span className="text-xs font-black uppercase tracking-widest">{item.label}</span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-auto pt-8 border-t border-white/10 text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-30">Aesthetic DNA Hub</p>
          </div>
        </div>
      </div>
    </>
  );
}
