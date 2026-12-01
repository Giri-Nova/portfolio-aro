import { View } from '@react-three/drei/web/View.js';
import { PerspectiveCamera } from '@react-three/drei/core/PerspectiveCamera.js';
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import { Vector3 } from 'three';

function Network({ interactive }) {
  const group = useRef(null);
  const nodes = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const mobile = matchMedia('(max-width: 720px)').matches;
  const { original, current, lines, edges } = useMemo(() => {
    const count = mobile ? 108 : interactive ? 246 : 112;
    const radius = 1.61;
    const angle = Math.PI * (3 - Math.sqrt(5));
    const original = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const y = 1 - i / (count - 1) * 2;
      const ring = Math.sqrt(1 - y * y);
      original.set([Math.cos(i * angle) * ring * radius, y * radius, Math.sin(i * angle) * ring * radius], i * 3);
    }
    const edges = [];
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const distance = Math.hypot(original[i * 3] - original[j * 3], original[i * 3 + 1] - original[j * 3 + 1], original[i * 3 + 2] - original[j * 3 + 2]);
        if (distance < (count > 150 ? 0.52 : 0.69)) edges.push(i, j);
      }
    }
    return { original, current: original.slice(), lines: new Float32Array(edges.length * 3), edges };
  }, [interactive, mobile]);
  const edgeMesh = useRef(null);

  useEffect(() => {
    if (!interactive || mobile) return undefined;
    const move = (event) => {
      pointer.current.x = event.clientX / innerWidth * 2 - 1;
      pointer.current.y = 1 - event.clientY / innerHeight * 2;
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [interactive, mobile]);

  useFrame(({ clock, camera }, delta) => {
    const time = clock.elapsedTime;
    group.current.rotation.y = time * 0.115 + pointer.current.x * 0.18;
    group.current.rotation.x = -0.17 - pointer.current.y * 0.13;
    if (interactive) {
      const approach = Math.min(window.scrollY / innerHeight, 1.6);
      const distance = 6.1 - approach * 1.12;
      camera.position.z += (distance - camera.position.z) * Math.min(delta * 4, 1);
    }

    // Displace nearby nodes and reuse both buffers each frame.
    for (let i = 0; i < original.length; i += 3) {
      const x = original[i];
      const y = original[i + 1];
      const z = original[i + 2];
      const distance = Math.hypot(x - pointer.current.x * 1.8, y - pointer.current.y * 1.8);
      const pulse = Math.sin(time * 1.6 + i * 0.31) * 0.026;
      const repulsion = interactive && !mobile && z > 0 ? Math.max(0, 0.72 - distance) * 0.23 : 0;
      const factor = 1 + pulse + repulsion;
      current[i] = x * factor;
      current[i + 1] = y * factor;
      current[i + 2] = z * factor;
    }
    for (let i = 0; i < edges.length; i++) {
      const position = edges[i] * 3;
      lines[i * 3] = current[position];
      lines[i * 3 + 1] = current[position + 1];
      lines[i * 3 + 2] = current[position + 2];
    }
    nodes.current.geometry.attributes.position.needsUpdate = true;
    edgeMesh.current.geometry.attributes.position.needsUpdate = true;
  });

  return <group ref={group}>
    <points ref={nodes} frustumCulled={false}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[current, 3]} /></bufferGeometry>
      <pointsMaterial color="#242424" size={interactive ? 0.041 : 0.039} transparent opacity={0.98} />
    </points>
    <lineSegments ref={edgeMesh} frustumCulled={false}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[lines, 3]} /></bufferGeometry>
      <lineBasicMaterial color="#242424" transparent opacity={interactive ? 0.36 : 0.44} />
    </lineSegments>
    <mesh rotation={[0.65, 0.24, 0.35]}>
      <torusGeometry args={[1.91, 0.004, 4, 90]} />
      <meshBasicMaterial color="#242424" transparent opacity={0.33} />
    </mesh>
    <mesh rotation={[1.22, -0.36, 0.5]}>
      <torusGeometry args={[1.94, 0.0045, 4, 90]} />
      <meshBasicMaterial color="#242424" transparent opacity={0.24} />
    </mesh>
  </group>;
}

function Wire({ children, opacity = 0.65, ...props }) {
  return <mesh {...props}>{children}<meshBasicMaterial color="#242424" wireframe transparent opacity={opacity} /></mesh>;
}

