import { useContext, useEffect, useRef, useState } from 'react';
import portrait from '../assets/aro-ladiska-portrait.webp';
import { profile } from '../data/data.js';
import { PageEntered } from './PageTransition.jsx';

export default function Portrait({ placement }) {
  const image = useRef(null);
  const entered = useContext(PageEntered);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    // Cached images can already be complete when the route mounts.
    if (image.current?.complete) {
      setStatus(image.current.naturalWidth ? 'loaded' : 'unavailable');
    }
  }, []);

  return <figure className={`portrait-frame portrait-${placement}`} data-revealed={entered && status === 'loaded'}>
    {status === 'unavailable' ? <span className="portrait-fallback">Portrait unavailable</span> :
      <img
        ref={image}
        src={portrait}
        alt={`Portrait of ${profile.name}`}
        width={853}
        height={1280}
        fetchPriority="high"
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('unavailable')}
      />}
  </figure>;
}
