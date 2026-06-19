'use server';
/**
 * @fileOverview A Genkit flow for generating a personalized aesthetic DNA analysis.
 *
 * - generateAestheticDnaAnalysis - A function that synthesizes top aesthetic matches
 *   into a unique, personalized paragraph describing individual fashion and lifestyle DNA.
 * - GenerateAestheticDnaAnalysisInput - The input type for the generateAestheticDnaAnalysis function.
 * - GenerateAestheticDnaAnalysisOutput - The return type for the generateAestheticDnaAnalysis function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateAestheticDnaAnalysisInputSchema = z.object({
  aestheticMatches: z.array(
    z.object({
      name: z.string().describe('The name of the aesthetic category.'),
      score: z
        .number()
        .min(0)
        .max(100)
        .describe('The normalized percentage score for the aesthetic category.'),
    })
  ).describe('An array of the user\u0027s top aesthetic matches and their scores.'),
});
export type GenerateAestheticDnaAnalysisInput = z.infer<typeof GenerateAestheticDnaAnalysisInputSchema>;

const GenerateAestheticDnaAnalysisOutputSchema = z.object({
  analysis: z
    .string()
    .describe('A personalized paragraph describing the user\u0027s fashion and lifestyle DNA.'),
});
export type GenerateAestheticDnaAnalysisOutput = z.infer<typeof GenerateAestheticDnaAnalysisOutputSchema>;

export async function generateAestheticDnaAnalysis(
  input: GenerateAestheticDnaAnalysisInput
): Promise<GenerateAestheticDnaAnalysisOutput> {
  return generateAestheticDnaAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aestheticDnaAnalysisPrompt',
  input: { schema: GenerateAestheticDnaAnalysisInputSchema },
  output: { schema: GenerateAestheticDnaAnalysisOutputSchema },
  prompt: `You are an AI Personal Stylist, an expert in fashion, lifestyle, and aesthetic categorization.

The user has provided their top aesthetic matches and scores from a quiz. Your task is to synthesize these matches and generate a unique, personalized paragraph (approximately 3-5 sentences) that describes their individual fashion and lifestyle DNA.

Focus on blending the different aesthetic influences into a cohesive and inspiring narrative. Do not simply list the categories; instead, describe how they manifest in style choices, daily habits, preferences, and overall personal expression.

Top Aesthetic Matches:
{{#each aestheticMatches}}
- {{name}}: {{score}}%
{{/each}}

Based on these matches, here is your Aesthetic DNA analysis:`,
});

const generateAestheticDnaAnalysisFlow = ai.defineFlow(
  {
    name: 'generateAestheticDnaAnalysisFlow',
    inputSchema: GenerateAestheticDnaAnalysisInputSchema,
    outputSchema: GenerateAestheticDnaAnalysisOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
