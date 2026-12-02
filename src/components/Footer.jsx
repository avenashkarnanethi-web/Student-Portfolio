import { ArrowUp } from 'lucide-react';
import { PROFILE } from '@/data/portfolioData';

export default function Footer() {
  return <footer className="site-footer"><div className="footer-inner"><span>© {new Date().getFullYear()} <a href="#home">{PROFILE.name}</a> · {PROFILE.title}</span><a className="back-top" href="#home">Back to top <ArrowUp size={13} style={{verticalAlign:'-2px',marginLeft:4}}/></a></div></footer>;
}
