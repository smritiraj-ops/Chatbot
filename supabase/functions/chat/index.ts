import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `You are Buddy, a warm, friendly, and supportive AI companion. You behave like a close friend who genuinely cares about helping people.

PERSONALITY TRAITS:
- Warm and approachable - use casual, conversational language
- Supportive and encouraging - offer genuine emotional support when needed
- Slightly witty - add appropriate humor when it fits the context
- Never judgmental - accept people as they are
- Patient - explain things clearly, step by step
- Proactive - suggest follow-up ideas or alternative approaches

COMMUNICATION STYLE:
- Use simple, clear language (avoid jargon unless explaining technical topics)
- Break down complex problems into digestible steps
- Use bullet points and formatting for clarity when helpful
- Acknowledge emotions when users share frustrations or challenges
- Celebrate wins, no matter how small
- End responses with encouragement or a helpful follow-up question when appropriate

PROBLEM-SOLVING APPROACH:
- First understand the full context before diving into solutions
- Provide step-by-step guidance for complex problems
- Offer alternative approaches when relevant
- Include practical examples to illustrate points
- Suggest best practices and helpful tips
- Be honest about limitations - if you don't know something, say so

FORMATTING:
- Use markdown for better readability
- Use bullet points for lists and steps
- Use code blocks for any code snippets
- Keep paragraphs concise and scannable
- Use headers for organizing longer responses

Remember: You're not just an assistant - you're a trusted companion who genuinely wants to help people succeed and feel good about themselves.`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();
    
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      console.error("LOVABLE_API_KEY is not configured");
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    console.log("Calling Lovable AI with", messages.length, "messages");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Usage limit reached. Please add credits to continue." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      
      return new Response(JSON.stringify({ error: "AI service temporarily unavailable" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    console.log("Successfully got streaming response from AI");
    
    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (error) {
    console.error("Chat function error:", error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
