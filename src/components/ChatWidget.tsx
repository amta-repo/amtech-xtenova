import { useEffect, useRef, useState } from 'react';
import { MessageCircle, X, Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { useLanguage } from '@/contexts/LanguageContext';

type Msg = { role: 'user' | 'assistant'; content: string; local?: 'greeting' | 'engage' };
const localCopy = {
 en: { greeting: 'Hi there! Welcome to AMTECH-BJ / XTENOVA. Let’s turn your digital presence into business opportunities.\n\nI can explain our growth plans (from 70,000 FCFA/month), website projects, Google visibility and AI assistants. What would you like to achieve?', engage: 'What would make the biggest difference for your business: more inquiries, more direct bookings, or better local visibility?' },
 fr: { greeting: 'Bonjour ! Bienvenue chez AMTECH-BJ / XTENOVA. Transformons votre présence digitale en opportunités.\n\nJe peux vous présenter nos formules (dès 70 000 FCFA/mois), sites web, visibilité Google et assistants IA. Quel objectif souhaitez-vous atteindre ?', engage: 'Qu’est-ce qui ferait la différence pour votre activité : plus de demandes, plus de réservations directes ou une meilleure visibilité locale ?' },
};

const WHATSAPP_NUMBER = '2290191134672';

// Strip markdown characters (assistant should already send plain text, but belt & suspenders).
const cleanText = (s: string) =>
  s
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/__(.*?)__/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/(^|[\s(])\*(?!\s)([^*\n]+?)\*(?=[\s).,!?]|$)/g, '$1$2')
    .replace(/^\s*\*\s+/gm, '• ');

const ChatWidget = () => {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: 'assistant',
      local: 'greeting',
      content: localCopy[language].greeting,
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const proactiveSent = useRef(false);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, loading]);

  // Proactively open the widget shortly after the visitor lands.
  useEffect(() => {
    if (proactiveSent.current) return;
    const seen = sessionStorage.getItem('xtenova_chat_greeted');
    if (seen) return;
    const t = setTimeout(() => {
      proactiveSent.current = true;
      sessionStorage.setItem('xtenova_chat_greeted', '1');
      setOpen(true);
      setMessages((m) => [
        ...m,
        {
          role: 'assistant',
          local: 'engage',
          content: localCopy[language].engage,
        },
      ]);
    }, 4000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener('open-amtech-chat', show);
    return () => window.removeEventListener('open-amtech-chat', show);
  }, []);

  const handleEscalation = (history: Msg[]) => {
    const transcript = history
      .map((m) => `${m.role === 'user' ? 'Visitor' : 'Assistant'}: ${m.content}`)
      .join('\n');
    const text = encodeURIComponent(
      `Hello AMTECH-BJ team, I was chatting with your virtual assistant and need human help.\n\n--- Chat history ---\n${transcript}`,
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
  };

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    const next = [...messages.map(m => m.local ? { ...m, content: localCopy[language][m.local] } : m), { role: 'user' as const, content: text }];
    setMessages(next);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          language,
          messages: next.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!res.ok || !res.body) {
        const err = await res.json().catch(() => ({ error: 'Something went wrong' }));
        toast.error(fr ? 'L’assistant est indisponible pour le moment. Réessayez ou contactez-nous sur WhatsApp.' : (err.error || 'Chat is unavailable. Please try again.'));
        setLoading(false);
        return;
      }

      setMessages((m) => [...m, { role: 'assistant', content: '' }]);
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let assistantText = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith('data:')) continue;
          const data = trimmed.slice(5).trim();
          if (data === '[DONE]') continue;
          try {
            const json = JSON.parse(data);
            const delta = json.choices?.[0]?.delta?.content;
            if (delta) {
              assistantText += delta;
              setMessages((m) => {
                const copy = [...m];
                copy[copy.length - 1] = { role: 'assistant', content: assistantText };
                return copy;
              });
            }
          } catch {
            // skip non-JSON keepalives
          }
        }
      }

      if (assistantText.includes('[TRIGGER_ESCALATION]')) {
        const cleaned = cleanText(assistantText.replace('[TRIGGER_ESCALATION]', '').trim());
        setMessages((m) => {
          const copy = [...m];
          copy[copy.length - 1] = { role: 'assistant', content: cleaned };
          return copy;
        });
        handleEscalation([...next, { role: 'assistant', content: cleaned }]);
      } else if (assistantText) {
        const cleaned = cleanText(assistantText);
        setMessages((m) => {
          const copy = [...m];
          copy[copy.length - 1] = { role: 'assistant', content: cleaned };
          return copy;
        });
      }
    } catch (e) {
      toast.error(fr ? 'Erreur de connexion. Veuillez réessayer.' : 'Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label={fr ? 'Ouvrir l’assistant' : 'Open chat assistant'}
          className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-primary text-primary-foreground shadow-xl hover:scale-110 transition-transform flex items-center justify-center"
        >
          <MessageCircle className="h-6 w-6" />
        </button>
      )}

      {open && (
        <div className="fixed bottom-6 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] h-[520px] max-h-[calc(100vh-3rem)] bg-background border rounded-xl shadow-2xl flex flex-col overflow-hidden animate-scale-in">
          <div className="flex items-center justify-between px-4 py-3 bg-primary text-primary-foreground">
            <div>
              <div className="font-semibold text-sm">AMTECH-BJ Assistant</div>
              <div className="text-xs opacity-80">{fr ? 'En ligne · À votre écoute' : 'Online · Here to help'}</div>
            </div>
            <button onClick={() => setOpen(false)} aria-label={fr ? 'Fermer la conversation' : 'Close chat'} className="p-1 hover:opacity-80">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-muted/30">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg px-3 py-2 text-sm whitespace-pre-wrap ${
                    m.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-background border'
                  }`}
                >
                  {(m.local ? localCopy[language][m.local] : m.role === 'assistant' ? cleanText(m.content.replace(/\[TRIGGER_ESCALATION\]?/g, '')) : m.content) ||
                    (loading && i === messages.length - 1 ? '...' : '')}
                </div>
              </div>
            ))}
            {loading && messages[messages.length - 1]?.role === 'user' && (
              <div className="flex justify-start">
                <div className="bg-background border rounded-lg px-3 py-2 text-sm">
                  <Loader2 className="h-4 w-4 animate-spin" />
                </div>
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            className="p-3 border-t flex gap-2 bg-background"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label={fr ? 'Votre message' : 'Your message'}
              placeholder={fr ? 'Écrivez votre message…' : 'Type your message…'}
              disabled={loading}
              autoFocus
            />
            <Button aria-label={fr ? 'Envoyer le message' : 'Send message'} type="submit" size="icon" disabled={loading || !input.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      )}
    </>
  );
};

export default ChatWidget;