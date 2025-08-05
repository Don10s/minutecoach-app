"use server";
import { generateWeakAnswers as genkitGenerateWeakAnswers, type GenerateWeakAnswersInput } from "@/ai/flows/generate-weak-answers";

export async function generateWeakAnswers(input: GenerateWeakAnswersInput) {
  // Add any server-side validation or logic here
  return await genkitGenerateWeakAnswers(input);
}
