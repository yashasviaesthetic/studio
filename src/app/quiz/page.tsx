
"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { QUIZ_QUESTIONS } from "@/lib/data/quiz";
import { Button } from "@/components/ui/button";
import { Sparkles } from "@/components/Sparkles";
import { ArrowLeft, Check, Sparkle, User, ArrowRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { QuizQuestion } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";

const ANALYZING_MESSAGES = [
  "Analyzing your personality...",
  "Matching your style preferences...",
  "Comparing all 50 aesthetics...",
  "Calculating your compatibility...",
  "Creating your Aesthetic DNA...",
  "Preparing your Aesthetic Passport..."
];

/**
 * Fisher-Yates Shuffle Algorithm for better randomization
 */
function shuffleQuestions<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Selects exactly one question from each category to ensure perfect balance
 */
function getBalancedQuestions(allQuestions: QuizQuestion[]): QuizQuestion[] {
  // Group questions by category
  const grouped: Record<string, QuizQuestion[]> = {};
  allQuestions.forEach(q => {
    if (!grouped[q.category]) grouped[q.category] = [];
    grouped[q.category].push(q);
  });

  // Pick one random question from each category
  const categories = Object.keys(grouped);
  const selected: QuizQuestion[] = [];
  
  categories.forEach(cat => {
    const pool = grouped[cat];
    const randomIndex = Math.floor(Math.random() * pool.length);
    selected.push(pool[randomIndex]);
  });

  // If we have more than 20 categories, shuffle and take 20.
  // If we have exactly 20, just shuffle.
  return shuffleQuestions(selected).slice(0, 20);
}

export default function QuizPage() {
  const router = useRouter();
  const [userName, setUserName] = useState("");
  const [isEnteringName, setIsEnteringName] = useState(true);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzingIndex, setAnalyzingIndex] = useState(0);
  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Initialize randomized balanced questions
  useEffect(() => {
    const balanced = getBalancedQuestions(QUIZ_QUESTIONS);
    setSessionQuestions(balanced);
  }, []);

  // Handle Analyzing Sequence
  useEffect(() => {
    if (isAnalyzing) {
      const interval = setInterval(() => {
        setAnalyzingIndex((prev) => (prev + 1) % ANALYZING_MESSAGES.length);
      }, 700);
      
      const timeout = setTimeout(() => {
        calculateFinalScores();
      }, 4200);

      return () => {
        clearInterval(interval);
        clearTimeout(timeout);
      };
    }
  }, [isAnalyzing]);

  const handleStartQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    if (userName.trim().length >= 2) {
      setIsEnteringName(false);
    }
  };

  const currentQuestion = sessionQuestions[currentStep];
  const totalSteps = sessionQuestions.length;
  const progress = ((currentStep + 1) / totalSteps) * 100;

  const handleSelectOption = (optionIndex: number) => {
    if (isTransitioning || isAnalyzing) return;

    const newAnswers = { ...answers, [currentQuestion.id]: optionIndex };
    setAnswers(newAnswers);

    if (currentStep < totalSteps - 1) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentStep(currentStep + 1);
        setIsTransitioning(false);
      }, 400);
    } else {
      setIsAnalyzing(true);
    }
  };

  const calculateFinalScores = () => {
    const finalScores: Record<string, number> = {};
    
    Object.entries(answers).forEach(([qId, optIdx]) => {
      const question = QUIZ_QUESTIONS.find(q => q.id === parseInt(qId));
      if (question) {
        const option = question.options[optIdx];
        Object.entries(option.weights).forEach(([category, weight]) => {
          finalScores[category] = (finalScores[category] || 0) + (weight as number);
        });
      }
    });

    const result = {
      userName,
      scores: finalScores,
      timestamp: Date.now()
    };
    localStorage.setItem("aesthetic_dna_result", JSON.stringify(result));
    router.push("/results");
  };

  if (sessionQuestions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center glass">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  if (isAnalyzing) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center relative p-6 bg-background">
        <Sparkles />
        <div className="z-10 text-center space-y-8 max-w-lg">
          <div className="relative inline-block">
             <div className="absolute -inset-8 bg-primary/20 rounded-full blur-3xl animate-pulse" />
             <Loader2 className="w-20 h-20 animate-spin text-primary relative z-10 mx-auto" />
          </div>
          <div className="space-y-2">
            <h2 className="font-headline text-3xl md:text-4xl font-bold transition-all duration-500 animate-in fade-in slide-in-from-bottom-4">
              {ANALYZING_MESSAGES[analyzingIndex]}
            </h2>
            <p className="text-muted-foreground font-medium uppercase tracking-[0.2em] text-xs">Processing sequence...</p>
          </div>
        </div>
      </main>
    );
  }

  if (isEnteringName) {
    return (
      <main className="min-h-screen py-20 px-4 md:px-6 relative flex flex-col items-center justify-center bg-background/50">
        <Sparkles />
        <div className="max-w-md w-full z-10 p-12 rounded-[3rem] glass border-white/30 text-center animate-in fade-in zoom-in duration-700">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center mx-auto mb-8 shadow-xl">
            <User className="text-white w-10 h-10" />
          </div>
          <h1 className="font-headline text-4xl font-bold mb-4 tracking-tight">Welcome</h1>
          <p className="text-muted-foreground mb-8">Before we begin the analysis, what should we call you?</p>
          
          <form onSubmit={handleStartQuiz} className="space-y-6">
            <Input 
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Enter your name..."
              className="h-16 rounded-2xl glass text-center text-xl border-primary/20 focus:ring-primary"
              autoFocus
            />
            <Button 
              type="submit" 
              disabled={userName.trim().length < 2}
              className="w-full h-16 rounded-2xl text-lg font-bold bg-gradient-to-r from-primary to-secondary text-white shadow-xl hover:scale-105 transition-all disabled:opacity-50 disabled:hover:scale-100"
            >
              Begin Journey <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen py-10 md:py-20 px-4 md:px-6 relative overflow-hidden flex flex-col items-center bg-background/50">
      <Sparkles />
      
      <div className="max-w-5xl w-full z-10 flex flex-col h-full">
        {/* Navigation & Progress */}
        <div className="mb-12 w-full">
          <div className="flex justify-between items-center mb-8">
            <Button 
              variant="ghost" 
              onClick={() => currentStep > 0 && setCurrentStep(currentStep - 1)}
              disabled={currentStep === 0 || isTransitioning}
              className="rounded-full glass h-12 px-6 hover:bg-white/20 transition-all"
            >
              <ArrowLeft className="mr-2 h-5 w-5" /> Previous
            </Button>
            
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border-primary/20 mb-1">
                <Sparkle className="w-3 h-3 text-primary animate-spin-slow" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">
                  Question {currentStep + 1} of {totalSteps}
                </span>
              </div>
              <div className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest mt-2">
                Category: {currentQuestion.category}
              </div>
            </div>

            <div className="w-24" />
          </div>
          
          <div className="w-full space-y-2">
            <div className="h-2 w-full glass border-none overflow-hidden rounded-full">
               <div 
                 className="h-full bg-primary transition-all duration-500 ease-out" 
                 style={{ width: `${progress}%` }} 
               />
            </div>
            <div className="flex justify-between text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-1">
              <span>Identity Mapping</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
          </div>
        </div>

        {/* Question Area */}
        <div className={cn(
          "flex-1 transition-all duration-500 ease-in-out",
          isTransitioning ? "opacity-0 translate-y-8 scale-95 blur-sm" : "opacity-100 translate-y-0 scale-100 blur-0"
        )}>
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight tracking-tight">
              {currentQuestion.text}
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full opacity-50" />
          </div>

          <div className="grid gap-6 md:gap-8 max-w-3xl mx-auto grid-cols-1">
            {currentQuestion.options.map((option, index) => {
              const isSelected = answers[currentQuestion.id] === index;
              
              return (
                <button
                  key={index}
                  onClick={() => handleSelectOption(index)}
                  className={cn(
                    "w-full text-left p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] transition-all duration-500 group relative glass overflow-hidden border-white/30",
                    isSelected 
                      ? "bg-primary/20 border-primary shadow-[0_0_50px_rgba(var(--primary),0.3)] scale-[1.02]" 
                      : "hover:bg-white/20 hover:scale-[1.01]"
                  )}
                >
                  <div className="flex justify-between items-center gap-6 relative z-10">
                    <span className="text-xl md:text-2xl font-bold leading-snug pr-8">{option.text}</span>
                    <div className={cn(
                      "w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center transition-all duration-500 shadow-lg",
                      isSelected ? "bg-primary scale-110 rotate-0" : "bg-white/10 group-hover:bg-white/30 rotate-12"
                    )}>
                      {isSelected ? (
                        <Check className="text-white w-6 h-6 md:w-8 md:h-8 stroke-[4]" />
                      ) : (
                        <Sparkle className="text-white/40 w-5 h-5 md:w-6 md:h-6" />
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
