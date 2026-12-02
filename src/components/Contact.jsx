import { CONTACT } from '@/data/portfolioData';
import { TechIcon } from '@/components/TechIcon';

const validLink = (item) => item.href && !item.href.includes('your-') && !item.href.includes('example.com');

export default function Contact() {
  const socials = CONTACT.socials.filter(validLink);
  return <section id="contact" className="section contact-section"><div className="container"><p className="section-kicker">Say hello</p><h2 className="section-heading">Let&apos;s connect</h2><p className="contact-copy">{CONTACT.subtitle}</p><div className="contact-actions">{socials.map((social) => <a key={social.name} href={social.href} target={social.external ? '_blank' : undefined} rel={social.external ? 'noreferrer' : undefined}><TechIcon iconKey={social.iconKey} className="contact-icon"/>{social.name}</a>)}</div></div></section>;
}
