import { useState } from 'react';
export default function AIProfessor({ selectedPlanet, date }) {
  const [apiKey,setApiKey]=useState(''); const [model,setModel]=useState('gemini-3.1-flash-lite'); const [level,setLevel]=useState('중등');
  const [question,setQuestion]=useState(''); const [messages,setMessages]=useState([]); const [loading,setLoading]=useState(false); const [error,setError]=useState('');
  async function ask(e){
    e.preventDefault(); if(!question.trim()||!apiKey) return; const userQuestion=question.trim(); setQuestion(''); setMessages(m=>[...m,{role:'나',text:userQuestion}]); setLoading(true); setError('');
    const systemPrompt=`당신은 친절한 천문학 교수님입니다. ${level} 학생 눈높이에 맞춰 한국어로 쉽고 정확하게 답하세요. 현재 학생이 보고 있는 행성: ${selectedPlanet?.nameKo || '없음'}, 화면 날짜: ${date.toLocaleDateString('ko-KR')}. 너무 길지 않게, 격려하는 말투로 설명하세요.`;
    try { const res=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({systemInstruction:{parts:[{text:systemPrompt}]},contents:[{role:'user',parts:[{text:userQuestion}]}]})});
      if(!res.ok) throw new Error('API 키나 모델명을 확인해 주세요.'); const data=await res.json(); const text=data?.candidates?.[0]?.content?.parts?.[0]?.text || '답변을 가져오지 못했어요.'; setMessages(m=>[...m,{role:'AI 교수님',text}]);
    } catch(err){ setError(err.message || '오류가 발생했어요. API 키를 확인해 주세요.'); } finally { setLoading(false); }
  }
  return <aside className="professor glass"><h2>AI 천문학 교수님</h2><input type="password" placeholder="Gemini API 키" value={apiKey} onChange={e=>setApiKey(e.target.value)} /><small>이 키는 이 브라우저 안에만 저장되며 구글에만 전송됩니다.</small><input value={model} onChange={e=>setModel(e.target.value)} aria-label="모델명" /><select value={level} onChange={e=>setLevel(e.target.value)}><option>초등</option><option>중등</option><option>고등</option></select><div className="chat">{!apiKey && <p>AI 교수님을 쓰려면 위에 Gemini API 키를 입력하세요.</p>}{messages.map((m,i)=><p key={i} className={m.role==='나'?'me':'ai'}><b>{m.role}</b><br />{m.text}</p>)}{loading&&<p>교수님이 생각 중입니다...</p>}{error&&<p className="error">{error}</p>}</div><form onSubmit={ask}><input value={question} onChange={e=>setQuestion(e.target.value)} placeholder="궁금한 천문학 질문" /><button disabled={loading||!apiKey}>질문</button></form></aside>;
}
