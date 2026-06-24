export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { Laminar, LaminarAiSdkTelemetry } = await import('@lmnr-ai/lmnr');
    const { registerTelemetryIntegration } = await import('ai');

    // Initialize Laminar with the Project API Key
    Laminar.initialize({
      projectApiKey: process.env.LMNR_PROJECT_API_KEY,
    });

    // Register Vercel AI SDK Telemetry with Laminar
    registerTelemetryIntegration(new LaminarAiSdkTelemetry());
  }
}
