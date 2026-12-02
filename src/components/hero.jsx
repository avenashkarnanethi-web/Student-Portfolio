import { ArrowDown, ArrowRight } from 'lucide-react';
import { TechIcon } from '@/components/TechIcon';
import { PROFILE, CONTACT } from '@/data/portfolioData';

export default function Hero() {
  const github = CONTACT.socials.find((item) => item.name === 'GitHub');
  const linkedin = CONTACT.socials.find((item) => item.name === 'LinkedIn');
  const gmail = CONTACT.socials.find((item) => item.name === 'Gmail');
  const validLink = (item) => item?.href && !item.href.includes('your-') && !item.href.includes('example.com');
  return <section id="home" className="hero"><div className="hero-inner">
    <div><p className="eyebrow">AI &amp; machine learning student</p><h1>Hi there,<br/>I&apos;m <span>{PROFILE.name}</span></h1>
      <p className="hero-subtitle">Curious about <span>AI, ML &amp; software</span></p>
      <p className="hero-copy">{PROFILE.introduction}</p>
      <div className="hero-actions"><a className="button-primary" href="#about">About me <ArrowRight size={15}/></a><a className="button-outline" href="#projects">Explore my work <ArrowDown size={15}/></a></div>
      <div className="social-row" aria-label="Social links">{validLink(linkedin) && <a href={linkedin.href} target="_blank" rel="noreferrer" aria-label="LinkedIn"><TechIcon iconKey="linkedin" className="social-icon"/></a>}{validLink(github) && <a href={github.href} target="_blank" rel="noreferrer" aria-label="GitHub"><TechIcon iconKey="github" className="social-icon"/></a>}{validLink(gmail) && <a href={gmail.href} aria-label="Gmail"><TechIcon iconKey="gmail" className="social-icon"/></a>}</div>
    </div>
    <div className="portrait-wrap"><img className="portrait" src={PROFILE.photoUrl} alt={PROFILE.photoAlt}/><span className="portrait-note">Building skills, one project at a time ✨</span></div>
  </div></section>;
}
