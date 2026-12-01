import { Fragment, useContext, useEffect, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Github, Globe, Linkedin, Mail, Phone } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Visual, { StaticVisual } from '../3D/Visual.jsx';
import { PageEntered } from './PageTransition.jsx';
import { orbitSkills, profile, projectTitle } from '../data/data.js';

gsap.registerPlugin(ScrollTrigger);

export function Action({ to, children, filled = false, className = '', diagonal = false, ...props }) {
  const Icon = diagonal ? ArrowUpRight : ArrowRight;
  return <Link to={to} className={`action ${filled ? 'action-filled' : ''} ${className}`} {...props}>{children}<Icon size={16} aria-hidden="true" /></Link>;
}

export function Tags({ values }) {
  return <ul className="tags" aria-label="Topics">{values.map((value) => <li key={value}>{value}</li>)}</ul>;
}

export function Reveal({ children, className = '', order = 0 }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const entered = useContext(PageEntered);
  const inView = useInView(ref, { once: true, amount: .13 });
  const visible = Boolean(reduced || (entered && inView));
  return <motion.div
    ref={ref}
    className={`${className} ${visible ? 'reveal-visible' : ''}`}
    initial={reduced ? false : { opacity: 0, y: 22 }}
    animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
    transition={{ duration: reduced ? 0 : .58, delay: reduced ? 0 : Math.min(order % 3, 2) * .075, ease: [0.22, 1, 0.36, 1] }}
  >{children}</motion.div>;
}

export function MaskedWords({ text }) {
  return text.split(/\s+/).map((word, index) => <Fragment key={index}>
    {index > 0 ? ' ' : null}
    <span className="masked-word" aria-hidden="true" style={{ '--word-delay': Math.min(index, 12) * 36 + 'ms' }}>
      <span>{word}</span>
    </span>
  </Fragment>);
}

export function PageHero({ title, description, kind, label, artwork }) {
  return <header className={`page-hero${artwork ? ' page-hero-with-artwork' : ''}`}>
    <div className="page-hero-copy">
      {label && <p className="eyebrow"><span />{label}</p>}
      <h1 className="route-title" aria-label={title}><MaskedWords text={title} /></h1>
      <p className="page-description">{description}</p>
    </div>
    {artwork ?? <Visual className="page-visual" kind={kind} />}
  </header>;
}

