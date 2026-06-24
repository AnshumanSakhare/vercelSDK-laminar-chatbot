# Vercel AI SDK + Laminar Demo

A minimal, high-fidelity Next.js application demonstrating how to instrument a Vercel AI SDK application with Laminar for structured, nested OpenTelemetry tracing and observability.

## What It Demonstrates

- **Vercel AI SDK Integration**: Built with `useChat` on the frontend and `streamText` on the backend.
- **OpenAI Integration**: Powered by `gpt-4o-mini` with real-time text streaming.
- **Custom Laminar Tracing**: Observability spans capturing:
  1. `chat-request` (Parent span covering the complete API route request).
  2. `response-generation` (Child span tracking the OpenAI LLM generation).
  3. `get-current-time-tool` (Leaf span instrumenting tool execution).
- **Automated OpenTelemetry Logging**: Automatically records input prompts, output tokens, tool call parameters, latency, and costs directly into your Laminar dashboard.

---

## Setup Instructions

1. **Install Dependencies**
   Ensure dependencies are installed:
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   Rename or open `.env.local` in the root directory and populate your API keys:
   ```env
   OPENAI_API_KEY=your_openai_api_key
   LMNR_PROJECT_API_KEY=your_laminar_project_api_key
   ```

3. **Run the Development Server**
   Start the app locally:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Demo Flow

To trace the complete workflow:
1. Navigate to [http://localhost:3000](http://localhost:3000).
2. Enter the question: **"What time is it right now?"** or click the quick action button.
3. Observe the flow:
   - The UI shows **"Executing tool getCurrentTime..."** while the model executes the tool call.
   - The tool returns the current timestamp.
   - The assistant prints the final answer utilizing the tool's result.
4. **Open your Laminar Dashboard**:
   - Go to your Laminar Project dashboard.
   - View the nested trace: `chat-request` containing the `response-generation` child span, which itself contains the `get-current-time-tool` leaf span and the raw OpenAI model call span.
   - Inspect the request's inputs, outputs, latency, tokens, and estimated cost. Refer to the [Laminar Overview Documentation](https://laminar.sh/docs/overview) for details on monitoring.
