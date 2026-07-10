import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { planets } from '../data/planets';
import { positionAtDate, scenePosition } from '../utils/kepler';
import Planet from './Planet';

function OrbitLine({ planet, mode }) {
  const points = Array.from({ length: 181 }, (_, i) => {
    const d = new Date(Date.UTC(2000, 0, 1 + i * 8));
    return scenePosition(positionAtDate(planet.elements, d), mode);
  });
  return <lineLoop><bufferGeometry><bufferAttribute attach="attributes-position" args={[new Float32Array(points.flat()), 3]} /></bufferGeometry><lineBasicMaterial color="#ffffff" transparent opacity={0.18} /></lineLoop>;
}

function Scene({ date, selectedMode, onSelectPlanet }) {
  return <>
    <color attach="background" args={["#020617"]} />
    <ambientLight intensity={0.25} />
    <pointLight position={[0,0,0]} intensity={5} distance={120} />
    <Stars radius={160} depth={70} count={4200} factor={4} fade speed={0.4} />
    <mesh><sphereGeometry args={[1.15, 64, 64]} /><meshBasicMaterial color="#ffd166" /></mesh>
    <pointLight color="#ffd166" intensity={2.5} />
    {planets.map((p) => {
      const pos = scenePosition(positionAtDate(p.elements, date), selectedMode);
      const size = selectedMode === 'realistic' ? Math.max(0.12, p.displaySize * 0.42) : p.displaySize;
      return <group key={p.key}><OrbitLine planet={p} mode={selectedMode} /><Planet planet={p} position={pos} size={size} onSelect={onSelectPlanet} /></group>;
    })}
    <OrbitControls enableDamping minDistance={5} maxDistance={95} />
  </>;
}

export default function SolarSystem(props) {
  return <Canvas camera={{ position: [0, 18, 34], fov: 55 }} shadows><Scene {...props} /></Canvas>;
}
