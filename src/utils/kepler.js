export const deg2rad = (deg) => (deg * Math.PI) / 180;

export function positionAtDate(el, date) {
  const JD = date.getTime() / 86400000 + 2440587.5;
  const T = (JD - 2451545.0) / 36525;
  const a = el.a[0] + el.a[1] * T;
  const e = el.e[0] + el.e[1] * T;
  const I = deg2rad(el.I[0] + el.I[1] * T);
  const L = el.L[0] + el.L[1] * T;
  const peri = el.peri[0] + el.peri[1] * T;
  const node = deg2rad(el.node[0] + el.node[1] * T);
  const w = deg2rad(peri) - node;
  const M = deg2rad(((L - peri + 180) % 360) - 180);
  let E = M;
  for (let i = 0; i <= 6; i += 1) E = E - (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  const xp = a * (Math.cos(E) - e);
  const yp = a * Math.sqrt(1 - e * e) * Math.sin(E);
  const x = (Math.cos(w)*Math.cos(node)-Math.sin(w)*Math.sin(node)*Math.cos(I))*xp + (-Math.sin(w)*Math.cos(node)-Math.cos(w)*Math.sin(node)*Math.cos(I))*yp;
  const y = (Math.cos(w)*Math.sin(node)+Math.sin(w)*Math.cos(node)*Math.cos(I))*xp + (-Math.sin(w)*Math.sin(node)+Math.cos(w)*Math.cos(node)*Math.cos(I))*yp;
  const z = Math.sin(w)*Math.sin(I)*xp + Math.cos(w)*Math.sin(I)*yp;
  return { x, y, z, r: Math.sqrt(x*x + y*y + z*z) };
}

export function scenePosition(pos, mode = 'pretty') {
  const length = Math.sqrt(pos.x ** 2 + pos.y ** 2 + pos.z ** 2) || 1;
  const scaled = mode === 'realistic' ? length * 1.15 : Math.pow(length, 0.55) * 5.2;
  const factor = scaled / length;
  return [pos.x * factor, pos.z * factor, pos.y * factor];
}
