export default function InfoPanel({ planet, onClose }) {
  if (!planet) return null;
  const rows = [['지름',planet.physical.diameter],['질량',planet.physical.mass],['공전주기',planet.physical.orbit],['자전주기',planet.physical.rotation],['자전축 기울기',planet.physical.tilt],['위성 수',planet.physical.moons],['태양까지 평균거리',planet.physical.distance]];
  return <aside className="info glass"><button className="close" onClick={onClose}>닫기</button><h2>{planet.nameKo} <small>{planet.nameEn}</small></h2>{rows.map(([k,v])=><p key={k}><b>{k}</b><span>{v}</span></p>)}<h3>흥미로운 사실</h3><ul>{planet.facts.map(f=><li key={f}>{f}</li>)}</ul></aside>;
}
