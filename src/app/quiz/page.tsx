
"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { QUIZ_QUESTIONS } from "@/lib/data/quiz";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { GlassContainer } from "@/components/GlassContainer";
import { Sparkles } from "@/components/Sparkles";
import { ArrowLeft, Check, Sparkle } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default function QuizPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentStep];
  const totalSteps = QUIZ_QUESTIONS.length;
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
      }, 500);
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
      scores: finalScores,
      timestamp: Date.now()
    };
    localStorage.setItem("aesthetic_dna_result", JSON.stringify(result));
    router.push("/results");
  };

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
            </div>

            <div className="w-24" /> {/* Spacer */}
          </div>
          
          <div className="w-full h-2 bg-muted/20 rounded-full overflow-hidden glass border-none p-[2px]">
            <div 
              className="h-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full transition-all duration-1000 ease-in-out" 
              style={{ width: `${progress}%` }} 
            />
          </div>
        </div>

        {/* Question Area */}
        <div className={cn(
          "flex-1 transition-all duration-700 ease-in-out",
          isTransitioning ? "opacity-0 translate-y-8 scale-95 blur-sm" : "opacity-100 translate-y-0 scale-100 blur-0"
        )}>
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="font-headline text-4xl md:text-6xl font-bold mb-4 leading-tight tracking-tight">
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
                      "group relative aspect-[3/4] rounded-[2.5rem] overflow-hidden transition-all duration-500 hover:scale-[1.03] active:scale-95 shadow-xl",
                      isSelected ? "ring-4 ring-primary ring-offset-4 ring-offset-background" : "glass border-white/20"
                    )}
                  >
                    <Image 
                      src={option.imageUrl} 
                      alt={option.text}
                      fill
                      className={cn(
                        "object-cover transition-all duration-1000 group-hover:scale-110",
                        isSelected ? "scale-110 brightness-75" : "brightness-90"
                      )}
                      data-ai-hint={option.imageHint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80" />
                    
                    {isSelected && (
                      <div className="absolute inset-0 flex items-center justify-center bg-primary/20 backdrop-blur-[2px]">
                        <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-2xl scale-110 transition-transform">
                          <Check className="text-primary w-8 h-8 stroke-[4]" />
                        </div>
                      </div>
                    )}
                    
                    <div className="absolute bottom-8 left-8 right-8">
                      <span className="text-white text-xl font-bold leading-tight drop-shadow-md block transform group-hover:-translate-y-2 transition-transform">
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
                    "w-full text-left p-10 rounded-[3rem] transition-all duration-500 group relative glass overflow-hidden border-white/30",
                    isSelected 
                      ? "bg-primary/20 border-primary shadow-[0_0_50px_rgba(var(--primary),0.3)] scale-[1.02]" 
                      : "hover:bg-white/20 hover:scale-[1.01]"
                  )}
                >
                  <div className="flex justify-between items-center gap-6 relative z-10">
                    <span className="text-xl md:text-2xl font-bold leading-snug pr-8">{option.text}</span>
                    <div className={cn(
                      "w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 shadow-lg",
                      isSelected ? "bg-primary scale-110 rotate-0" : "bg-white/10 group-hover:bg-white/30 rotate-12"
                    )}>
                      {isSelected ? (
                        <Check className="text-white w-8 h-8 stroke-[4]" />
                      ) : (
                        <Sparkle className="text-white/40 w-6 h-6" />
                      )}
                    </div>
                  </div>
                  {/* Decorative element */}
                  <div className={cn(
                    "absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-full -mr-16 -mt-16 transition-all duration-500",
                    isSelected ? "opacity-100 scale-150" : "opacity-0 scale-50"
                  )} />
                </button>
              );
            })}
          </div>

          {isLastStep && isQuestionAnswered && (
            <div className="mt-24 text-center animate-in fade-in slide-in-from-bottom-12 duration-1000">
              <Button 
                size="lg" 
                onClick={calculateFinalScores}
                className="h-24 px-20 rounded-full text-3xl shadow-[0_20px_60px_-15px_rgba(var(--primary),0.5)] hover:scale-105 active:scale-95 transition-all bg-gradient-to-r from-primary via-secondary to-accent border-none text-white font-black"
              >
                Reveal My Aesthetic DNA
              </Button>
            </div>
          )}
        </div>
      </div>

      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 opacity-20 text-[10px] font-black uppercase tracking-[0.8em] hidden md:block">
        Sequence Analysis in Progress
      </div>
    </main>
  );
}
