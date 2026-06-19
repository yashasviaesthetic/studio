
"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { QUIZ_QUESTIONS } from "@/lib/data/quiz";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Sparkles } from "@/components/Sparkles";
import { ArrowLeft, Check, Sparkle, User, ArrowRight } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { QuizQuestion } from "@/lib/types";
import { Input } from "@/components/ui/input";

export default function QuizPage() {
  const router = useRouter();
  const [userName, setUserName] = useState("");
  const [isEnteringName, setIsEnteringName] = useState(true);
  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Randomize 30 questions on mount
  useEffect(() => {
    const shuffled = [...QUIZ_QUESTIONS].sort(() => 0.5 - Math.random());
    setSessionQuestions(shuffled.slice(0, 30));
  }, []);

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
    if (isTransitioning) return;

    const newAnswers = { ...answers, [currentQuestion.id]: optionIndex };
    setAnswers(newAnswers);

    if (currentStep < totalSteps - 1) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentStep(currentStep + 1);
        setIsTransitioning(false);
      }, 400);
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
        <Sparkle className="w-10 h-10 animate-spin text-primary" />
      </div>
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

  const isLastStep = currentStep === totalSteps - 1;
  const isQuestionAnswered = answers[currentQuestion.id] !== undefined;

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
                  Sequence {currentStep + 1} of {totalSteps}
                </span>
              </div>
              {userName && (
                <div className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest mt-2">
                  Analyzing for {userName}
                </div>
              )}
            </div>

            <div className="w-24" />
          </div>
          
          <div className="w-full h-2 bg-muted/20 rounded-full overflow-hidden glass border-none p-[2px]">
            <div 
              className="h-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full transition-all duration-700 ease-in-out" 
              style={{ width: `${progress}%` }} 
            />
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

          <div className={cn(
            "grid gap-6 md:gap-8 max-w-5xl mx-auto",
            currentQuestion.type === 'image' ? "grid-cols-2 md:grid-cols-2 lg:grid-cols-4" : "grid-cols-1 md:grid-cols-2"
          )}>
            {currentQuestion.options.map((option, index) => {
              const isSelected = answers[currentQuestion.id] === index;
              
              if (currentQuestion.type === 'image' && option.imageUrl) {
                return (
                  <button
                    key={index}
                    onClick={() => handleSelectOption(index)}
                    className={cn(
                      "group relative aspect-[3/4] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden transition-all duration-500 hover:scale-[1.03] active:scale-95 shadow-xl",
                      isSelected ? "ring-4 ring-primary ring-offset-4 ring-offset-background" : "glass border-white/20"
                    )}
                  >
                    <Image 
                      src={option.imageUrl} 
                      alt={option.text}
                      fill
                      data-ai-hint={option.imageHint}
                      className={cn(
                        "object-cover transition-all duration-1000 group-hover:scale-110",
                        isSelected ? "scale-110 brightness-75" : "brightness-90"
                      )}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80" />
                    
                    {isSelected && (
                      <div className="absolute inset-0 flex items-center justify-center bg-primary/20 backdrop-blur-[2px]">
                        <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-2xl scale-110 transition-transform">
                          <Check className="text-primary w-6 h-6 stroke-[4]" />
                        </div>
                      </div>
                    )}
                    
                    <div className="absolute bottom-6 left-6 right-6">
                      <span className="text-white text-lg font-bold leading-tight drop-shadow-md block transform group-hover:-translate-y-1 transition-transform">
                        {option.text}
                      </span>
                    </div>
                  </button>
                );
              }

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

          {isLastStep && isQuestionAnswered && (
            <div className="mt-24 text-center animate-in fade-in slide-in-from-bottom-12 duration-1000">
              <Button 
                size="lg" 
                onClick={calculateFinalScores}
                className="h-20 md:h-24 px-12 md:px-20 rounded-full text-2xl md:text-3xl shadow-[0_20px_60px_-15px_rgba(var(--primary),0.5)] hover:scale-105 active:scale-95 transition-all bg-gradient-to-r from-primary via-secondary to-accent border-none text-white font-black"
              >
                Reveal {userName ? `${userName}'s` : 'My'} Aesthetic DNA
              </Button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
