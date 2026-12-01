import { useEffect, useState } from 'react';
import { ArrowDown, MapPin } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import Visual from '../3D/Visual.jsx';
import { Action, MaskedWords, ProjectCard, Reveal, SkillOrbit, Tags } from '../components/Elements.jsx';
import MotionAccents from '../components/MotionAccents.jsx';
import Portrait from '../components/Portrait.jsx';
import { SectionNav } from '../components/Shell.jsx';
import { achievements, activities, certifications, education, experience, interests, marquee, profile, projects, sections } from '../data/data.js';

function RoleLoop() {
  const [text, setText] = useState(profile.roles[0]);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return undefined;
    let index = 0;
    let length = profile.roles[0].length;
    let deleting = true;
    let timer;
    const tick = () => {
      if (!deleting && length === profile.roles[index].length) {
        deleting = true;
        timer = setTimeout(tick, 1850);
        return;
      }
      if (deleting && length === 0) {
        deleting = false;
        index = (index + 1) % profile.roles.length;
      }
      length += deleting ? -1 : 1;
      setText(profile.roles[index].slice(0, length));
      timer = setTimeout(tick, deleting ? 33 : 74);
    };
    timer = setTimeout(tick, 2500);
    return () => clearTimeout(timer);
  }, [reduced]);

  return <p className="hero-role">
    <span className="sr-only">{profile.tagline}</span>
    <span aria-hidden="true">{reduced ? profile.roles[0] : text}<i /></span>
  </p>;
}

function Hero() {
  let character = 0;
  return <section className="home-hero" aria-labelledby="home-title">
    <div className="container hero-container">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow"><span />AI / ML PORTFOLIO</p>
        <h1 id="home-title" aria-label={profile.name}>
          {profile.nameLines.map((line) => <span key={line} className="name-line" aria-hidden="true">
            {[...line].map((letter, i) => <span key={i} style={{ '--letter': character++ }}>{letter === ' ' ? '\u00a0' : letter}</span>)}
          </span>)}
        </h1>
        <RoleLoop />
        <p className="hero-location"><MapPin size={15} aria-hidden="true" />{profile.location}</p>
        <div className="hero-actions">
          <Action to="/projects" filled diagonal>Explore Projects</Action>
          <Action to="/contact">Get in Touch</Action>
        </div>
      </div>
      <div className="hero-portrait-stage">
        <Portrait placement="home" />
        <MotionAccents />
      </div>
      <a className="scroll-cue" href="#about-preview"><ArrowDown size={15} aria-hidden="true" />SCROLL TO EXPLORE</a>
    </div>
  </section>;
}

function Marquee() {
  return <div className="marquee" aria-label={marquee.join(', ')}>
    <div className="marquee-track" aria-hidden="true">
      {[0, 1].map((copy) => <div className="marquee-set" key={copy}>{marquee.map((item) => <span key={item}>{item}<b>✦</b></span>)}</div>)}
    </div>
  </div>;
}

const highlightRows = {
  experience: experience.map((item) => [item.title, [item.organization, item.period].filter(Boolean).join(' · ')]),
  education: education.map((item) => [item.title, [item.organization, item.result].join(' · ')]),
  certifications: certifications.slice(0, 3).map((item) => [item.title, item.label]),
  achievements: achievements.map((item) => [item.title, item.label]),
  activities: activities.slice(0, 2).map((item) => [item.title, item.label]),
};

function Preview({ section }) {
  const { id, title, heading, intro, visual } = section;
  if (id === 'projects') return <section className="home-preview container project-preview" id={`${id}-preview`} aria-labelledby={`${id}-heading`}>
    <Reveal className="preview-top">
      <div><h2 id={`${id}-heading`} className="scroll-title" aria-label={heading}><MaskedWords text={heading} /></h2><p>{intro}</p></div>
      <Action to="/projects">View More</Action>
    </Reveal>
    <div className="project-grid">{projects.slice(0,3).map((project, index) => <Reveal key={project.slug} order={index}><ProjectCard project={project} /></Reveal>)}</div>
  </section>;

  return <section className={`home-preview container preview-${id}`} id={`${id}-preview`} aria-labelledby={`${id}-heading`}>
    <div className="preview-split">
      <Reveal className="preview-copy">
        <h2 id={`${id}-heading`} className="scroll-title" aria-label={heading}><MaskedWords text={heading} /></h2>
        <p>{intro}</p>
        {highlightRows[id] && <ul className="preview-rows">{highlightRows[id].map(([name, label]) => <li key={name}><span>{name}</span>{label && <small>{label}</small>}</li>)}</ul>}
        {id === 'interests' && <Tags values={interests.slice(4, 9)} />}
        <Action className="preview-action" to={`/${id}`} aria-label={id === 'contact' ? 'Get in Touch' : `View More about ${title}`} filled={id === 'contact'}>{id === 'contact' ? 'Get in Touch' : 'View More'}</Action>
      </Reveal>
      {id === 'skills' ? <SkillOrbit small /> :
        <div className="preview-artwork">
          <Visual className="preview-scene" kind={visual} interactive={id === 'about'} />
          {['about', 'achievements', 'interests', 'contact'].includes(id) && <MotionAccents />}
        </div>}
    </div>
  </section>;
}

export default function Home() {
  return <>
    <Hero />
    <Marquee />
    {sections.map((section) => <Preview key={section.id} section={section} />)}
    <div className="container"><SectionNav section="home" /></div>
  </>;
}
