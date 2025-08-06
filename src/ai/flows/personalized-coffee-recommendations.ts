'use server';
/**
 * @fileOverview This file implements the personalized coffee recommendations flow.
 *
 * - personalizedCoffeeRecommendations - A function that generates personalized coffee recommendations based on user preferences.
 * - PersonalizedCoffeeRecommendationsInput - The input type for the personalizedCoffeeRecommendations function.
 * - PersonalizedCoffeeRecommendationsOutput - The return type for the personalizedCoffeeRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedCoffeeRecommendationsInputSchema = z.object({
  orderHistory: z
    .string()
    .describe('The past order history of the user.'),
  preferences: z
    .string()
    .describe('The coffee preferences of the user (e.g., strong, sweet, iced).'),
});
export type PersonalizedCoffeeRecommendationsInput =
  z.infer<typeof PersonalizedCoffeeRecommendationsInputSchema>;

const PersonalizedCoffeeRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('A list of personalized coffee recommendations for the user.'),
});
export type PersonalizedCoffeeRecommendationsOutput =
  z.infer<typeof PersonalizedCoffeeRecommendationsOutputSchema>;

export async function personalizedCoffeeRecommendations(
  input: PersonalizedCoffeeRecommendationsInput
): Promise<PersonalizedCoffeeRecommendationsOutput> {
  return personalizedCoffeeRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedCoffeeRecommendationsPrompt',
  input: {schema: PersonalizedCoffeeRecommendationsInputSchema},
  output: {schema: PersonalizedCoffeeRecommendationsOutputSchema},
  prompt: `You are a coffee expert. Based on the user's order history and preferences, provide personalized coffee recommendations.

Order History: {{{orderHistory}}}
Preferences: {{{preferences}}}

Recommendations:`,
});

const personalizedCoffeeRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedCoffeeRecommendationsFlow',
    inputSchema: PersonalizedCoffeeRecommendationsInputSchema,
    outputSchema: PersonalizedCoffeeRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
