import { SKILL_CATEGORIES } from '@/data/portfolioData';
import { TechIcon } from '@/components/TechIcon';

export default function Skills() {
  const skills = SKILL_CATEGORIES.flatMap((group) => group.items);
  return <section id="skills" className="section skills-section"><div className="container"><p className="section-kicker">Things I work with</p><h2 className="section-heading">Skills &amp; abilities</h2><p className="skills-intro">A growing toolkit across programming, web development, AI, and machine learning.</p>
    <div className="skill-grid">{skills.map((skill) => <div className="skill-tile" key={skill.name}><span className="skill-icon"><TechIcon iconKey={skill.iconKey} className="w-6 h-6"/></span><span>{skill.name}</span></div>)}</div>
  </div></section>;
}
