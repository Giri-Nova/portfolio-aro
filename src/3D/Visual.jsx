import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const Scene = lazy(() => import('./Scene.jsx'));
const VisualWindow = lazy(() => import('./VisualWindow.jsx'));
let graphicsSupport;
const lightweightGraphics = '(max-width: 700px), (pointer: coarse)';

function supportsGraphics() {
  if (graphicsSupport === undefined) {
    try {
      const context = document.createElement('canvas').getContext('webgl2');
      graphicsSupport = Boolean(context);
      context?.getExtension('WEBGL_lose_context')?.loseContext();
    } catch {
      graphicsSupport = false;
    }
  }
  return graphicsSupport;
}

export function useGraphics() {
  const reducedMotion = useReducedMotion();
  const [supported, setSupported] = useState(false);
  useEffect(() => {
    if (reducedMotion) return undefined;
    const media = matchMedia(lightweightGraphics);
    const update = () => setSupported(!media.matches && supportsGraphics());
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [reducedMotion]);
  return supported && !reducedMotion;
}

export function Background({ showParticles }) {
  const enabled = useGraphics();
  return enabled && <Suspense fallback={null}><Scene showParticles={showParticles} /></Suspense>;
}

export default function Visual({ kind = 'network', className = '', interactive = false }) {
  const enabled = useGraphics();
  const marker = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!enabled) return undefined;
    const view = marker.current;
    const observer = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin: '180px' });
    observer.observe(view);
    return () => observer.disconnect();
  }, [enabled]);

  return (
    <div ref={marker} className={`visual ${className}`} aria-hidden="true">
      {enabled && near ? (
        <Suspense fallback={<StaticVisual kind={kind} />}>
          <VisualWindow kind={kind} interactive={interactive} />
        </Suspense>
      ) : <StaticVisual kind={kind} />}
    </div>
  );
}

const projected = Array.from({ length: 11 }, (_, latitude) =>
  Array.from({ length: 25 }, (_, longitude) => {
    const theta = (latitude + 1) * Math.PI / 12;
    const phi = longitude * Math.PI / 12;
    const x = 142 * Math.sin(theta) * Math.cos(phi);
    const y = 142 * Math.cos(theta);
    const z = 142 * Math.sin(theta) * Math.sin(phi);
    return [200 + x, 200 + y * 0.92 + z * 0.39, z];
  }),
);
const pointsString = (points) => points.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ');

// Static vector equivalents keep the visual identity under reduced motion and without WebGL.
export function StaticVisual({ kind }) {
  if (kind === 'network' || kind === 'orbit' || kind === 'contact') {
    return <svg className="static-visual" viewBox="0 0 400 400" fill="none">
      <g stroke="currentColor" strokeWidth=".7">
        {projected.map((row, index) => <polyline key={index} points={pointsString(row)} opacity=".5" />)}
        {projected[0].map((_, index) => <polyline key={index} points={pointsString([[200, 69.36], ...projected.map((row) => row[index]), [200, 330.64]])} opacity={index < 12 ? '.55' : '.23'} />)}
        <ellipse cx="200" cy="200" rx="181" ry="65" transform="rotate(-25 200 200)" opacity=".35" />
        <circle cx="200" cy="200" r="143" opacity=".5" />
      </g>
      {projected.flat().map(([x, y, z], i) => i % 2 === 0 && <circle key={i} cx={x} cy={y} r={i % 10 === 0 ? 2.5 : 1.15} opacity={z > 0 ? '.95' : '.4'} fill="currentColor" />)}
    </svg>;
  }

  const shapes = {
    forecast: <><path d="M52 306V88M52 306h302M65 274l48-33 45 12 51-71 51 16 73-94" /><path d="M65 248l48-31 45 5 51-64 51 14 73-90M65 298l48-33 45 15 51-70 51 13 73-95" opacity=".35" />{[[65,274],[113,241],[158,253],[209,182],[260,198],[333,104]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="5" fill="currentColor" />)}</>,
    city: <><path d="m32 252 155 83 178-96-154-82Z M69 272l176-96m-139 116 174-97m-137 117 174-97M75 229l154 83M120 205l154 83m-109-108 154 83" opacity=".5" /><path d="m107 233 48 27 44-24v-94l-47-25-45 24Zm0-92 48 27 44-26m-44 26v92m62 26 48-26v-129l-44-24-47 25v44m0-44 43 24 48-25m-48 25v130m53-36 48-26v-57l-38-20-15 8m-13 51 18 9 48-24m-48 24v35" /></>,
    face: <><path d="m116 109 35-41 48-14 53 14 34 41 12 62-20 105-39 51-40 19-42-19-39-51-19-105Z M116 109l83 13 87-13m-187 62 60-15 40 29 43-29 56 15m-180 105 51-39 30-52 30 52 49 39m-121 51 16-56 26-10 28 10 12 56m-66-56 26 19 28-19m-28-217v68m0 168v56m-40-190-8-88m91 88 10-88m-134 208 55-5m54 0 51 5" /><path d="M126 187l37-9 19 12m35 0 20-12 36 9m-104 50 30 7 30-7" /></>,
    database: <>{[123,177,231,285].map((y) => <ellipse key={y} cx="200" cy={y} rx="104" ry="38" />)}<path d="M96 123v162m208-162v162M200 85v238" opacity=".5" /></>,
    chip: <><path d="m75 197 125-76 125 76-125 76Zm0 0v23l125 76 125-76v-23m-125 76v23m-68-100 68-41 68 41-68 42Z" />{[0,1,2,3,4,5].map(i => <path key={i} d={`m${88+i*18} ${187-i*11}-24-15m${155+i*18} ${154+i*11} 24-15m${-140+i*18} ${68+i*11}-24 15`} opacity=".65" />)}</>,
  };

  return <svg className="static-visual" viewBox="0 0 400 400" fill="none"><g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">{shapes[kind]}</g></svg>;
}
