"use server";

import {
  personalizedCoffeeRecommendations,
  type PersonalizedCoffeeRecommendationsInput,
  type PersonalizedCoffeeRecommendationsOutput,
} from "@/ai/flows/personalized-coffee-recommendations";

export async function getPersonalizedCoffeeRecommendation(
  input: PersonalizedCoffeeRecommendationsInput
): Promise<PersonalizedCoffeeRecommendationsOutput> {
  // In a real app, you might add authentication checks here
  // to ensure the user is logged in before calling the AI flow.
  
  const result = await personalizedCoffeeRecommendations(input);
  return result;
}
