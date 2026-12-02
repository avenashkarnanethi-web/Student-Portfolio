import { ABOUT } from '@/data/portfolioData';

export default function About() {
  return <section id="about" className="section about-section"><div className="container about-grid">
    <div><p className="section-kicker">A little about me</p><h2 className="section-heading">Learning by building</h2><p className="about-copy">{ABOUT.content}</p></div>
    <div className="focus-grid">{ABOUT.focusAreas.map((item, i) => <article className="focus-card" key={item.title}><b><span style={{color:'#6923cf',marginRight:8}}>0{i+1}</span>{item.title}</b><p>{item.detail}</p></article>)}</div>
  </div></section>;
}