export function Socials({ compact = false }) {
  const icons = { LinkedIn: Linkedin, GitHub: Github, Portfolio: Globe };
  const entries = [
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
    { label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replaceAll(' ', '')}`, Icon: Phone },
    ...Object.entries(profile.links).map(([label, href]) => ({ label, href, value: label, Icon: icons[label] })),
  ];
  return <ul className={`socials ${compact ? 'socials-compact' : ''}`}>
    {entries.map(({ label, href, value, Icon }) => <li key={label}>
      <a href={href} aria-label={compact ? label : undefined}><Icon size={17} aria-hidden="true" />{!compact && <span>{value}</span>}</a>
    </li>)}
  </ul>;
}

export function ProjectCard({ project }) {
  const reduced = useReducedMotion();

  function tilt(event) {
    if (reduced || event.pointerType === 'touch') return;
    const card = event.currentTarget;
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - left) / width));
    const y = Math.max(0, Math.min(1, (event.clientY - top) / height));
    card.style.setProperty('--tilt-x', `${(0.5 - y) * 6}deg`);
    card.style.setProperty('--tilt-y', `${(x - 0.5) * 7}deg`);
    card.style.setProperty('--shine-x', `${x * 100}%`);
    card.style.setProperty('--shine-y', `${y * 100}%`);
  }

  function reset(event) {
    event.currentTarget.style.removeProperty('--tilt-x');
    event.currentTarget.style.removeProperty('--tilt-y');
    event.currentTarget.style.removeProperty('--shine-x');
    event.currentTarget.style.removeProperty('--shine-y');
  }

  return <article className="project-card" onPointerMove={tilt} onPointerLeave={reset}>
    <Link to={`/projects/${project.slug}`} aria-label={`View ${projectTitle(project)}`}>
      <div className="project-art" aria-hidden="true">
        <StaticVisual kind={project.kind} />
        <span className="card-open"><ArrowUpRight size={19} /></span>
        {project.metric && <span className="metric-badge">{project.metric} {project.metricLabel}</span>}
      </div>
      <div className="project-card-copy">
        <p className="card-category">{project.category}</p>
        <h3>{project.title}</h3>
        {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
        <p>{project.summary}</p>
        <Tags values={project.tags} />
      </div>
    </Link>
  </article>;
}

export function SkillOrbit({ small = false }) {
  const panel = useRef(null);
  const drag = useRef(null);
  const phase = useRef(0);
  const reduced = useReducedMotion();
  const labels = small ? orbitSkills.slice(0, 8) : orbitSkills;

  useEffect(() => {
    if (reduced) return undefined;
    const node = panel.current;
    const tags = Array.from(node.querySelectorAll('.orbit-tag'));
    const canHover = matchMedia('(hover: hover) and (pointer: fine)');
    const compact = matchMedia('(max-width: 700px), (pointer: coarse)');
    let halfWidth = node.clientWidth / 2;
    let halfHeight = node.clientHeight / 2;
    const resize = new ResizeObserver(([entry]) => {
      halfWidth = entry.contentRect.width / 2;
      halfHeight = entry.contentRect.height / 2;
    });
    resize.observe(node);
    let frame;
    let previous;
    function draw(time) {
      const elapsed = time - (previous ?? time);
      if (previous !== undefined && compact.matches && drag.current === null && elapsed < 32) {
        frame = requestAnimationFrame(draw);
        return;
      }
      previous = time;
      if (drag.current === null && !node.matches(':focus-visible') && !(canHover.matches && node.matches(':hover'))) {
        phase.current += Math.min(40, elapsed) * 0.00032;
      }
      tags.forEach((element, index) => {
        const lat = Math.acos(1 - 2 * (index + 0.5) / labels.length);
        const lon = index * 2.39996 + phase.current;
        const x = Math.sin(lat) * Math.cos(lon);
        const y = Math.cos(lat);
        const z = Math.sin(lat) * Math.sin(lon);
        element.style.setProperty('--orbit-x', `${x * halfWidth * .7}px`);
        element.style.setProperty('--orbit-y', `${y * halfHeight * .76 + z * halfHeight * .12}px`);
        element.style.setProperty('--orbit-size', 0.88 + 0.16 * z);
        element.style.setProperty('--orbit-opacity', .64 + .34 * ((z + 1) / 2));
        element.style.zIndex = String(3 + Math.round((z + 1) * 5));
      });
      frame = requestAnimationFrame(draw);
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        previous = undefined;
        frame = requestAnimationFrame(draw);
      }
    });
    observer.observe(node);
    return () => { resize.disconnect(); observer.disconnect(); cancelAnimationFrame(frame); };
  }, [labels.length, reduced]);

  return <div
    className={`skill-orbit ${small ? 'skill-orbit-small' : ''} ${reduced ? 'orbit-static' : ''}`}
    ref={panel}
    onPointerDown={(event) => { if (!reduced && event.isPrimary) { drag.current = event.clientX; event.currentTarget.setPointerCapture(event.pointerId); } }}
    onPointerMove={(event) => { if (event.isPrimary && drag.current !== null) { phase.current += (event.clientX - drag.current) * .012; drag.current = event.clientX; } }}
    onPointerUp={() => { drag.current = null; }}
    onPointerCancel={() => { drag.current = null; }}
    onLostPointerCapture={() => { drag.current = null; }}
    onKeyDown={(event) => {
      if (reduced || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      phase.current += event.key === 'ArrowLeft' ? -.29 : .29;
    }}
    tabIndex={reduced ? undefined : 0}
    role="group"
    aria-label={reduced ? 'Featured skills' : 'Featured skills orbit. Drag or use left and right arrow keys to rotate.'}
  >
    <div className="orbit-art" aria-hidden="true"><StaticVisual kind="orbit" /></div>
    {labels.map((skill) => <span key={skill} className="orbit-tag">{skill}</span>)}
    {!reduced && <span className="orbit-caption" aria-hidden="true">DRAG TO ROTATE</span>}
  </div>;
}

export function DetailCards({ entries, Icon }) {
  return <div className="detail-grid">{entries.map((entry, index) => <Reveal key={entry.title} order={index}>
    <article className="detail-card">
      {Icon && <Icon size={22} className="entry-icon" aria-hidden="true" />}
      <h2>{entry.title}</h2>
      {entry.label && <p className="entry-label">{entry.label}</p>}
      <p>{entry.summary}</p>
      {entry.tags && <Tags values={entry.tags} />}
    </article>
  </Reveal>)}</div>;
}

export function Timeline({ entries }) {
  const timeline = useRef(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return undefined;
    const context = gsap.context(() => {
      gsap.fromTo('.timeline-fill', { scaleY: 0 }, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: timeline.current, start: 'top 83%', end: 'bottom 75%', scrub: 0.35 },
      });
    }, timeline);
    return () => context.revert();
  }, [reduced]);

  return <ol ref={timeline} className="timeline">
    <li className="timeline-track" aria-hidden="true"><span className="timeline-fill" /></li>
    {entries.map((entry) => <li key={entry.title} className="timeline-item">
      <Reveal><article className="detail-card">
        {entry.period && <p className="entry-label">{entry.period}</p>}
        <h2>{entry.title}</h2>
        <p className="entry-organization">{[entry.organization, entry.location].filter(Boolean).join(' · ')}</p>
        <p>{entry.summary}</p>
        {entry.points && <ul className="points">{entry.points.map((point) => <li key={point}>{point}</li>)}</ul>}
        {entry.result && <strong className="entry-result">{entry.result}</strong>}
        {entry.tags && <Tags values={entry.tags} />}
      </article></Reveal>
    </li>)}
  </ol>;
}
