import { lazy, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-500.css';
import '@fontsource/poppins/latin-600.css';
import '@fontsource/poppins/latin-700.css';
import 'lenis/dist/lenis.css';
import './styles.css';
import Home from './pages/Home.jsx';
import Shell from './components/Shell.jsx';
import { metadata, profile, projects, projectTitle, sections } from './data/data.js';

const Section = lazy(() => import('./pages/Section.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

function describeRoute(pathname) {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const section = sections.find((item) => `/${item.id}` === normalized);
  const project = projects.find((item) => `/projects/${item.slug}` === normalized);
  if (project || section) {
    const label = project?.title ?? section.title;
    const title = project ? projectTitle(project) : section.title;
    return { label, title: `${title} | ${profile.name}`, description: (project || section).intro };
  }
  return normalized === '/'
    ? { label: profile.name, ...metadata.home }
    : { label: 'Page not found', ...metadata.missing };
}

function RouteMetadata({ title, description }) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]').content = description;
    document.querySelector('meta[property="og:title"]').content = title;
    document.querySelector('meta[property="og:description"]').content = description;
  }, [title, description]);
  return null;
}

function ProjectRoute() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  return project ? <ProjectDetail project={project} /> : <NotFound />;
}

function Portfolio() {
  const { pathname } = useLocation();
  const { label, title, description } = describeRoute(pathname);
  return <>
    <RouteMetadata title={title} description={description} />
    <Shell label={label}>
      <Routes>
        <Route path="/" element={<Home />} />
        {sections.map(({ id }) => <Route key={id} path={`/${id}`} element={<Section id={id} body={id === 'contact' ? Contact : undefined} />} />)}
        <Route path="/projects/:slug" element={<ProjectRoute />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Shell>
  </>;
}

createRoot(document.getElementById('root')).render(
  <MotionConfig reducedMotion="user"><BrowserRouter><Portfolio /></BrowserRouter></MotionConfig>,
);
