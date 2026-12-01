import { Component, createContext, Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export const PageEntered = createContext(true);

const ease = [0.22, 1, 0.36, 1];

function RouteReady({ onReady, children }) {
  // Effects inside this boundary run only after the lazy route has committed.
  useEffect(onReady, [onReady]);
  return children;
}

class RouteErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onReady();
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return <div className="route-loading container">
      <div>
        <h1>This page couldn’t load</h1>
        <button type="button" className="action" onClick={() => window.location.reload()}>Reload page</button>
      </div>
    </div>;
  }
}

function Curtain({ label }) {
  return <motion.div
    className="page-curtain"
    initial={false}
    exit={{ clipPath: 'inset(0 0 100% 0)' }}
    transition={{ duration: .42, ease }}
    aria-hidden="true"
  >
    <div className="curtain-mark wordmark">AL<span>.</span></div>
    <div className="curtain-center">
      <div className="curtain-mask"><span>{label}</span></div>
      <span className="curtain-track"><i /></span>
    </div>
  </motion.div>;
}

export default function PageTransition({ label, mainRef, children }) {
  const reduced = useReducedMotion();
  const [settled, setSettled] = useState(false);
  const [ready, setReady] = useState(false);
  const entered = Boolean(reduced || (ready && settled));
  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    if (reduced) return undefined;
    // A short minimum gives cached routes a visible transition. Slow routes
    // keep the indeterminate progress bar until their own content is ready.
    const timer = window.setTimeout(() => setSettled(true), 330);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  return <>
    <main id="main-content" ref={mainRef} tabIndex={-1}>
      <PageEntered.Provider value={entered}>
        <div className="route-content" data-page-entered={entered} inert={ready && !entered ? true : undefined}>
          <RouteErrorBoundary onReady={onReady}>
            <Suspense fallback={<div className="route-loading container" role="status"><span className={reduced ? undefined : 'sr-only'}>Loading page…</span></div>}>
              <RouteReady onReady={onReady}>{children}</RouteReady>
            </Suspense>
          </RouteErrorBoundary>
        </div>
      </PageEntered.Provider>
    </main>
    <AnimatePresence>{!entered && <Curtain key="curtain" label={label} />}</AnimatePresence>
  </>;
}
