import { useNavigate } from 'react-router-dom'

const portfolio = [
  {id:1,name:"zkSync Era",token:"ZK",reward:"$800",done:3,total:5,status:"active",deadline:"Jun 30"},
  {id:2,name:"LayerZero",token:"ZRO",reward:"$600",done:2,total:4,status:"active",deadline:"TBD"},
  {id:3,name:"Scroll",token:"SCR",reward:"$400",done:4,total:4,status:"claimed",deadline:"Claimed"},
  {id:4,name:"Hyperliquid",token:"HYPE",reward:"$2,100",done:1,total:4,status:"pending",deadline:"Aug 1"},
]

const sc = {active:'#EAF3DE',claimed:'#EEEDFE',pending:'#FAEEDA'}
const tc = {active:'#3B6D11',claimed:'#3C3489',pending:'#854F0B'}

export default function Portfolio() {
  const nav = useNavigate()
  const total = portfolio.reduce((s,p)=>s+(parseInt(p.reward.replace(/\D/g,''))||0),0)
  return (
    <div style={{maxWidth:700,margin:'0 auto',padding:'24px 16px'}}>
      <h1 style={{fontSize:24,fontWeight:600,marginBottom:4}}>Your portfolio</h1>
      <p style={{color:'#6b7280',marginBottom:20}}>Tracking {portfolio.length} airdrops</p>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:10,marginBottom:24}}>
        {[['Total est. value','$'+total.toLocaleString()],['Active',portfolio.filter(p=>p.status==='active').length],['Claimed',portfolio.filter(p=>p.status==='claimed').length]].map(([k,v])=>(
          <div key={k} style={{background:'#f9fafb',borderRadius:10,padding:14}}>
            <div style={{fontSize:12,color:'#6b7280',marginBottom:4}}>{k}</div>
            <div style={{fontSize:22,fontWeight:600,color:'#534AB7'}}>{v}</div>
          </div>
        ))}
      </div>
      {portfolio.map(p=>(
        <div key={p.id} onClick={()=>nav(`/airdrop/${p.id}`)} style={{border:'1px solid #e5e7eb',borderRadius:12,padding:16,marginBottom:10,cursor:'pointer',background:'#fff'}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10}}>
            <div style={{display:'flex',alignItems:'center',gap:10}}>
              <div style={{width:36,height:36,borderRadius:10,background:'#EEEDFE',display:'flex',alignItems:'center',justifyContent:'center',fontSize:12,fontWeight:600,color:'#534AB7'}}>{p.token}</div>
              <div>
                <div style={{fontWeight:500}}>{p.name}</div>
                <div style={{fontSize:12,color:'#6b7280'}}>{p.deadline}</div>
              </div>
            </div>
            <div style={{display:'flex',alignItems:'center',gap:10}}>
              <span style={{fontSize:16,fontWeight:600,color:'#534AB7'}}>{p.reward}</span>
              <span style={{background:sc[p.status],color:tc[p.status],padding:'3px 10px',borderRadius:20,fontSize:12,fontWeight:500}}>{p.status.charAt(0).toUpperCase()+p.status.slice(1)}</span>
            </div>
          </div>
          <div style={{background:'#f3f4f6',borderRadius:4,height:5,overflow:'hidden'}}>
            <div style={{height:5,background:'#534AB7',width:`${Math.round((p.done/p.total)*100)}%`}}></div>
          </div>
          <div style={{fontSize:12,color:'#6b7280',marginTop:4}}>{p.done}/{p.total} tasks · {Math.round((p.done/p.total)*100)}%</div>
        </div>
      ))}
    </div>
  )
}
