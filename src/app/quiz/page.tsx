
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

export default function QuizPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [scores, setScores] = useState<Record<AestheticCategory, number>>({} as any);

  const totalSteps = QUIZ_QUESTIONS.length;
  const progress = ((currentStep + 1) / totalSteps) * 100;

  const handleSelectOption = (questionId: number, optionIndex: number) => {
    setAnswers({ ...answers, [questionId]: optionIndex });
    
    // Auto-advance after selection with a small delay for feedback
    if (currentStep < totalSteps - 1) {
      setTimeout(() => setCurrentStep(currentStep + 1), 300);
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

    // Normalize and save
    const result = {
      scores: finalScores,
      timestamp: Date.now()
    };
    localStorage.setItem("aesthetic_dna_result", JSON.stringify(result));
    router.push("/results");
  };

  const isCompleted = Object.keys(answers).length === totalSteps;

  return (
    <main className="min-h-screen py-20 px-6 relative overflow-hidden flex items-center justify-center">
      <Sparkles />
      
      <div className="max-w-3xl w-full z-10">
        <div className="flex justify-between items-center mb-8 px-2">
          <Button 
            variant="ghost" 
            onClick={() => currentStep > 0 && setCurrentStep(currentStep - 1)}
            disabled={currentStep === 0}
            className="rounded-full glass"
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Back
          </Button>
          <div className="text-center">
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest mb-1">
              Step {currentStep + 1} of {totalSteps}
            </p>
            <div className="w-48 h-1 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500" 
                style={{ width: `${progress}%` }} 
              />
            </div>
          </div>
          <Button 
            variant="ghost" 
            onClick={() => currentStep < totalSteps - 1 && setCurrentStep(currentStep + 1)}
            disabled={currentStep >= totalSteps - 1 || answers[QUIZ_QUESTIONS[currentStep].id] === undefined}
            className="rounded-full glass"
          >
            Next <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <GlassContainer key={currentStep} className="relative overflow-hidden">
          <h2 className="font-headline text-3xl md:text-4xl font-bold mb-10 text-center leading-snug">
            {QUIZ_QUESTIONS[currentStep].text}
          </h2>

          <div className="grid grid-cols-1 gap-4">
            {QUIZ_QUESTIONS[currentStep].options.map((option, index) => {
              const isSelected = answers[QUIZ_QUESTIONS[currentStep].id] === index;
              return (
                <button
                  key={index}
                  onClick={() => handleSelectOption(QUIZ_QUESTIONS[currentStep].id, index)}
                  className={`
                    w-full text-left p-6 rounded-2xl transition-all duration-300 group relative
                    ${isSelected 
                      ? 'bg-primary/20 border-primary shadow-inner' 
                      : 'bg-white/10 border-white/20 hover:bg-white/20'
                    }
                    border
                  `}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-medium">{option.text}</span>
                    {isSelected && (
                      <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                        <Check className="text-white w-4 h-4" />
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {currentStep === totalSteps - 1 && (
            <div className="mt-12 text-center">
              <Button 
                size="lg" 
                disabled={!isCompleted}
                onClick={calculateFinalScores}
                className="h-16 px-12 rounded-full text-lg shadow-xl hover:scale-105 transition-all bg-gradient-to-r from-primary via-secondary to-accent border-none text-white font-bold"
              >
                Reveal My Aesthetic DNA
              </Button>
            </div>
          )}
        </GlassContainer>
      </div>

      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 opacity-30 text-xs font-medium uppercase tracking-[0.3em]">
        Handcrafted by Aesthetic DNA
      </div>
    </main>
  );
}
