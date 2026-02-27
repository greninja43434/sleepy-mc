'use server';
/**
 * @fileOverview An AI-powered economy advisor for Sleepy MC players.
 *
 * - economyStrategyAdvisor - A function that provides personalized strategies and tips for in-game wealth.
 * - EconomyStrategyAdvisorInput - The input type for the economyStrategyAdvisor function.
 * - EconomyStrategyAdvisorOutput - The return type for the economyStrategyAdvisor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EconomyStrategyAdvisorInputSchema = z.object({
  playerSituation: z
    .string()
    .describe(
      "A description of the player's current in-game situation, resources, goals, and any specific questions they have regarding improving their wealth in Sleepy MC."
    ),
});
export type EconomyStrategyAdvisorInput = z.infer<
  typeof EconomyStrategyAdvisorInputSchema
>;

const EconomyStrategyAdvisorOutputSchema = z.object({
  strategySummary: z
    .string()
    .describe('A concise summary of the overall economy strategy recommended.'),
  actionableSteps: z
    .array(z.string())
    .describe(
      'A list of concrete, actionable steps the player can take to improve their wealth.'
    ),
  generalTips: z
    .array(z.string())
    .describe(
      'A list of general tips and best practices for economic success in Sleepy MC.'
    ),
  disclaimer: z
    .string()
    .describe(
      'A disclaimer stating that the advice is AI-generated and should be used as a suggestion.'
    ),
});
export type EconomyStrategyAdvisorOutput = z.infer<
  typeof EconomyStrategyAdvisorOutputSchema
>;

export async function economyStrategyAdvisor(
  input: EconomyStrategyAdvisorInput
): Promise<EconomyStrategyAdvisorOutput> {
  return economyStrategyAdvisorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'economyStrategyAdvisorPrompt',
  input: {schema: EconomyStrategyAdvisorInputSchema},
  output: {schema: EconomyStrategyAdvisorOutputSchema},
  prompt: `You are an expert economy advisor for the Minecraft server Sleepy MC. Your goal is to provide personalized strategies and tips to players to help them improve their in-game wealth and become richer.

Here is information about the Sleepy MC server economy:
🌙💤✨ WELCOME TO SLEEPY MC! 💰⚔️🔥
🚀🌎 The Ultimate Economy Survival Experience 🏆💎

🟢 Gamemodes: Economy, Survival, Bedwars, Skyblock, Factions
💎 GRIND → TRADE → BECOME THE RICHEST
Sleepy MC isn’t just survival — it’s an economy empire.
🔥 Earn SHARDS by grinding
🛒 Buy ranks & upgrades — or earn everything for FREE
🐣 Use our SPECIAL SPAWNERS to build insane farms
📈 Build shops, trade with players, dominate the market
🏆 Race to become the RICHEST on the server
✨ FEATURES
💰 Player-driven economy
🧱 Custom spawners & loot system
🏪 Shops & trading
🎖 Ranks you can BUY or GRIND

Based on the player's situation, provide a comprehensive strategy that includes a summary, actionable steps, and general tips. Ensure the advice is practical and directly applicable to the Sleepy MC game mechanics.

Player's Situation: {{{playerSituation}}}`,
});

const economyStrategyAdvisorFlow = ai.defineFlow(
  {
    name: 'economyStrategyAdvisorFlow',
    inputSchema: EconomyStrategyAdvisorInputSchema,
    outputSchema: EconomyStrategyAdvisorOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
