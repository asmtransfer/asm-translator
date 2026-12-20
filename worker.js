export default { async fetch(request, env) { return Response.json({service:'ASM Translator', status:'ready', geminiConfigured: Boolean(env.GEMINI_API_KEY)}); } };

// Trigger initial connected build.
