import type { Language } from '@/contexts/LanguageContext';

export const offers = [
  { id: 'visibility', price: 70000, prepaid: 190000, popular: false,
    en: { name: 'Visibility Launch', outcome: 'Be found. Be remembered.', audience: 'A strong first impression for local businesses.', features: ['Facebook + Google Business Profile posts', '2 publications per week', 'Content with professional Canva visuals', 'Monthly content planning'], bonus: 'Free photo session' },
    fr: { name: 'Démarrage Visibilité', outcome: 'Soyez trouvé. Restez en tête.', audience: 'Une présence solide pour les entreprises locales.', features: ['Publications Facebook + fiche Google Business', '2 publications par semaine', 'Contenu avec visuels Canva professionnels', 'Planification mensuelle du contenu'], bonus: 'Séance photo gratuite' } },
  { id: 'magnet', price: 120000, prepaid: 330000, popular: true,
    en: { name: 'Customer Magnet System', outcome: 'Turn attention into inquiries.', audience: 'A connected system for a more engaged audience.', features: ['Facebook + Instagram management', '2 posts per week, per platform', 'Professional visuals + short videos', 'Monthly strategy planning call', '60-day engagement growth guarantee'], bonus: 'Free photo session + 1 bonus visual' },
    fr: { name: 'Système Aimant à Clients', outcome: 'Transformez l’attention en demandes.', audience: 'Un système connecté pour une audience plus engagée.', features: ['Gestion Facebook + Instagram', '2 publications par semaine et par plateforme', 'Visuels professionnels + vidéos courtes', 'Appel mensuel de planification stratégique', 'Garantie de croissance de l’engagement à 60 jours'], bonus: 'Séance photo gratuite + 1 visuel bonus' } },
  { id: 'engine', price: 150000, prepaid: 400000, popular: false,
    en: { name: 'Turnkey Growth Engine', outcome: 'Your digital presence. Fully managed.', audience: 'We connect your online customer journey, so you can focus on your business.', features: ['Facebook, Instagram, TikTok, YouTube Shorts + X', '2 posts per week, per platform', 'Complete visual + video content creation', 'Weekly planning + monthly performance report', 'Google Business Profile + website updates', 'Priority support'], bonus: 'Free photo session + priority ad review' },
    fr: { name: 'Moteur de Croissance Clé en Main', outcome: 'Votre présence digitale. Entièrement gérée.', audience: 'Nous connectons votre parcours client en ligne, pour vous laisser gérer votre activité.', features: ['Facebook, Instagram, TikTok, YouTube Shorts + X', '2 publications par semaine et par plateforme', 'Création complète de visuels + vidéos', 'Planification hebdomadaire + rapport mensuel', 'Fiche Google Business + mises à jour du site', 'Support prioritaire'], bonus: 'Séance photo gratuite + révision pub prioritaire' } },
] as const;

export const sectors = {
  en: [
    { label: 'HOTELS & HOSPITALITY', title: 'More direct bookings. Less dependence.', text: 'A direct-booking website, social content and a WhatsApp lead journey that bring guests closer to you.', metric: 'Measure direct bookings, qualified inquiries & commission costs.' },
    { label: 'CLINICS & HEALTHCARE', title: 'Help patients find you. Make intake easier.', text: 'Local Google visibility, a clear website and an assistant for practical questions and appointment inquiries in Cotonou and Calavi.', metric: 'Measure map visibility, appointment inquiries & response times.' },
    { label: 'CONSTRUCTION & LOCAL SERVICES', title: 'Turn your expertise into your next inquiry.', text: 'A credible project showcase, local search presence and a connected quote-request journey.', metric: 'Measure qualified quote requests & inquiry-to-client conversion.' },
  ],
  fr: [
    { label: 'HÔTELS & HÉBERGEMENT', title: 'Plus de réservations directes. Moins de dépendance.', text: 'Un site de réservation directe, du contenu social et un parcours de prospects WhatsApp qui rapprochent les voyageurs de vous.', metric: 'Suivez les réservations directes, demandes qualifiées et coûts de commission.' },
    { label: 'CLINIQUES & SANTÉ', title: 'Soyez trouvé par les patients. Simplifiez l’accueil.', text: 'Visibilité locale Google, site clair et assistant pour les questions pratiques et demandes de rendez-vous à Cotonou et Calavi.', metric: 'Suivez la visibilité Maps, les demandes de rendez-vous et les délais de réponse.' },
    { label: 'BTP & SERVICES LOCAUX', title: 'Transformez votre expertise en prochaine demande.', text: 'Une vitrine de projets crédible, une présence locale et un parcours connecté de demande de devis.', metric: 'Suivez les devis qualifiés et la conversion des demandes en clients.' },
  ],
};

export const formatFcfa = (value: number, language: Language) => new Intl.NumberFormat(language === 'fr' ? 'fr-FR' : 'en-US').format(value);