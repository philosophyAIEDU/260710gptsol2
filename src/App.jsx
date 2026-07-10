import { useEffect, useState } from 'react';
import SolarSystem from './components/SolarSystem';
import TimeControls from './components/TimeControls';
import InfoPanel from './components/InfoPanel';
import AIProfessor from './components/AIProfessor';

export default function App() {
  const [date, setDate] = useState(new Date());
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(10);
  const [mode, setMode] = useState('pretty');
  const [selectedPlanet, setSelectedPlanet] = useState(null);
  useEffect(() => {
    if (!playing) return undefined;
    const id = setInterval(() => setDate((d) => new Date(d.getTime() + speed * 86400000)), 1000);
    return () => clearInterval(id);
  }, [playing, speed]);
  return <main className="app"><header className="hero"><h1>실시간 3D 태양계 오러리</h1><p>AI 천문학 교수님과 함께 행성의 실제 위치를 탐험해 보세요.</p></header><SolarSystem date={date} selectedMode={mode} onSelectPlanet={setSelectedPlanet} /><div className="notice">※ 행성 크기와 거리는 보기 좋게 조정된 값이며 실제 비율이 아닙니다. 위치는 1800~2050년 구간에서 근사적으로 정확합니다.</div><TimeControls date={date} setDate={setDate} playing={playing} setPlaying={setPlaying} speed={speed} setSpeed={setSpeed} mode={mode} setMode={setMode} /><InfoPanel planet={selectedPlanet} onClose={() => setSelectedPlanet(null)} /><AIProfessor selectedPlanet={selectedPlanet} date={date} /></main>;
}
