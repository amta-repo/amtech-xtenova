import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Header() {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const fr = language === 'fr';
  useEffect(() => { setOpen(false); window.scrollTo({ top: 0, behavior: 'instant' }); }, [location.pathname]);
  const links = [['nav.home','/'],['nav.services','/services'],['nav.about','/about'],['nav.projects','/projects'],['nav.faq','/faq']];
  return <header className="premium-header"><div className="header-top"><div className="premium-container"><span>{fr ? 'VOTRE PARTENAIRE DE CROISSANCE DIGITALE · 2027' : 'YOUR DIGITAL GROWTH PARTNER · 2027'}</span><a href="https://wa.me/2290191134672" target="_blank" rel="noopener noreferrer">{fr ? 'Parlons de votre ambition' : 'Let’s talk about your ambition'} ↗</a></div></div><div className="premium-container"><div className="header-main"><Link to="/" aria-label="AMTECH-BJ"><span className="brand-name">AMTECH<span>-</span>BJ<span>.</span></span><span className="brand-caption">{fr ? 'L’AMBITION DEVIENT CROISSANCE' : 'WHERE AMBITION BECOMES GROWTH'}</span></Link><nav className="desktop-nav" aria-label={fr ? 'Navigation principale' : 'Main navigation'}>{links.map(([key,path]) => <Link key={path} to={path} className={location.pathname === path ? 'active' : ''}>{t(key)}</Link>)}</nav><div className="header-controls"><div className="language-switch" aria-label={fr ? 'Langue' : 'Language'}><button aria-pressed={fr} onClick={() => setLanguage('fr')}>FR</button><button aria-pressed={!fr} onClick={() => setLanguage('en')}>EN</button></div><Link className="premium-button" to="/contact">{fr ? 'Parlons croissance' : 'Let’s talk growth'}<ArrowUpRight size={14}/></Link><button className="mobile-menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={fr ? 'Menu de navigation' : 'Navigation menu'}>{open ? <X size={22}/> : <Menu size={22}/>}</button></div></div>{open && <nav className="mobile-nav" aria-label={fr ? 'Navigation mobile' : 'Mobile navigation'}>{[...links,['nav.contact','/contact']].map(([key,path]) => <Link key={path} to={path}>{t(key)}</Link>)}</nav>}</div></header>;
}