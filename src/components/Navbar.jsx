import { Link, useLocation } from 'react-router-dom'

export default function Navbar({ dark, setDark }) {
  const { pathname } = useLocation()
  const bg = dark ? '#111' : '#fff'
  const border = dark ? '#222' : '#e5e7eb'
  const text = dark ? '#fff' : '#0a0a0a'
  const muted = dark ? '#888' : '#6b7280'
  return (
    <nav style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'12px 24px',borderBottom:`1px solid ${border}`,background:bg,position:'sticky',top:0,zIndex:100}}>
      <Link to="/" style={{display:'flex',alignItems:'center',gap:10,textDecoration:'none'}}>
        <svg width="32" height="32" viewBox="0 0 52 52" fill="none">
          <rect width="52" height="52" rx="14" fill="#0a0a0a"/>
          <polygon points="26,10 38,17 38,31 26,38 14,31 14,17" fill="none" stroke="#534AB7" strokeWidth="1.8"/>
          <polygon points="26,16 33,20 33,28 26,32 19,28 19,20" fill="#26215C"/>
          <path d="M23 25 L26 28 L30 22" stroke="#AFA9EC" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span style={{fontWeight:600,fontSize:17,color:text,letterSpacing:'-0.3px'}}>AirdropVault</span>
      </Link>
      <div style={{display:'flex',gap:24,fontSize:14}}>
        <Link to="/" style={{color:pathname==='/'?'#534AB7':muted,textDecoration:'none',fontWeight:pathname==='/'?500:400}}>Airdrops</Link>
        <Link to="/about" style={{color:pathname==='/about'?'#534AB7':muted,textDecoration:'none',fontWeight:pathname==='/about'?500:400}}>About</Link>
      </div>
      <button onClick={()=>setDark(!dark)} style={{padding:'7px 12px',background:dark?'#222':'#f3f4f6',color:dark?'#fff':'#0a0a0a',border:'none',borderRadius:8,fontSize:16,cursor:'pointer'}}>
        {dark ? '☀️' : '🌙'}
      </button>
    </nav>
  )
}
