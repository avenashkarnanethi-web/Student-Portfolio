import { ArrowUpRight, BriefcaseBusiness, CalendarDays } from 'lucide-react';
import { EXPERIENCE } from '@/data/portfolioData';

export default function Experience() {
  return <section id="experience" className="section experience-section"><div className="container"><p className="section-kicker">What I&apos;ve been up to</p><h2 className="section-heading">Experience</h2>
    {EXPERIENCE.map((item) => <article className="experience-card" key={`${item.role}-${item.company}`}><div className="experience-layout"><div className="experience-main"><div className="experience-top"><div><h3>{item.role}</h3><p className="experience-company">{item.company}</p></div><span className="experience-tag"><BriefcaseBusiness size={13} style={{verticalAlign:'-2px',marginRight:5}}/>{item.status}</span></div><ul>{item.description.map((point) => <li key={point}>{point}</li>)}</ul><p className="project-status"><CalendarDays size={13} style={{verticalAlign:'-2px',marginRight:5}}/>{item.dates.includes('Editable') ? 'Dates to be confirmed' : item.dates}</p></div><aside className="company-panel"><span className="company-panel-label">Company overview</span><h4>{item.company}</h4><p>{item.companyProfile}</p><div className="company-focus">{item.companyFocus.map((focus) => <span key={focus}>{focus}</span>)}</div><a href={item.companyWebsite} target="_blank" rel="noreferrer">Visit company website <ArrowUpRight size={15}/></a></aside></div></article>)}
  </div></section>;
}
