// This file is machine-generated - edit with care!
'use server';
/**
 * @fileOverview Clones the styling and layout of a website from a given URL.
 *
 * - generateWebsiteClone - A function that clones website styling and layout.
 * - GenerateWebsiteCloneInput - The input type for the generateWebsiteClone function.
 * - GenerateWebsiteCloneOutput - The return type for the generateWebsiteClone function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateWebsiteCloneInputSchema = z.object({
  url: z.string().describe('The URL of the website to clone.'),
});
export type GenerateWebsiteCloneInput = z.infer<typeof GenerateWebsiteCloneInputSchema>;

const GenerateWebsiteCloneOutputSchema = z.object({
  clone: z.string().describe('The cloned HTML content of the website.'),
});
export type GenerateWebsiteCloneOutput = z.infer<typeof GenerateWebsiteCloneOutputSchema>;

export async function generateWebsiteClone(input: GenerateWebsiteCloneInput): Promise<GenerateWebsiteCloneOutput> {
  return generateWebsiteCloneFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateWebsiteClonePrompt',
  input: {schema: GenerateWebsiteCloneInputSchema},
  output: {schema: GenerateWebsiteCloneOutputSchema},
  prompt: `You are an expert web developer tasked with cloning the styling and layout of a website.

  Given the URL: {{{url}}}, extract the core HTML structure and CSS styles necessary to replicate the website's appearance.

  Return only the HTML output.`,
});

const generateWebsiteCloneFlow = ai.defineFlow(
  {
    name: 'generateWebsiteCloneFlow',
    inputSchema: GenerateWebsiteCloneInputSchema,
    outputSchema: GenerateWebsiteCloneOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
