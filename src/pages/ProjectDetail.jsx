import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHero, Reveal, Tags } from '../components/Elements.jsx';
import { SectionNav } from '../components/Shell.jsx';
import { projects, projectTitle } from '../data/data.js';

export default function ProjectDetail({ project }) {
  const index = projects.indexOf(project);
  const previous = projects[index - 1];
  const next = projects[index + 1];

  return <div className="container detail-page project-detail">
    <PageHero title={projectTitle(project)} description={project.intro} kind={project.kind} label={project.category} />
    <div className="page-body">
      <Link className="inline-link all-projects" to="/projects"><ArrowLeft size={16} aria-hidden="true" /> All projects</Link>
      <div className="project-detail-grid">
        <Reveal><article className="detail-card">
          <h2>Key features</h2>
          <ul className="points">{project.points.map((point) => <li key={point}>{point}</li>)}</ul>
        </article></Reveal>
        <div className="project-detail-aside">
          <Reveal><section className="detail-card">
            <h2>Results</h2>
            {project.metric && <p className="project-result"><strong>{project.metric}</strong><span>{project.metricLabel}</span></p>}
            <p>{project.outcome}</p>
          </section></Reveal>
          <Reveal><section className="detail-card"><h2>Tech stack</h2><Tags values={project.tags} /></section></Reveal>
        </div>
      </div>
      <nav className="project-siblings" aria-label="Project navigation">
        {previous && <Link rel="prev" to={`/projects/${previous.slug}`}><ArrowLeft size={16} aria-hidden="true" />{previous.title}</Link>}
        {next && <Link className="next-project" rel="next" to={`/projects/${next.slug}`}>{next.title}<ArrowRight size={16} aria-hidden="true" /></Link>}
      </nav>
    </div>
    <SectionNav section="projects" />
  </div>;
}
