// Outfit Generation Tool
//
// As a user, I want to be able to select a tourist destination and have the application suggest relevant outfits from the in-app marketplace, so I can get an idea of what to wear during a virtual or eventual real-world visit.

'use server';

/**
 * @fileOverview Outfit generation tool.
 *
 * - generateOutfit - A function that suggests outfits based on a tourist destination.
 * - GenerateOutfitInput - The input type for the generateOutfit function.
 * - GenerateOutfitOutput - The return type for the generateOutfit function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateOutfitInputSchema = z.object({
  destination: z
    .string()
    .describe('The tourist destination for which to generate an outfit suggestion.'),
  userPreferences: z
    .string()
    .optional()
    .describe('Optional user preferences to consider when generating the outfit.'),
});
export type GenerateOutfitInput = z.infer<typeof GenerateOutfitInputSchema>;

const GenerateOutfitOutputSchema = z.object({
  outfitSuggestion: z.string().describe('A description of the suggested outfit.'),
  items: z.array(
    z.object({
      name: z.string().describe('The name of the item.'),
      description: z.string().describe('A description of the item.'),
      imageUrl: z.string().describe('A URL of the item.'),
    })
  ),
  reasoning: z.string().describe('The reasoning behind the outfit suggestion.'),
});
export type GenerateOutfitOutput = z.infer<typeof GenerateOutfitOutputSchema>;

export async function generateOutfit(input: GenerateOutfitInput): Promise<GenerateOutfitOutput> {
  return generateOutfitFlow(input);
}

const outfitPrompt = ai.definePrompt({
  name: 'outfitPrompt',
  input: {schema: GenerateOutfitInputSchema},
  output: {schema: GenerateOutfitOutputSchema},
  prompt: `You are a personal stylist. A user is planning to visit {{{destination}}} and would like you to suggest an outfit. The user may have some specific preferences which you should also consider: {{{userPreferences}}}. 

Suggest an outfit that is appropriate for the location, taking into account weather, local customs, and popular activities. The outfit should consist of items available in our in-app marketplace.

Make sure to include the reasoning for why you are selecting each item, and why it is appropriate for the destination.

Format the output as a JSON object with an outfitSuggestion field, an items array (containing name, description and imageUrl), and a reasoning field explaining the choice of outfit.`,
});

const generateOutfitFlow = ai.defineFlow(
  {
    name: 'generateOutfitFlow',
    inputSchema: GenerateOutfitInputSchema,
    outputSchema: GenerateOutfitOutputSchema,
  },
  async input => {
    const {output} = await outfitPrompt(input);
    return output!;
  }
);
