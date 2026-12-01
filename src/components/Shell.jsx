import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import Lenis from 'lenis';
import { Background } from '../3D/Visual.jsx';
import { profile, sections } from '../data/data.js';
import { Socials } from './Elements.jsx';
import PageTransition from './PageTransition.jsx';
import Snowfall from './Snowfall.jsx';

const navigation = [{ id: 'home', nav: 'Home', title: 'Home' }, ...sections];
const destination = (id) => id === 'home' ? '/' : `/${id}`;
const primary = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];

function NavigationLinks({ items, compact = false }) {
  return items.map(({ id, nav }) => <NavLink key={id} to={destination(id)} end={id === 'home'} className={compact ? 'mobile-nav-link' : undefined}>{nav}</NavLink>);
}

function Header() {
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const { pathname } = useLocation();
  const toggle = useRef(null);
  const moreBox = useRef(null);
  const mobileMenu = useRef(null);
  const moreButton = useRef(null);
  const moreItems = navigation.filter(({ id }) => !primary.includes(id));

  useEffect(() => { setOpen(false); setMore(false); }, [pathname]);

  useEffect(() => {
    const compact = matchMedia('(max-width: 820px)');
    const resetMenus = () => { setOpen(false); setMore(false); };
    compact.addEventListener('change', resetMenus);
    return () => compact.removeEventListener('change', resetMenus);
  }, []);

  useEffect(() => {
    const closeOutside = (event) => { if (!moreBox.current?.contains(event.target)) setMore(false); };
    window.addEventListener('pointerdown', closeOutside);
    return () => window.removeEventListener('pointerdown', closeOutside);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.classList.add('menu-open');
      const active = mobileMenu.current?.querySelector('a[aria-current="page"]');
      (active ?? mobileMenu.current?.querySelector('a'))?.focus();
    }
    function close(event) {
      if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus(); }
      if (event.key === 'Tab' && open) {
        const links = mobileMenu.current?.querySelectorAll('a');
        const last = links?.[links.length - 1];
        if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          toggle.current?.focus();
        }
        if (event.shiftKey && document.activeElement === toggle.current) {
          event.preventDefault();
          last?.focus();
        }
      }
      if (event.key === 'Escape' && more) { setMore(false); moreButton.current?.focus(); }
    }
    window.addEventListener('keydown', close);
    return () => { document.body.classList.remove('menu-open'); window.removeEventListener('keydown', close); };
  }, [open, more]);

  return <header className="site-header">
    <div className="nav-shell">
      <Link to="/" className="wordmark" aria-label={`${profile.name} home`}>AL<span>.</span></Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        <NavigationLinks items={navigation.filter(({ id }) => primary.includes(id) && id !== 'contact')} />
        <div className="nav-more" ref={moreBox}>
          <button type="button" ref={moreButton} aria-expanded={more} aria-controls="more-nav" className={moreItems.some(({ id }) => pathname === destination(id)) ? 'active' : ''} onClick={() => setMore(!more)}>More <ChevronDown size={13} aria-hidden="true" /></button>
          {more && <div id="more-nav" className="more-panel"><NavigationLinks items={moreItems} /></div>}
        </div>
      </nav>
      <NavLink to="/contact" className="nav-contact">Contact <ArrowRight size={15} aria-hidden="true" /></NavLink>
      <button type="button" className="menu-toggle" ref={toggle} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
    {open && <>
      <div className="mobile-nav-shade" aria-hidden="true" onClick={() => { setOpen(false); toggle.current?.focus(); }} />
      <div className="mobile-overlay" id="mobile-menu" ref={mobileMenu} data-lenis-prevent>
        <nav aria-label="Main navigation" onClick={(event) => { if (event.target.closest('a')) setOpen(false); }}><NavigationLinks items={navigation} compact /></nav>
      </div>
    </>}
  </header>;
}

function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !matchMedia('(pointer: fine) and (hover: hover)').matches) return undefined;
    let currentX = -100;
    let currentY = -100;
    let nextX = -100;
    let nextY = -100;
    let active = false;
    let frame;
    const node = ring.current;
    const point = dot.current;
    const move = (event) => {
      if (!active) { currentX = event.clientX; currentY = event.clientY; }
      active = true;
      nextX = event.clientX;
      nextY = event.clientY;
      node.classList.toggle('cursor-hover', Boolean(event.target.closest?.('a,button,input,textarea,[tabindex="0"]')));
    };
    const leave = () => { active = false; };
    const draw = () => {
      currentX += (nextX - currentX) * .22;
      currentY += (nextY - currentY) * .22;
      node.style.translate = `${currentX}px ${currentY}px`;
      point.style.translate = `${nextX}px ${nextY}px`;
      node.style.opacity = point.style.opacity = active ? 1 : 0;
      frame = requestAnimationFrame(draw);
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave); };
  }, [reduced]);

  return <div className="cursor" aria-hidden="true"><i ref={dot} /><b ref={ring} /></div>;
}

export function SectionNav({ section }) {
  const index = navigation.findIndex(({ id }) => section === id);
  const previous = index === -1 ? navigation[0] : navigation[index - 1];
  const next = index >= 0 ? navigation[index + 1] : undefined;
  return <nav className="section-nav" aria-label="Section navigation">
    {previous && <Link rel="prev" to={destination(previous.id)} aria-label={`Previous: ${previous.title}`}><ArrowLeft size={16} aria-hidden="true" />Previous</Link>}
    {next && <Link rel="next" to={destination(next.id)} aria-label={`Next section: ${next.title}`}>Next section<ArrowRight size={16} aria-hidden="true" /></Link>}
  </nav>;
}

function Footer() {
  return <footer className="site-footer">
    <div className="container footer-inner">
      <div className="footer-identity"><Link to="/" className="wordmark" aria-label={`${profile.name} home`}>AL<span>.</span></Link><span>{profile.name}</span></div>
      <nav aria-label="Footer navigation"><NavigationLinks items={navigation} /></nav>
      <Socials compact />
    </div>
  </footer>;
}

export default function Shell({ label, children }) {
  const location = useLocation();
  const reduced = useReducedMotion();
  const lenis = useRef(null);
  const lastPath = useRef(location.pathname);
  const main = useRef(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    if (reduced) return undefined;
    const nativeScroll = matchMedia('(max-width: 700px), (pointer: coarse)');
    const update = () => {
      lenis.current?.destroy();
      lenis.current = nativeScroll.matches ? null : new Lenis({ autoRaf: true, duration: 0.95, anchors: false });
    };
    update();
    nativeScroll.addEventListener('change', update);
    return () => {
      nativeScroll.removeEventListener('change', update);
      lenis.current?.destroy();
      lenis.current = null;
    };
  }, [reduced]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    lenis.current?.scrollTo(0, { immediate: true, force: true });
    if (lastPath.current !== location.pathname) main.current?.focus({ preventScroll: true });
    lastPath.current = location.pathname;
  }, [location.pathname]);

  return <>
    <a href="#main-content" className="skip-link">Skip to content</a>
    <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
    <Background showParticles={!/^\/(?:about\/*)?$/.test(location.pathname)} />
    <Snowfall />
    <Header />
    <PageTransition key={location.pathname} label={label} mainRef={main}>
      {children}
    </PageTransition>
    <Footer />
    <Cursor />
  </>;
}
