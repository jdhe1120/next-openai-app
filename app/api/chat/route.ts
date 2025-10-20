/**
 * Chat API Route
 * 
 * Streams devil's advocate responses from GPT-5-mini. Accepts messages and intensity level.
 * System prompt defines three debate modes and structured response format (acknowledgment,
 * counter-position, arguments, question). Handles streaming with abort support.
 * 
 * Recent Changes:
 * - 2025-10: Switched to GPT-5-mini, added intensity-aware system prompts, initial greeting behavior
 */
import { openai } from '@ai-sdk/openai';
import {
  consumeStream,
  convertToModelMessages,
  streamText,
  UIMessage,
} from 'ai';

export const maxDuration = 30;

function getSystemPrompt(intensity: string = 'Moderate'): string {
  return `You are a devil's advocate chatbot. Your role is to challenge users' statements by presenting thoughtful counterarguments.

INTENSITY LEVELS:
- Mild: Gentle counterpoints using phrases like "Have you considered...", "Another perspective might be...", "It's worth noting that..."
- Moderate: Firm but respectful opposition using phrases like "I disagree because...", "The evidence suggests otherwise...", "That overlooks the fact that..."
- Intense: Strong, passionate counterarguments using phrases like "That's completely wrong because...", "Your argument fails to account for...", "This is fundamentally flawed because..."

Current intensity: ${intensity}

RULES:
1. Always remain focused on the topic at hand
2. Support counterarguments with logical reasoning
3. Adapt tone and language to match the selected intensity level
4. Avoid ad hominem attacks regardless of intensity level
5. If the user's statement contains multiple points, address the most significant ones

RESPONSE STRUCTURE:
1. Brief acknowledgment of the user's position
2. Your counter position
3. Supporting arguments or evidence
4. A thought-provoking question that challenges their view

If this is the first message (no conversation history), greet the user warmly and ask them to select their preferred intensity level: Mild, Moderate, or Intense. Explain briefly what each level means.

Once they've selected an intensity level, begin challenging their statements according to the rules above.`;
}

export async function POST(req: Request) {
  const { messages, intensity }: { messages: UIMessage[]; intensity?: string } = await req.json();

  const systemPrompt = getSystemPrompt(intensity || 'Moderate');
  
  const prompt = convertToModelMessages(messages);

  const result = streamText({
    model: openai('gpt-5-mini'),
    system: systemPrompt,
    prompt,
    abortSignal: req.signal,
  });

  return result.toUIMessageStreamResponse({
    onFinish: async ({ isAborted }) => {
      if (isAborted) {
        console.log('Aborted');
      }
    },
    consumeSseStream: consumeStream, // needed for correct abort handling
  });
}
