
"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { QUIZ_QUESTIONS } from "@/lib/data/quiz";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { GlassContainer } from "@/components/GlassContainer";
import { Sparkles } from "@/components/Sparkles";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { AestheticCategory } from "@/lib/types";
import Image from "next/image";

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
      scores: finalScores,
      timestamp: Date.now()
    };
    localStorage.setItem("aesthetic_dna_result", JSON.stringify(result));
    router.push("/results");
  };

  const isLastStep = currentStep === totalSteps - 1;
  const isQuestionAnswered = answers[currentQuestion.id] !== undefined;

  return (
    <main className="min-h-screen py-10 md:py-20 px-4 md:px-6 relative overflow-hidden flex flex-col items-center">
      <Sparkles />
      
      <div className="max-w-4xl w-full z-10 flex flex-col h-full">
        {/* Navigation & Progress */}
        <div className="mb-10 w-full">
          <div className="flex justify-between items-center mb-6">
            <Button 
              variant="ghost" 
              onClick={() => currentStep > 0 && setCurrentStep(currentStep - 1)}
              disabled={currentStep === 0 || isTransitioning}
              className="rounded-full glass"
            >
              <ArrowLeft className="mr-2 h-4 w-4" /> Back
            </Button>
            
            <div className="text-center hidden sm:block">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-1">
                Question {currentStep + 1} of {totalSteps}
              </p>
            </div>

            <div className="w-10" /> {/* Spacer */}
          </div>
          
          <div className="w-full h-1.5 bg-muted/30 rounded-full overflow-hidden glass border-none">
            <div 
              className="h-full bg-gradient-to-r from-primary via-secondary to-accent transition-all duration-700 ease-out" 
              style={{ width: `${progress}%` }} 
            />
          </div>
        </div>

        {/* Question Area */}
        <div className={`flex-1 transition-all duration-500 ${isTransitioning ? 'opacity-0 scale-95 translate-y-4' : 'opacity-100 scale-100 translate-y-0'}`}>
          <h2 className="font-headline text-3xl md:text-5xl font-bold mb-12 text-center leading-tight">
            {currentQuestion.text}
          </h2>

          <div className={`grid gap-4 md:gap-6 ${currentQuestion.type === 'image' ? 'grid-cols-2' : 'grid-cols-1 md:grid-cols-2'}`}>
            {currentQuestion.options.map((option, index) => {
              const isSelected = answers[currentQuestion.id] === index;
              
              if (currentQuestion.type === 'image' && option.imageUrl) {
                return (
                  <button
                    key={index}
                    onClick={() => handleSelectOption(index)}
                    className={`
                      group relative aspect-square rounded-[2rem] overflow-hidden transition-all duration-500 hover:scale-[1.02] active:scale-95
                      ${isSelected ? 'ring-8 ring-primary/40' : 'glass border-white/20'}
                    `}
                  >
                    <Image 
                      src={option.imageUrl} 
                      alt={option.text}
                      fill
                      className={`object-cover transition-transform duration-700 group-hover:scale-110 ${isSelected ? 'opacity-90' : 'opacity-100'}`}
                      data-ai-hint={option.imageHint}
                    />
                    <div className={`absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors`} />
                    {isSelected && (
                      <div className="absolute inset-0 flex items-center justify-center bg-primary/20 backdrop-blur-[2px]">
                        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-2xl scale-125 transition-transform">
                          <Check className="text-primary w-6 h-6 stroke-[3]" />
                        </div>
                      </div>
                    )}
                    <div className="absolute bottom-6 left-6 right-6">
                      <span className="text-white text-lg font-bold drop-shadow-lg">{option.text}</span>
                    </div>
                  </button>
                );
              }

              return (
                <button
                  key={index}
                  onClick={() => handleSelectOption(index)}
                  className={`
                    w-full text-left p-8 md:p-10 rounded-[2.5rem] transition-all duration-300 group relative glass
                    ${isSelected 
                      ? 'bg-primary/20 border-primary shadow-[0_0_30px_rgba(var(--primary),0.2)]' 
                      : 'hover:bg-white/10 hover:border-white/40'
                    }
                  `}
                >
                  <div className="flex justify-between items-center gap-4">
                    <span className="text-xl md:text-2xl font-medium leading-relaxed">{option.text}</span>
                    <div className={`
                      w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300
                      ${isSelected ? 'bg-primary scale-110' : 'bg-white/10 group-hover:bg-white/20'}
                    `}>
                      {isSelected ? (
                        <Check className="text-white w-6 h-6 stroke-[3]" />
                      ) : (
                        <div className="w-2 h-2 rounded-full bg-white/40" />
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {isLastStep && isQuestionAnswered && (
            <div className="mt-20 text-center animate-in fade-in slide-in-from-bottom-10 duration-1000">
              <Button 
                size="lg" 
                onClick={calculateFinalScores}
                className="h-20 px-16 rounded-full text-2xl shadow-2xl hover:scale-105 transition-all bg-gradient-to-r from-primary via-secondary to-accent border-none text-white font-bold"
              >
                Reveal My Aesthetic DNA
              </Button>
            </div>
          )}
        </div>
      </div>

      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 opacity-20 text-[10px] font-bold uppercase tracking-[0.5em] hidden md:block">
        Crafted by Aesthetic DNA
      </div>
    </main>
  );
}
