import { PROJECTS } from '@/data/portfolioData';

export default function Projects() {
  return <section id="projects" className="section projects-section"><div className="container"><p className="section-kicker">Selected work</p><h2 className="section-heading">Projects</h2><div className="project-grid">
    {PROJECTS.map((project, i) => {
      const title = project.isPlaceholder ? ['AI & ML Project', 'Data Analysis Project', 'Web Development Project'][i] : project.title;
      const description = project.isPlaceholder
        ? 'This project showcase is being prepared. Check back soon for the idea, process, and what I learned.'
        : project.description;
      return <article className="project-card" key={project.id}><span className="project-number">PROJECT / 0{i+1}</span><h3>{title}</h3><p>{description}</p><div className="tag-row">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>{project.isPlaceholder && <span className="project-status">In progress</span>}</article>;
    })}
  </div></div></section>;
}
