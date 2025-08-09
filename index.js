import useSWR from 'swr';
const fetcher = (url) => fetch(url).then(res => res.json());
export default function Home(){ 
  const {data, error} = useSWR('/api/coupons', fetcher);
  if(error) return <div>Error loading coupons</div>;
  if(!data) return <div>Loading...</div>;
  return (<div style={{fontFamily:'Arial',maxWidth:1000,margin:'20px auto',padding:'0 16px'}}>
    <header style={{background:'#ff6600',color:'#fff',padding:18,textAlign:'center'}}><h1>GoDeal</h1><p>Coupons & Promo Codes</p></header>
    <main>
      <input id='q' placeholder='Search...' style={{padding:8,width:'100%',maxWidth:420,marginTop:12,borderRadius:6,border:'1px solid #ccc'}} onInput={e=>{ const q = e.target.value; if(q.length>0) window.fetch('/api/coupons?q='+encodeURIComponent(q)).then(r=>r.json()).then(d=>{ const ev = new CustomEvent('coupons', {detail:d}); window.dispatchEvent(ev); }); }} />
      <div id='list' style={{marginTop:12}}>{data.map(c=> (<div key={c.id} style={{background:'#fff',padding:12,borderRadius:8,marginBottom:12,border:'1px solid #eee'}}><h3>{c.title}</h3><div>{c.store_name} — {c.description}</div><div style={{marginTop:8}}>{c.code ? <><strong>{c.code}</strong> <button onClick={()=>{ navigator.clipboard.writeText(c.code); alert('Copied '+c.code) }} style={{background:'#ff6600',color:'#fff',border:'none',padding:'6px 8px',borderRadius:6}}>Copy</button></> : <a href={c.affiliate} target='_blank' rel='noreferrer' style={{background:'#ff6600',color:'#fff',padding:'6px 8px',borderRadius:6,textDecoration:'none'}}>Use Deal</a>}</div></div> ))}</div>
    </main>
  </div>);
}