function ObjectModel({ kind, bounds }) {
  const group = useRef(null);
  const curve = useMemo(() => {
    const points = [[-1.55,-.65],[-1.06,-.28],[-.63,-.4],[-.14,.21],[.31,.04],[.8,.58],[1.52,.83]];
    return { points, values: Float32Array.from(points.flatMap(([x,y],i) => i < points.length - 1 ? [x,y,0,...points[i + 1],0] : [])) };
  }, []);
  useFrame(({ clock, camera }, delta) => {
    if (bounds.current) {
      const rect = bounds.current.getBoundingClientRect();
      const approach = Math.max(-.7, Math.min(.7, .5 - (rect.top + rect.height / 2) / innerHeight));
      camera.position.z += (6.1 - approach * 1.5 - camera.position.z) * Math.min(1, delta * 4);
    }
    group.current.rotation.y = clock.elapsedTime * 0.31;
    group.current.rotation.x = kind === 'city' || kind === 'chip' ? 0.25 : Math.sin(clock.elapsedTime * 0.35) * 0.18;
  });

  const city = kind === 'city' && <>
    <gridHelper args={[3, 9, '#404040', '#ababab']} position={[0,-.72,0]} />
    {Array.from({ length: 9 }, (_, i) => {
      const h = 0.32 + (i * 5 % 9) * 0.17;
      return <Wire key={i} position={[(i % 3 - 1) * .83,h / 2 - .72,(Math.floor(i / 3) - 1) * .83]}><boxGeometry args={[.46,h,.46]} /></Wire>;
    })}
  </>;
  const chip = kind === 'chip' && <>
    <Wire><boxGeometry args={[1.8,.29,1.8,3,1,3]} /></Wire>
    <Wire position={[0,.24,0]}><boxGeometry args={[1.02,.19,1.02]} /></Wire>
    {Array.from({ length: 20 }, (_, i) => {
      const side = Math.floor(i / 5);
      const step = (i % 5 - 2) * .32;
      const horizontal = side < 2;
      return <Wire key={i} position={horizontal ? [(side ? 1 : -1) * 1.08,-.03,step] : [step,-.03,(side === 3 ? 1 : -1) * 1.08]}><boxGeometry args={horizontal ? [.45,.08,.12] : [.12,.08,.45]} /></Wire>;
    })}
  </>;
  const database = kind === 'database' && [-.75,-.25,.25,.75].map((y) => <Wire key={y} position={[0,y,0]}><cylinderGeometry args={[1.02,1.02,.34,22]} /></Wire>);
  const face = kind === 'face' && <>
    <Wire scale={[.85,1.22,.68]}><icosahedronGeometry args={[1.25,3]} /></Wire>
    <Wire position={[-.38,.21,.57]} opacity={.85}><sphereGeometry args={[.16,8,5]} /></Wire>
    <Wire position={[.38,.21,.57]} opacity={.85}><sphereGeometry args={[.16,8,5]} /></Wire>
    <Wire position={[0,-.07,.73]}><coneGeometry args={[.16,.35,5]} /></Wire>
    <Wire position={[0,-.45,.62]} scale={[1.8,.38,1]}><sphereGeometry args={[.16,9,5]} /></Wire>
  </>;
  const forecast = kind === 'forecast' && <>
    <gridHelper rotation={[Math.PI / 2,0,0]} args={[3.2,8,'#606060','#b4b4b4']} />
    {[0, -0.21, 0.21].map((z) => <lineSegments key={z} position={[0,0,z]}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[curve.values,3]} /></bufferGeometry>
      <lineBasicMaterial color="#242424" transparent opacity={z === 0 ? 1 : .3} />
    </lineSegments>)}
    {curve.points.map(([x,y]) => <Wire key={x} position={new Vector3(x,y,0)}><octahedronGeometry args={[.079]} /></Wire>)}
  </>;
  const orbit = kind === 'orbit' && <>
    <Wire><icosahedronGeometry args={[1,2]} /></Wire>
    {[0,1,2].map((i) => <Wire key={i} rotation={[i * .83,i * .49,.3]} opacity={.7}><torusGeometry args={[1.4,.008,4,55]} /></Wire>)}
  </>;
  const contact = kind === 'contact' && <Wire><torusKnotGeometry args={[.88,.27,90,10]} /></Wire>;

  return <group ref={group}>{city}{chip}{database}{face}{forecast}{orbit}{contact}</group>;
}

export default function VisualWindow({ kind, interactive }) {
  const bounds = useRef(null);
  return <View ref={bounds} index={2} className="visual-window">
    <PerspectiveCamera makeDefault position={[0, interactive ? 0 : .12, 6.1]} fov={42} />
    {kind === 'network' ? <Network interactive={interactive} /> : <ObjectModel kind={kind} bounds={bounds} />}
  </View>;
}
