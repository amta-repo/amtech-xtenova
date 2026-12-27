import { ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { offers, formatFcfa } from '@/lib/growth-offers';

export default function GrowthPackages() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  return <div className="growth-packages">{offers.map((offer, index) => {
    const copy = offer[language];
    return <article key={offer.id} className={`growth-package ${offer.popular ? 'is-popular' : ''}`}>
      <div className="package-topline"><span>0{index + 1}</span>{offer.popular && <span className="popular-label"><Sparkles size={13}/>{fr ? 'Le plus populaire' : 'Most popular'}</span>}</div>
      <h3>{copy.name}</h3><p className="package-outcome">{copy.outcome}</p>
      <div className="package-price">{formatFcfa(offer.price, language)} <span>FCFA</span></div><p className="package-period">{fr ? 'par mois' : 'per month'}</p>
      <p className="package-audience">{copy.audience}</p>
      <ul>{copy.features.map(feature => <li key={feature}><Check size={15}/><span>{feature}</span></li>)}</ul>
      <div className="package-prepaid"><strong>{formatFcfa(offer.prepaid, language)} FCFA / 3 {fr ? 'mois' : 'months'}</strong><span>{fr ? 'Économisez' : 'Save'} {formatFcfa(offer.price * 3 - offer.prepaid, language)} FCFA</span><small>+ {copy.bonus}</small></div>
      <Link className="premium-button" to="/contact">{fr ? 'Choisir cette formule' : 'Choose this plan'}<ArrowUpRight size={17}/></Link>
    </article>;
  })}</div>;
}