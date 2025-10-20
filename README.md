# Devil's Advocate Chatbot

A specialized chatbot designed to challenge users' statements and beliefs by presenting thoughtful counterarguments. Built with the [AI SDK](https://ai-sdk.dev/docs), [Next.js](https://nextjs.org/), and [OpenAI](https://openai.com) using the `gpt-5-mini` model.

## Features

- **Three Intensity Levels**: Choose between Mild, Moderate, or Intense debate styles
  - **Mild**: Gentle counterpoints ("Have you considered...", "Another perspective might be...")
  - **Moderate**: Firm but respectful opposition ("I disagree because...", "The evidence suggests otherwise...")
  - **Intense**: Strong, passionate counterarguments ("That's completely wrong because...", "Your argument fails to account for...")
- **Structured Responses**: Each response follows a consistent format:
  1. Brief acknowledgment of your position
  2. Counter position
  3. Supporting arguments or evidence
  4. A thought-provoking question
- **Real-time Streaming**: Responses stream in real-time for a natural conversation flow
- **Conversation Persistence**: Change intensity levels without losing your conversation history
- **Modern UI**: Clean, intuitive interface with color-coded intensity indicators

## How to use

To run the chatbot locally you need to:

1. Sign up at [OpenAI's Developer Platform](https://platform.openai.com/signup).
2. Go to [OpenAI's dashboard](https://platform.openai.com/account/api-keys) and create an API KEY.
3. Set the required environment variable as `OPENAI_API_KEY` in a new file called `.env.local`
4. `npm install` to install the required dependencies.
5. `npm run dev` to launch the development server.

## How it works

The chatbot uses a comprehensive system prompt that instructs GPT-5-mini to:
- Always take the opposing viewpoint to user statements
- Maintain intellectual rigor while avoiding personal attacks
- Adapt tone and language based on the selected intensity level
- Support arguments with logical reasoning and examples
- Focus on the most significant points in multi-faceted statements

## Learn More

To learn more about OpenAI, Next.js, and the AI SDK take a look at the following resources:

- [AI SDK docs](https://ai-sdk.dev/docs)
- [Vercel AI Playground](https://ai-sdk.dev/playground)
- [OpenAI Documentation](https://platform.openai.com/docs) - learn about OpenAI features and API.
- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
