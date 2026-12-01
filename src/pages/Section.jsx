import { Award, BadgeCheck, Hammer, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DetailCards, PageHero, ProjectCard, Reveal, SkillOrbit, Tags, Timeline } from '../components/Elements.jsx';
import Portrait from '../components/Portrait.jsx';
import { SectionNav } from '../components/Shell.jsx';
import { achievements, activities, certifications, education, experience, interests, profile, projects, sections, skills } from '../data/data.js';

function About() {
  const [intro, ...rest] = profile.about.split(/(?<=\.)\s+/);
  return <div className="about-grid">
    <Reveal><article className="detail-card">
      <h2>Professional summary</h2>
      <p>{intro}</p>
      <p>{rest.join(' ')}</p>
      <p className="about-location"><MapPin size={17} aria-hidden="true" />{profile.location}</p>
    </article></Reveal>
    <div className="about-side">
      <Reveal><section className="detail-card">
        <h2>What I’m looking for</h2>
        <p>{profile.lookingFor}</p>
      </section></Reveal>
      <Reveal><section className="detail-card">
        <h2>Areas of interest</h2>
        <Tags values={interests} />
        <Link className="inline-link" to="/interests">Explore areas of interest</Link>
      </section></Reveal>
    </div>
  </div>;
}

function Skills() {
  return <>
    <SkillOrbit />
    <div className="detail-grid skills-grid">
      {Object.entries(skills).map(([category, values], index) => <Reveal key={category} order={index}>
        <section className="detail-card"><h2>{category}</h2><Tags values={values} /></section>
      </Reveal>)}
    </div>
  </>;
}

function Projects() {
  return <div className="project-grid">{projects.map((project, index) => <Reveal key={project.slug} order={index}><ProjectCard project={project} /></Reveal>)}</div>;
}

function Interests() {
  return <Reveal><section className="detail-card interest-card">
    <h2>Topics I’m exploring</h2><Tags values={interests} />
  </section></Reveal>;
}

const bodies = {
  about: About,
  skills: Skills,
  projects: Projects,
  experience: () => <Timeline entries={experience} />,
  education: () => <Timeline entries={education} />,
  certifications: () => <DetailCards entries={certifications} Icon={BadgeCheck} />,
  achievements: () => <DetailCards entries={achievements} Icon={Award} />,
  activities: () => <DetailCards entries={activities} Icon={Hammer} />,
  interests: Interests,
};

export default function Section({ id, body }) {
  const section = sections.find((item) => item.id === id);
  const Body = body ?? bodies[id];

  return <div className="container detail-page">
    <PageHero title={section.title} description={section.intro} kind={section.visual} artwork={id === 'about' ? <Portrait placement="about" /> : undefined} />
    <div className="page-body"><Body /></div>
    <SectionNav section={id} />
  </div>;
}
