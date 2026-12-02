import { GraduationCap, MapPin, School } from 'lucide-react';
import { EDUCATION } from '@/data/portfolioData';

export default function Education() {
  return <section className="section education-section" id="education">
    <div className="container">
      <p className="section-kicker">Academic background</p>
      <h2 className="section-heading">Education</h2>
      <div className="education-list">
        {EDUCATION.map((item) => {
          const Icon = item.level === 'School' ? School : GraduationCap;
          return <article className="education-card" key={item.institution}>
            <div className="education-icon"><Icon size={24} aria-hidden="true" /></div>
            <div className="education-content">
              <span className="education-label">{item.level}</span>
              <h3>{item.title}</h3>
              <p><MapPin size={15} aria-hidden="true" />{item.institution}</p>
            </div>
          </article>;
        })}
      </div>
    </div>
  </section>;
}
