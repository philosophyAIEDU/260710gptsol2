const min = new Date('1800-01-01').getTime();
const max = new Date('2050-12-31').getTime();
const speeds = [{label:'1일/초',value:1},{label:'10일/초',value:10},{label:'1개월/초',value:30},{label:'1년/초',value:365}];
export default function TimeControls({ date, setDate, playing, setPlaying, speed, setSpeed, mode, setMode }) {
  return <section className="controls glass">
    <div className="control-row"><strong>화면 날짜</strong><time>{date.toLocaleDateString('ko-KR')}</time></div>
    <input aria-label="날짜 슬라이더" type="range" min={min} max={max} step={86400000} value={date.getTime()} onChange={(e)=>setDate(new Date(Number(e.target.value)))} />
    <div className="button-row">
      <button onClick={()=>setPlaying(!playing)}>{playing?'일시정지':'재생'}</button>
      <button onClick={()=>setDate(new Date())}>지금</button>
      <select value={speed} onChange={(e)=>setSpeed(Number(e.target.value))}>{speeds.map(s=><option key={s.value} value={s.value}>{s.label}</option>)}</select>
      <select value={mode} onChange={(e)=>setMode(e.target.value)}><option value="pretty">보기 좋게</option><option value="realistic">사실적 비율</option></select>
    </div>
  </section>;
}
