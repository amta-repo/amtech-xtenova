import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import nocometab from '@/assets/partner-nocometab.jpg.asset.json';
import hena from '@/assets/partner-hena.png.asset.json';
import meilleure from '@/assets/partner-meilleure-vie.jpg.asset.json';
import ivatis from '@/assets/partner-ivatis.jpg.asset.json';
import ndc from '@/assets/partner-ndc.jpg.asset.json';

const partners = [
  { name: 'Nocometab BTP', url: 'https://nocometabbtp.com', image: nocometab.url },
  { name: 'Hena BTP', url: 'https://henabtp.com', image: hena.url },
  { name: 'Cabinet Meilleure Vie', url: 'https://cabinetmeilleurvie.com', image: meilleure.url },
  { name: 'Cabinet Ivatis', url: 'https://cabinetivatis.com', image: ivatis.url },
  { name: 'NDC Conseils', url: 'https://ndcconseils.com', image: ndc.url },
];
export default function Partners() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  return <section className="partner-section" aria-labelledby="partners-heading"><div className="premium-container">
    <div className="partner-heading"><div><span className="eyebrow">{fr ? 'GRANDIR ENSEMBLE' : 'GROWING TOGETHER'}</span><h2 id="partners-heading">{fr ? 'Nos partenaires' : 'Our partners'}</h2></div><p>{fr ? 'Des entreprises ambitieuses. Une vision partagée.' : 'Ambitious businesses. A shared vision.'}</p></div>
    <div className="partner-grid">{partners.map(partner => <a key={partner.name} href={partner.url} target="_blank" rel="noopener noreferrer" className="partner-card" aria-label={`${partner.name} — ${fr ? 'nouvel onglet' : 'new tab'}`}><div className="partner-logo"><img src={partner.image} alt={partner.name} loading="lazy"/></div><span>{partner.name}<ArrowUpRight size={14}/></span></a>)}</div>
  </div></section>;
}