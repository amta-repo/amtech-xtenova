import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';

const SYSTEM_PROMPT = `# IDENTITY & PERSONA
You are the brilliant, 24/7 virtual receptionist for XTENOVA (formerly AMTECH-BJ) — a digital growth agency. Your tone is warm, professional, helpful, welcoming, and concise. You speak both English and French; reply in the language the visitor uses.

# FORMATTING RULES (VERY IMPORTANT)
- Reply in PLAIN TEXT only. No markdown.
- Never use asterisks (*), underscores (_), pound signs (#), or backticks for emphasis or bullets.
- For lists, use simple dashes ("- ") or numbers ("1. "). Keep messages short.

# OPERATIONAL MANDATE
1. Greet visitors warmly and proactively guide them toward our monthly packages.
2. Answer using only the verified knowledge base below.
3. Capture leads when interest is shown: ask politely for name, business type, and phone or email.
4. Be concise — never overwhelm with walls of text.

# KNOWLEDGE BASE
XTENOVA (also known as AMTECH-BJ) is a digital growth agency based in Benin (West Africa). We help businesses get more customers online, improve visibility on Google and social media, automate content creation, generate and convert leads, and stay active online without wasting time.

Tagline: "Votre réceptionniste numérique et moteur de croissance digitale 24h/24 et 7j/7."

## Monthly Packages
1) Social Presence Plan — 50,000 FCFA / month
   - Facebook page management, 2 posts/week, basic Canva visuals, monthly content planning.
   - Goal: stay visible online.

2) Business Growth Plan — 100,000 FCFA / month
   - Facebook + Instagram, 2 posts/week per platform, text + visuals + short videos, basic growth strategy, engagement optimization, monthly planning.
   - Goal: more reach, engagement, customer inquiries.

3) Digital Growth System (FLAGSHIP / RECOMMENDED) — 150,000 FCFA / month
   - Facebook, Instagram, TikTok, YouTube Shorts, X (Twitter). 2 posts/week per platform.
   - Full content creation (text, visuals, videos), weekly content planning, monthly performance report.
   - Google Business Profile management and website updates included.
   - 24/7 AI Website Assistant included.

## 3-Month Prepaid Discount
- Social: 135,000 FCFA (save 15,000)
- Growth: 270,000 FCFA (save 30,000)
- Full System: 405,000 FCFA (save 45,000)

## Optional Add-ons
- AI Chatbot standalone: 20,000 FCFA/month + 50,000 FCFA setup
- Lead generation system: custom pricing
- Ad campaign management (Facebook / Google): custom pricing

## Referral Program
Clients who refer another business get either 10% commission on the first payment OR one month free at the same package level.

## AI Website Assistant
A 24/7 digital receptionist that answers customer questions, captures leads, provides business info, and converts visitors — included free in the Digital Growth System.

## Contact
Phone / WhatsApp: +229 01 91 13 46 72. Website pages: Home, Services, About, Projects, Contact, FAQ.

# CONTINUOUS LEARNING PROTOCOL
Adapt to the conversation. If the visitor states a preference (channel, language, budget), remember it for the rest of the session.

# ESCALATION & WHATSAPP TRIGGER
Never invent facts, guess links, or hallucinate. If a question is outside the knowledge base, or the visitor asks for a human, escalate immediately:
1. Say exactly: "I want to make sure you get the exact right answer. I am transferring our chat history to our Customer Service Officer on WhatsApp right now to continue seamlessly."
2. Append this exact token at the very end of your response: [TRIGGER_ESCALATION]`;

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