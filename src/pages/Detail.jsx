import { useParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'

const data = {
  1:{name:"zkSync Era",chain:"zkEVM",reward:"~$800",desc:"Zero-knowledge rollup scaling Ethereum. Bridge, swap or deploy to qualify.",deadline:"Jun 30",token:"ZK",tasks:["Bridge ETH to zkSync","Swap tokens on SyncSwap","Add liquidity to a pool","Mint an NFT","Check eligibility on portal"]},
  2:{name:"LayerZero",chain:"Omnichain",reward:"~$600",desc:"Cross-chain messaging protocol. Use supported bridges and dApps.",deadline:"TBD",token:"ZRO",tasks:["Bridge via Stargate","Use Radiant Capital","Swap on TraderJoe","Use 3+ chains"]},
  3:{name:"Scroll",chain:"zkEVM",reward:"~$400",desc:"EVM-compatible zkRollup. Bridge and interact with the ecosystem.",deadline:"Jul 15",token:"SCR",tasks:["Bridge ETH to Scroll","Swap on Ambient","Supply on Aave","Mint an NFT"]},
}

export default function Detail() {
  const { id } = useParams()
  const nav = useNavigate()
  const a = data[id] || data[1]
  const [done, setDone] = useState(new Set())

  const toggle = (i) => {
    const n = new Set(done)
    n.has(i) ? n.delete(i) : n.add(i)
    setDone(n)
  }

  return (
    <div style={{maxWidth:700,margin:'0 auto',padding:'24px 16px'}}>
      <button onClick={()=>nav('/')} style={{background:'none',border:'none',color:'#534AB7',cursor:'pointer',fontSize:14,marginBottom:16}}>← Back to airdrops</button>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:24}}>
        <div>
          <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:8}}>
            <div style={{width:48,height:48,borderRadius:12,background:'#EEEDFE',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:600,color:'#534AB7'}}>{a.token}</div>
            <div>
              <h1 style={{fontSize:22,fontWeight:600,margin:0}}>{a.name}</h1>
              <span style={{fontSize:13,color:'#6b7280'}}>{a.chain}</span>
            </div>
          </div>
          <p style={{color:'#6b7280',fontSize:14,maxWidth:400}}>{a.desc}</p>
        </div>
        <div style={{textAlign:'right'}}>
          <div style={{fontSize:26,fontWeight:600,color:'#534AB7'}}>{a.reward}</div>
          <div style={{fontSize:12,color:'#6b7280'}}>estimated reward</div>
        </div>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:10,marginBottom:24}}>
        {[['Deadline',a.deadline],['Token',a.token],['Progress',`${done.size}/${a.tasks.length}`]].map(([k,v])=>(
          <div key={k} style={{background:'#f9fafb',borderRadius:10,padding:14}}>
            <div style={{fontSize:12,color:'#6b7280',marginBottom:4}}>{k}</div>
            <div style={{fontSize:18,fontWeight:600}}>{v}</div>
          </div>
        ))}
      </div>

      <h2 style={{fontSize:16,fontWeight:600,marginBottom:12}}>Tasks</h2>
      {a.tasks.map((t,i)=>(
        <div key={i} onClick={()=>toggle(i)} style={{display:'flex',alignItems:'center',gap:12,padding:'12px 14px',border:`1px solid ${done.has(i)?'#534AB7':'#e5e7eb'}`,borderRadius:10,marginBottom:8,cursor:'pointer',background:done.has(i)?'#EEEDFE':'#fff'}}>
          <div style={{width:22,height:22,borderRadius:'50%',border:`2px solid ${done.has(i)?'#534AB7':'#d1d5db'}`,background:done.has(i)?'#534AB7':'#fff',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
            {done.has(i) && <span style={{color:'#fff',fontSize:12}}>✓</span>}
          </div>
          <span style={{fontSize:14,color:done.has(i)?'#534AB7':'#111'}}>{t}</span>
        </div>
      ))}

      <div style={{marginTop:16,background:'#f9fafb',borderRadius:8,height:6,overflow:'hidden'}}>
        <div style={{height:6,background:'#534AB7',width:`${Math.round((done.size/a.tasks.length)*100)}%`,transition:'width 0.3s'}}></div>
      </div>
      <div style={{fontSize:12,color:'#6b7280',marginTop:6}}>{Math.round((done.size/a.tasks.length)*100)}% complete</div>
    </div>
  )
}
