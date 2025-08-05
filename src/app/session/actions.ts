'use server';

/**
 * @fileOverview This file contains server actions for interview sessions.
 */

import {
  realTimeFeedback as genkitRealTimeFeedback,
  type RealTimeFeedbackInput,
} from '@/ai/flows/real-time-feedback';

/**
 * Invokes the Genkit flow to get real-time feedback for an interview response.
 * @param input - The data for the feedback request, including the user's response and context.
 * @returns A promise that resolves to the AI-generated feedback.
 */
export async function getRealTimeFeedback(input: RealTimeFeedbackInput) {
  return await genkitRealTimeFeedback(input);
}
