'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing real-time feedback during mock interviews.
 *
 * - realTimeFeedback - A function that takes interview responses as input and returns AI feedback.
 * - RealTimeFeedbackInput - The input type for the realTimeFeedback function.
 * - RealTimeFeedbackOutput - The return type for the realTimeFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RealTimeFeedbackInputSchema = z.object({
  response: z.string().describe('The interviewee\'s response.'),
  interviewType: z.string().describe('The type of interview (e.g., job, visa, school).'),
  transcript: z.string().optional().describe('The current transcript of the interview so far.')
});
export type RealTimeFeedbackInput = z.infer<typeof RealTimeFeedbackInputSchema>;

const RealTimeFeedbackOutputSchema = z.object({
  feedback: z.string().describe('AI feedback on the answer, tone, and confidence.'),
});
export type RealTimeFeedbackOutput = z.infer<typeof RealTimeFeedbackOutputSchema>;

export async function realTimeFeedback(input: RealTimeFeedbackInput): Promise<RealTimeFeedbackOutput> {
  return realTimeFeedbackFlow(input);
}

const realTimeFeedbackPrompt = ai.definePrompt({
  name: 'realTimeFeedbackPrompt',
  input: {schema: RealTimeFeedbackInputSchema},
  output: {schema: RealTimeFeedbackOutputSchema},
  prompt: `You are an AI interview coach providing real-time feedback to candidates.

  Analyze the following response within the context of a {{interviewType}} interview and the following interview transcript:
  Transcript: {{{transcript}}}
  Response: {{{response}}}

  Provide feedback on the following aspects:
  - Answer relevance to the question
  - Tone and clarity of speech
  - Confidence level (e.g., use of filler words, hesitation)
  - Suggest improvements for a stronger answer.

  Focus on actionable advice the candidate can implement immediately. Be concise.
  `,
});

const realTimeFeedbackFlow = ai.defineFlow(
  {
    name: 'realTimeFeedbackFlow',
    inputSchema: RealTimeFeedbackInputSchema,
    outputSchema: RealTimeFeedbackOutputSchema,
  },
  async input => {
    const {output} = await realTimeFeedbackPrompt(input);
    return output!;
  }
);
