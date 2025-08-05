'use server';

/**
 * @fileOverview A flow to generate common weak answers for interview practice.
 *
 * - generateWeakAnswers - A function that generates weak answers for a given interview question.
 * - GenerateWeakAnswersInput - The input type for the generateWeakAnswers function.
 * - GenerateWeakAnswersOutput - The return type for the generateWeakAnswers function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateWeakAnswersInputSchema = z.object({
  question: z.string().describe('The interview question to generate weak answers for.'),
});
export type GenerateWeakAnswersInput = z.infer<typeof GenerateWeakAnswersInputSchema>;

const GenerateWeakAnswersOutputSchema = z.object({
  weakAnswers: z.array(z.string()).describe('An array of commonly weak answers for the given question.'),
});
export type GenerateWeakAnswersOutput = z.infer<typeof GenerateWeakAnswersOutputSchema>;

export async function generateWeakAnswers(input: GenerateWeakAnswersInput): Promise<GenerateWeakAnswersOutput> {
  return generateWeakAnswersFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateWeakAnswersPrompt',
  input: {schema: GenerateWeakAnswersInputSchema},
  output: {schema: GenerateWeakAnswersOutputSchema},
  prompt: `You are an expert interview coach helping candidates prepare for their interviews.

  Given the interview question below, generate a list of 3 commonly weak answers that candidates might give.
  These answers should be realistic and reflect common mistakes or pitfalls that candidates often fall into.

  Question: {{{question}}}

  Format the output as a JSON array of strings.
  `,
});

const generateWeakAnswersFlow = ai.defineFlow(
  {
    name: 'generateWeakAnswersFlow',
    inputSchema: GenerateWeakAnswersInputSchema,
    outputSchema: GenerateWeakAnswersOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
