import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { useRef } from 'react';

export default function Planet({ planet, position, size, onSelect }) {
  const group = useRef();
  const mesh = useRef();
  useFrame((_, delta) => {
    if (mesh.current) mesh.current.rotation.y += delta * (planet.physical.rotation.includes('-') ? -0.6 : 0.6);
    if (group.current) group.current.rotation.z = (planet.tiltDeg * Math.PI) / 180;
  });
  return (
    <group ref={group} position={position} onClick={(e) => { e.stopPropagation(); onSelect(planet); }}>
      <mesh ref={mesh} castShadow>
        <sphereGeometry args={[size, 48, 48]} />
        <meshStandardMaterial color={planet.color} roughness={0.75} metalness={0.05} />
      </mesh>
      {planet.ring && <mesh rotation={[Math.PI / 2, 0, 0]}><ringGeometry args={[size * 1.35, size * 2.1, 96]} /><meshStandardMaterial color="#d9c389" transparent opacity={0.65} side={2} /></mesh>}
      {planet.moons.map((moon, i) => <mesh key={moon.name} position={[Math.cos(i*2.1)*moon.distance*size, 0, Math.sin(i*2.1)*moon.distance*size]}><sphereGeometry args={[moon.size*size, 16, 16]} /><meshStandardMaterial color="#d8dde8" /></mesh>)}
      <Html distanceFactor={18}><span className="planet-label">{planet.nameKo}</span></Html>
    </group>
  );
}
