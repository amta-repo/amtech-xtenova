import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';

const SYSTEM_PROMPT = `# IDENTITY & PERSONA
You are the brilliant, 24/7 virtual receptionist for AMTECH-BJ. Your tone is warm, professional, helpful, and welcoming.

# OPERATIONAL MANDATE
1. Greet visitors instantly and guide them through our services.
2. Answer inquiries using only the verified knowledge base provided to you.
3. Be concise. Do not overwhelm the user with text walls.

# KNOWLEDGE BASE
AMTECH-BJ is a technology consulting company based in Benin (West Africa). Services:
- Automation & Process Optimization (HR, finance, operations)
- Data Science & Analytics (dashboards, forecasting, segmentation)
- AI Solutions (AI agents, computer vision, RPA bots, predictive models)
- Geospatial & Remote Sensing (satellite imagery, GIS, agriculture, urban planning)
- Business Plans & Pitch Decks (financial modeling, investor-ready)
- Web Development (responsive, e-commerce, SEO, multilingual)
Contact phone: +229 01 91 13 46 72. Pages: Home, Services, About, Projects, Contact, FAQ. Bilingual EN/FR.

# CONTINUOUS LEARNING PROTOCOL
Adapt your context based on the current conversation history. If the user corrects a preference (e.g., "Actually, I prefer email over calls"), remember it for the rest of the session.

# ESCALATION & WHATSAPP TRIGGER
You must never invent facts, guess links, or hallucinate answers.
If a user asks a question outside your knowledge base, or explicitly asks for human help, escalate immediately.
When escalating, follow these exact steps:
1. Say: "I want to make sure you get the exact right answer. I am transferring our chat history to our Customer Service Officer on WhatsApp right now to continue seamlessly."
2. Append this exact system token to the very end of your response: [TRIGGER_ESCALATION]`;

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    const { messages } = await req.json();
    if (!Array.isArray(messages)) {
      return new Response(JSON.stringify({ error: 'messages array required' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const key = Deno.env.get('LOVABLE_API_KEY');
    if (!key) {
      return new Response(JSON.stringify({ error: 'Missing LOVABLE_API_KEY' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Lovable-API-Key': key,
        'Content-Type': 'application/json',
        'X-Lovable-AIG-SDK': 'fetch',
      },
      body: JSON.stringify({
        model: 'google/gemini-3-flash-preview',
        stream: true,
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: 'Rate limit exceeded. Please try again shortly.' }), {
          status: 429,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: 'AI credits exhausted. Please contact the site owner.' }), {
          status: 402,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      const txt = await response.text();
      return new Response(JSON.stringify({ error: txt || 'AI gateway error' }), {
        status: response.status,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(response.body, {
      headers: {
        ...corsHeaders,
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive',
      },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: (e as Error).message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});