import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

const airdrops = [
  {id:1,name:"zkSync Era",chain:"zkEVM",status:"confirmed",reward:"$800",diff:"Medium",deadline:"Jun 30",daysLeft:16},
  {id:2,name:"LayerZero",chain:"Omnichain",status:"potential",reward:"$600",diff:"Hard",deadline:"TBD",daysLeft:null},
  {id:3,name:"Scroll",chain:"zkEVM",status:"confirmed",reward:"$400",diff:"Easy",deadline:"Jul 15",daysLeft:31},
  {id:4,name:"Hyperliquid",chain:"L1",status:"confirmed",reward:"$2,100",diff:"Hard",deadline:"Aug 1",daysLeft:47},
  {id:5,name:"Linea",chain:"zkEVM",status:"potential",reward:"$300",diff:"Easy",deadline:"TBD",daysLeft:null},
  {id:6,name:"Taiko",chain:"zkEVM",status:"confirmed",reward:"$350",diff:"Easy",deadline:"Jun 25",daysLeft:11},
]

const statusColor = {confirmed:'#EAF3DE',potential:'#FAEEDA'}
const statusText = {confirmed:'#3B6D11',potential:'#854F0B'}
const diffColor = {Easy:'#3B6D11',Medium:'#854F0B',Hard:'#B91C1C'}
const avatarBg = ['#EEEDFE','#E1F5EE','#FAECE7','#FAEEDA','#E6F1FB','#EAF3DE']
const avatarText = ['#3C3489','#085041','#712B13','#633806','#0C447C','#27500A']

export default function Listings({ dark }) {
  const nav = useNavigate()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const bg = dark ? '#0a0a0a' : '#fff'
  const cardBg = dark ? '#111' : '#f9fafb'
  const border = dark ? '#222' : '#e5e7eb'
  const text = dark ? '#fff' : '#0a0a0a'
  const muted = dark ? '#888' : '#6b7280'

  const filtered = airdrops.filter(a => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.chain.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'all' || a.status === filter
    return matchSearch && matchFilter
  })

  const getUrgency = (daysLeft) => {
    if (!daysLeft) return null
    if (daysLeft <= 7) return {label:'🔴 Expires soon!', color:'#B91C1C', bg:'#FEE2E2', border:'#FCA5A5'}
    if (daysLeft <= 14) return {label:'🟡 Ending soon', color:'#92400E', bg:'#FEF3C7', border:'#FCD34D'}
    if (daysLeft <= 30) return {label:'🟢 '+daysLeft+'d left', color:'#166534', bg:'#DCFCE7', border:'#86EFAC'}
    return null
  }

  return (
    <div style={{background:bg,minHeight:'100vh'}}>
      <div style={{maxWidth:1100,margin:'0 auto',padding:'28px 24px'}}>
        <h1 style={{fontSize:'clamp(22px, 4vw, 36px)',fontWeight:600,marginBottom:4,color:text}}>
          Find your next <span style={{color:'#534AB7'}}>airdrop</span>
        </h1>
        <p style={{color:muted,marginBottom:20,fontSize:14}}>Track confirmed and potential token distributions</p>

        <div style={{display:'flex',gap:10,marginBottom:16,flexWrap:'wrap'}}>
          <input
            value={search}
            onChange={e=>setSearch(e.target.value)}
            placeholder="🔍  Search by name or chain..."
            style={{flex:1,minWidth:200,padding:'10px 14px',border:`1px solid ${border}`,borderRadius:10,fontSize:14,outline:'none',background:cardBg,color:text}}
          />
          <div style={{display:'flex',gap:6,flexWrap:'wrap'}}>
            {['all','confirmed','potential'].map(f=>(
              <button key={f} onClick={()=>setFilter(f)} style={{padding:'10px 18px',borderRadius:20,border:`1px solid ${filter===f?'#534AB7':border}`,background:filter===f?'#534AB7':cardBg,color:filter===f?'#fff':muted,fontSize:13,cursor:'pointer',textTransform:'capitalize',fontWeight:filter===f?500:400}}>
                {f}
              </button>
            ))}
          </div>
        </div>

        <div style={{display:'grid',gridTemplateColumns:'1fr',gap:12}}>
          {filtered.length === 0 ? (
            <div style={{textAlign:'center',padding:'48px 0',color:muted,gridColumn:'1/-1'}}>
              <div style={{fontSize:32,marginBottom:8}}>🔍</div>
              <div style={{fontSize:16,fontWeight:500,color:text}}>No airdrops found</div>
              <div style={{fontSize:14,marginTop:4}}>Try a different search or filter</div>
            </div>
          ) : filtered.map((a,i)=>{
            const urgency = getUrgency(a.daysLeft)
            return (
              <div key={a.id} onClick={()=>nav(`/airdrop/${a.id}`)}
                style={{background:cardBg,border:`1px solid ${urgency?urgency.border:border}`,borderRadius:14,padding:'16px',cursor:'pointer',boxShadow:urgency&&a.daysLeft<=14?`0 0 0 2px ${urgency.border}`:'none',transition:'transform 0.15s'}}
                onMouseEnter={e=>e.currentTarget.style.transform='translateY(-2px)'}
                onMouseLeave={e=>e.currentTarget.style.transform='translateY(0)'}
              >
                {urgency && (
                  <div style={{background:urgency.bg,color:urgency.color,fontSize:11,fontWeight:600,padding:'3px 8px',borderRadius:6,display:'inline-block',marginBottom:10}}>
                    {urgency.label}
                  </div>
                )}
                <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:12}}>
                  <div style={{width:44,height:44,borderRadius:12,background:avatarBg[i%6],display:'flex',alignItems:'center',justifyContent:'center',fontSize:13,fontWeight:600,color:avatarText[i%6],flexShrink:0}}>
                    {a.name.split(' ').map(w=>w[0]).join('').slice(0,2)}
                  </div>
                  <div>
                    <div style={{fontWeight:600,fontSize:15,color:text}}>{a.name}</div>
                    <div style={{fontSize:12,color:muted}}>{a.chain}</div>
                  </div>
                  <div style={{marginLeft:'auto',textAlign:'right'}}>
                    <div style={{fontWeight:700,fontSize:16,color:'#534AB7'}}>{a.reward}</div>
                    <div style={{fontSize:11,color:muted}}>est. reward</div>
                  </div>
                </div>
                <div style={{display:'flex',alignItems:'center',gap:6,flexWrap:'wrap'}}>
                  <span style={{background:statusColor[a.status],color:statusText[a.status],padding:'3px 10px',borderRadius:20,fontSize:12,fontWeight:500}}>
                    {a.status.charAt(0).toUpperCase()+a.status.slice(1)}
                  </span>
                  <span style={{fontSize:12,color:diffColor[a.diff],fontWeight:500,padding:'3px 10px',border:`1px solid ${border}`,borderRadius:20}}>{a.diff}</span>
                  <span style={{fontSize:12,color:muted,marginLeft:'auto'}}>⏰ {a.deadline}</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
