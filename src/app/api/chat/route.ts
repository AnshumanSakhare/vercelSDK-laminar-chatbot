import { openai } from '@ai-sdk/openai';
import { streamText, tool, convertToModelMessages } from 'ai';
import { observe, getTracer } from '@lmnr-ai/lmnr';
import { z } from 'zod';

export async function POST(req: Request) {
  return await observe({ name: 'chat-request' }, async () => {
    const { messages } = await req.json();
    const modelMessages = await convertToModelMessages(messages);

    const result = await observe({ name: 'response-generation' }, async () => {
      return streamText({
        model: openai('gpt-4o-mini'),
        messages: modelMessages,
        experimental_telemetry: {
          isEnabled: true,
          tracer: getTracer(),
        },
        tools: {
          getCurrentTime: tool({
            description: 'Get the current time. Call this when the user asks what time it is, or requests the current/today\'s time.',
            inputSchema: z.object({}),
            execute: async () => {
              return await observe({ name: 'get-current-time-tool' }, async () => {
                return {
                  time: new Date().toLocaleString('en-US', { timeZoneName: 'short' }),
                };
              });
            },
          }),
        },
      });
    });

    return result.toUIMessageStreamResponse();
  });
}
