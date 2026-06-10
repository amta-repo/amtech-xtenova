import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  CheckCircle,
  Phone,
  Mail,
  Sparkles,
  TrendingUp,
  Crown,
  Bot,
  Gift,
  Star,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const { t } = useLanguage();

  const packages = [
    {
      icon: Sparkles,
      name: 'Social Presence Plan',
      tagline: 'Stay visible online',
      price: '50,000',
      prepaid: '135,000',
      prepaidSave: 'Save 15,000 FCFA',
      highlight: false,
      color: 'from-primary/80 to-primary',
      features: [
        'Facebook page management',
        '2 posts per week',
        'Basic content creation (text + visuals)',
        'Professional Canva-based designs',
        'Monthly content planning',
      ],
      audience: 'Perfect for small businesses who just want to stay active online.',
    },
    {
      icon: TrendingUp,
      name: 'Business Growth Plan',
      tagline: 'Grow reach & engagement',
      price: '100,000',
      prepaid: '270,000',
      prepaidSave: 'Save 30,000 FCFA',
      highlight: false,
      color: 'from-gold to-gold-dark',
      features: [
        'Facebook + Instagram management',
        '2 posts per week per platform',
        'Content creation (text, visuals, short videos)',
        'Basic growth strategy',
        'Engagement optimization',
        'Monthly content planning',
      ],
      audience: 'For businesses that want consistent growth and customer inquiries.',
    },
    {
      icon: Crown,
      name: 'Digital Growth System',
      tagline: 'The full lead-generation engine',
      price: '150,000',
      prepaid: '405,000',
      prepaidSave: 'Save 45,000 FCFA',
      highlight: true,
      color: 'from-primary via-gold to-primary',
      features: [
        'Facebook, Instagram, TikTok, YouTube Shorts & X',
        '2 posts per week per platform',
        'Full content creation (text + visuals + videos)',
        'Weekly content planning',
        'Monthly performance report',
        'Google Business Profile management',
        'Website updates included',
        '24/7 AI Website Assistant included',
      ],
      audience: 'Our flagship: complete digital presence + AI-powered lead generation.',
    },
  ];

  const addons = [
    { name: 'AI Chatbot (standalone)', price: '20,000 FCFA/month + 50,000 FCFA setup' },
    { name: 'Lead Generation System', price: 'Custom pricing' },
    { name: 'Ad Campaigns (Facebook / Google)', price: 'Custom pricing' },
  ];

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-20 hero-gradient text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
            <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
              Services · XTENOVA (AMTECH-BJ)
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold">
              Your 24/7 Digital Growth Partner
            </h1>
            <p className="text-xl text-white/90 leading-relaxed max-w-2xl mx-auto">
              Get more customers, more visibility and more leads — without wasting time. Choose a monthly package and let our team (and AI) run your digital presence.
            </p>
            <p className="text-sm text-white/70 italic">
              "Votre réceptionniste numérique et moteur de croissance digitale 24h/24 et 7j/7"
            </p>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14 animate-fade-in">
            <Badge variant="outline" className="mb-4">Monthly Packages</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Simple plans. Real growth.</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Pick the plan that matches where your business is today. Upgrade anytime.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {packages.map((p, i) => (
              <Card
                key={i}
                className={`relative flex flex-col border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover-lift ${
                  p.highlight ? 'ring-2 ring-gold scale-[1.02]' : ''
                }`}
              >
                {p.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                    <Badge className="bg-gold text-foreground hover:bg-gold gap-1 px-3 py-1">
                      <Star className="h-3 w-3 fill-current" /> Most Popular
                    </Badge>
                  </div>
                )}
                <CardHeader className="space-y-4 pb-4">
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center text-white shadow-md`}
                  >
                    <p.icon className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{p.name}</h3>
                    <p className="text-sm text-muted-foreground">{p.tagline}</p>
                  </div>
                  <div className="pt-2">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold">{p.price}</span>
                      <span className="text-sm text-muted-foreground">FCFA / month</span>
                    </div>
                    <div className="text-xs text-gold mt-1">
                      3-month prepaid: {p.prepaid} FCFA · {p.prepaidSave}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col space-y-6">
                  <ul className="space-y-3 flex-1">
                    {p.features.map((f, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <CheckCircle className="h-4 w-4 text-gold flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs italic text-muted-foreground">{p.audience}</p>
                  <Button
                    variant={p.highlight ? 'gold' : 'default'}
                    className="w-full"
                    asChild
                  >
                    <Link to="/contact">Get Started</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* AI Assistant Feature */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <Badge variant="outline" className="gap-1">
                <Bot className="h-3 w-3" /> Core Feature
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-bold">
                Your 24/7 AI Website Assistant
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                A digital receptionist that works while you sleep — answering questions, capturing leads, and turning visitors into customers around the clock.
              </p>
              <ul className="space-y-3">
                {[
                  'Answers customer questions automatically',
                  'Captures leads (name, phone, email)',
                  'Provides accurate business information',
                  'Converts website visitors into customers',
                  'Works 24/7 — even when you are offline',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-gold flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-muted-foreground italic">
                Included free with the Digital Growth System — or add as a standalone for 20,000 FCFA/month.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square max-w-md mx-auto bg-gradient-to-br from-primary via-gold to-primary rounded-3xl shadow-2xl flex items-center justify-center text-white">
                <Bot className="h-40 w-40 opacity-90" />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-background rounded-xl shadow-xl px-4 py-3 border">
                <div className="flex items-center gap-2 text-sm">
                  <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  Online · replies instantly
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Add-ons & Referral */}
      <section className="py-20">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-8">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <h3 className="text-2xl font-bold">Optional Add-ons</h3>
              <p className="text-sm text-muted-foreground">Boost any package with extra services.</p>
            </CardHeader>
            <CardContent className="space-y-4">
              {addons.map((a, i) => (
                <div key={i} className="flex justify-between items-center border-b last:border-0 pb-3 last:pb-0">
                  <span className="font-medium">{a.name}</span>
                  <span className="text-sm text-muted-foreground text-right">{a.price}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-primary to-gold text-white">
            <CardHeader>
              <Gift className="h-8 w-8 mb-2" />
              <h3 className="text-2xl font-bold">Referral Program</h3>
              <p className="text-sm text-white/90">Refer another business and get rewarded.</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                <div className="font-semibold">Option 1</div>
                <div className="text-sm text-white/90">10% commission on first payment</div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                <div className="font-semibold">Option 2</div>
                <div className="text-sm text-white/90">1 month free service (same package level)</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 construction-gradient text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-bold">
              Ready to grow your business online?
            </h2>
            <p className="text-lg text-white/90">
              Book a free consultation — we will recommend the right plan for your goals and budget.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="gold" size="xl" asChild>
                <Link to="/contact">
                  Talk to us
                  <Mail className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline-gold" size="xl" asChild>
                <a href="tel:+2290191134672">
                  <Phone className="mr-2 h-5 w-5" />
                  +229 01 91 13 46 72
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
