import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '@/data/portfolioData';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><nav className="nav-wrap" aria-label="Primary navigation">
    <a className="brand" href="#home" aria-label={`${PROFILE.name} home`} onClick={() => setOpen(false)}><span className="brand-mark">{PROFILE.monogram}</span></a>
    <div className={`nav-links${open ? ' is-open' : ''}`}>{NAV_LINKS.map((item) => <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)}>{item.label}</a>)}</div>
    <a className="resume-link" href={PROFILE.resumePath} download={PROFILE.resumeFileName}><Download size={14}/><span>Resume</span></a>
    <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={21}/> : <Menu size={21}/>}</button>
  </nav></header>;
}
