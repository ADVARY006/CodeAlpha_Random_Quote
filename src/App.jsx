import { useEffect, useState } from "react";

const STARTER = [
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "It always seems impossible until it’s done.", author: "Nelson Mandela" },
  { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
];

function useLocalStorage(key, initial) {
  const [v, setV] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial; } catch { return initial; }
  });
  useEffect(()=>{ localStorage.setItem(key, JSON.stringify(v)); },[key,v]);
  return [v,setV];
}

export default function App() {
  const [quotes, setQuotes] = useLocalStorage("quotes", STARTER);
  const [cur, setCur] = useState(quotes[0] ?? null);

  useEffect(()=>{ if (!quotes.length) setCur(null); else if (!quotes.includes(cur)) setCur(quotes[0]); },[quotes]);

  function newQuote() {
    if (!quotes.length) return;
    let n;
    do { n = quotes[Math.floor(Math.random()*quotes.length)]; } while (quotes.length>1 && n===cur);
    setCur(n);
  }

  const [form, setForm] = useState({ text:"", author:"" });

  function add(e){
    e.preventDefault();
    if(!form.text.trim()) return;
    setQuotes([{text:form.text.trim(), author:form.author.trim()}, ...quotes]);
    setForm({text:"",author:""});
  }

  return (
    <main style={{maxWidth:700,margin:"24px auto",padding:16,fontFamily:"system-ui"}}>
      <h1>Random Quote Generator</h1>
      <div style={{border:"1px solid #ddd",borderRadius:12,padding:24,marginTop:8,textAlign:"center"}}>
        <p style={{fontSize:22,fontWeight:600}}>{cur ? `“${cur.text}”` : "Add a quote to begin."}</p>
        {cur?.author && <div style={{marginTop:6,color:"#666"}}>— {cur.author}</div>}
        <div style={{marginTop:12}}><button onClick={newQuote}>New Quote</button></div>
      </div>

      <form onSubmit={add} style={{display:"grid",gap:8,marginTop:16}}>
        <h3>Add your own quote</h3>
        <textarea placeholder="Quote text" rows={3} value={form.text} onChange={e=>setForm({...form,text:e.target.value})}/>
        <input placeholder="Author (optional)" value={form.author} onChange={e=>setForm({...form,author:e.target.value})}/>
        <button type="submit">Add Quote</button>
      </form>

      <h4 style={{marginTop:24}}>Your Quotes</h4>
      <ul style={{display:"grid",gap:8,listStyle:"none",padding:0}}>
        {quotes.map((q,idx)=>(
          <li key={idx} style={{border:"1px solid #eee",borderRadius:12,padding:12,display:"flex",justifyContent:"space-between"}}>
            <div><div style={{fontWeight:600}}>{q.text}</div>{q.author && <div style={{color:"#666"}}>{q.author}</div>}</div>
            <button onClick={()=>setQuotes(quotes.filter((_,i)=>i!==idx))}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
