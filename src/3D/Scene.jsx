import { Canvas, useFrame } from '@react-three/fiber';
import { View } from '@react-three/drei/web/View.js';
import { useMemo, useRef } from 'react';

function Particles({ visible }) {
  const field = useRef(null);
  const positions = useMemo(() => {
    const size = matchMedia('(max-width: 720px)').matches ? 80 : 185;
    return Float32Array.from({ length: size * 3 }, (_, i) => {
      const noise = Math.sin((i + 1) * 78.233) * 43958.5453;
      return (noise - Math.floor(noise) - 0.5) * (i % 3 === 1 ? 13 : 32);
    });
  }, []);
  useFrame(({ camera, clock, gl, scene, size }) => {
    if (visible) field.current.rotation.y = clock.elapsedTime * 0.016;
    camera.position.z = 8 - Math.min(window.scrollY / 1500, 5);
    // Drei views take over the render loop. Draw the shared field before their scissored passes.
    gl.setViewport(0, 0, size.width, size.height);
    gl.render(scene, camera);
    gl.clearDepth();
  }, 1);
  return <points ref={field} visible={visible}>
    <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
    <pointsMaterial color="#242424" size={0.024} transparent opacity={0.32} depthWrite={false} />
  </points>;
}

// Every viewport shares this renderer. Navigation replaces views without recreating the canvas.
export default function Scene({ showParticles }) {
  return <div className="scene-layer" aria-hidden="true">
    <Canvas dpr={[1, 1.35]} camera={{ position: [0, 0, 8], fov: 48 }} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}>
      <Particles visible={showParticles} />
      <View.Port />
    </Canvas>
  </div>;
}
