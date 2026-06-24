'use client';

import { useChat } from '@ai-sdk/react';
import { useState, useRef, useEffect, FormEvent } from 'react';

export default function Home() {
  const [input, setInput] = useState('');
  const { messages, sendMessage, status } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const isLoading = status === 'streaming' || status === 'submitted';

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage({ text: input });
    setInput('');
  };

  const handleQuickQuestion = (question: string) => {
    sendMessage({ text: question });
  };

  return (
    <div className="flex-1 flex flex-col bg-zinc-950 text-zinc-100 font-sans min-h-screen selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-violet-900/10 blur-[120px]" />
        <div className="absolute top-[30%] left-[40%] w-[30%] h-[30%] rounded-full bg-fuchsia-900/5 blur-[100px]" />
      </div>

      <header className="border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 shadow-lg shadow-indigo-500/20">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 animate-ping opacity-25 -z-10" />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight bg-gradient-to-r from-zinc-100 via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
              Vercel AI SDK + Laminar Demo
            </h1>
            <p className="text-xs text-zinc-500 font-medium">Real-time Observability & Tracing</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="https://laminar.sh/docs/overview"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700 transition-all flex items-center gap-1.5"
          >
            Laminar Docs
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </header>

      <main className="flex-1 flex flex-col w-full max-w-4xl mx-auto px-4 md:px-6 py-6 overflow-hidden">
        {/* Intro Panel when there are no messages */}
        {messages.length === 0 ? (
          <div className="flex-1 flex flex-col justify-center items-center py-10 md:py-16 text-center animate-fade-in">
            <div className="max-w-xl space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                Next.js 15 + OpenTelemetry
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                Trace LLMs and Tools with <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">Laminar</span>
              </h2>
              <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
                This minimal application logs custom OpenTelemetry traces directly to your Laminar dashboard. 
                Ask a question that triggers a tool call to see the full nested trace.
              </p>

              <div className="border border-zinc-900 bg-zinc-950/40 rounded-2xl p-6 text-left backdrop-blur-sm">
                <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  Demo Spans Generated
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-zinc-900/50 border border-zinc-800/80">
                    <div className="font-semibold text-zinc-200 mb-1">1. chat-request</div>
                    <div className="text-zinc-500">Parent span wrapping the entire API route invocation.</div>
                  </div>
                  <div className="p-3 rounded-xl bg-zinc-900/50 border border-zinc-800/80">
                    <div className="font-semibold text-zinc-200 mb-1">2. response-generation</div>
                    <div className="text-zinc-500">Child span wrapping the LLM generation streaming call.</div>
                  </div>
                  <div className="p-3 rounded-xl bg-zinc-900/50 border border-zinc-800/80">
                    <div className="font-semibold text-zinc-200 mb-1">3. get-current-time-tool</div>
                    <div className="text-zinc-500">Leaf span wrapping tool execution when requesting time.</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs text-zinc-500 font-medium">Click a quick-action prompt below to start:</p>
                <div className="flex flex-wrap justify-center gap-2.5">
                  <button
                    onClick={() => handleQuickQuestion('What time is it right now?')}
                    className="px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-indigo-500/50 hover:bg-indigo-950/20 text-xs font-medium cursor-pointer transition-all duration-200 flex items-center gap-2"
                  >
                    <svg className="w-3.5 h-3.5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    What time is it right now?
                  </button>
                  <button
                    onClick={() => handleQuickQuestion('Tell me the current time')}
                    className="px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-indigo-500/50 hover:bg-indigo-950/20 text-xs font-medium cursor-pointer transition-all duration-200 flex items-center gap-2"
                  >
                    <svg className="w-3.5 h-3.5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Tell me the current time
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex flex-col ${
                  message.role === 'user' ? 'items-end' : 'items-start'
                } animate-fade-in-up`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    message.role === 'user'
                      ? 'bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-600/10 rounded-br-none'
                      : 'bg-zinc-900 border border-zinc-800 text-zinc-200 rounded-bl-none'
                  }`}
                >
                  {/* Render message parts instead of message.content */}
                  <div className="space-y-2">
                    {message.parts.map((part, index) => {
                      if (part.type === 'text') {
                        return (
                          <div key={index} className="whitespace-pre-wrap font-medium">
                            {part.text}
                          </div>
                        );
                      }
                      if (part.type === 'reasoning') {
                        return (
                          <div
                            key={index}
                            className="text-xs text-zinc-400 bg-zinc-950/40 border border-zinc-800/40 rounded-xl p-3 my-1 font-mono italic"
                          >
                            <span className="text-zinc-600 font-bold block not-italic mb-1 text-[10px] uppercase tracking-wider">Reasoning</span>
                            {part.text}
                          </div>
                        );
                      }
                      if (part.type === 'tool-getCurrentTime') {
                        if (part.state === 'output-available') {
                          return (
                            <div
                              key={part.toolCallId}
                              className="flex flex-col gap-1 text-xs text-zinc-400 bg-zinc-950/80 border border-zinc-800/60 rounded-xl p-3 my-2"
                            >
                              <div className="flex items-center gap-2 text-indigo-400 font-semibold">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                Tool Call Completed
                              </div>
                              <div className="font-mono text-zinc-500">
                                tool: <span className="text-zinc-300">getCurrentTime</span>
                              </div>
                              <div className="font-mono text-zinc-500 mt-1">
                                result: <code className="text-zinc-300 bg-zinc-900 px-1.5 py-0.5 rounded border border-zinc-800">{JSON.stringify(part.output)}</code>
                              </div>
                            </div>
                          );
                        }
                        return (
                          <div
                            key={part.toolCallId}
                            className="flex items-center gap-2 text-xs text-zinc-400 bg-zinc-950/80 border border-zinc-800/60 rounded-xl p-3 my-2"
                          >
                            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
                            <span>
                              Executing tool <strong className="text-indigo-400">getCurrentTime</strong>...
                            </span>
                          </div>
                        );
                      }
                      // Fallback for other potential tool invocations
                      if (part.type === 'dynamic-tool') {
                        if (part.state === 'output-available') {
                          return (
                            <div
                              key={part.toolCallId}
                              className="flex flex-col gap-1 text-xs text-zinc-400 bg-zinc-950/80 border border-zinc-800/60 rounded-xl p-3 my-2"
                            >
                              <div className="flex items-center gap-2 text-indigo-400 font-semibold">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                Tool Call Completed
                              </div>
                              <div className="font-mono text-zinc-500">
                                tool: <span className="text-zinc-300">{part.toolName}</span>
                              </div>
                              <div className="font-mono text-zinc-500 mt-1">
                                result: <code className="text-zinc-300 bg-zinc-900 px-1.5 py-0.5 rounded border border-zinc-800">{JSON.stringify(part.output)}</code>
                              </div>
                            </div>
                          );
                        }
                        return (
                          <div
                            key={part.toolCallId}
                            className="flex items-center gap-2 text-xs text-zinc-400 bg-zinc-950/80 border border-zinc-800/60 rounded-xl p-3 my-2"
                          >
                            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
                            <span>
                              Executing tool <strong className="text-indigo-400">{part.toolName}</strong>...
                            </span>
                          </div>
                        );
                      }
                      return null;
                    })}
                  </div>
                </div>
                <div className="text-[10px] text-zinc-600 mt-1 px-1 font-semibold">
                  {message.role === 'user' ? 'YOU' : 'ASSISTANT'}
                </div>
              </div>
            ))}
            
            {isLoading && messages[messages.length - 1]?.role === 'user' && (
              <div className="flex flex-col items-start animate-pulse">
                <div className="rounded-2xl rounded-bl-none px-4 py-3 bg-zinc-900 border border-zinc-800 text-zinc-400 text-sm flex items-center gap-1.5">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}

        {/* Input Form Area */}
        <footer className="mt-auto pt-4 border-t border-zinc-900/60">
          <form onSubmit={onSubmit} className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question... (e.g. 'What time is it right now?')"
              className="flex-1 bg-zinc-900/60 border border-zinc-800 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-zinc-200 placeholder:text-zinc-600 transition-all backdrop-blur-sm"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:hover:bg-indigo-600 text-white rounded-xl px-5 flex items-center justify-center font-semibold cursor-pointer transition-all shadow-lg shadow-indigo-600/10 active:scale-[0.98]"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </form>
          <div className="flex justify-between items-center text-[10px] text-zinc-600 mt-2 px-1 font-medium">
            <div>Powered by Next.js 15, Vercel AI SDK & OpenAI</div>
            <div>Traced by Laminar SDK</div>
          </div>
        </footer>
      </main>
    </div>
  );
}
