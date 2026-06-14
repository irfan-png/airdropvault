import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Listings from './pages/Listings'
import Detail from './pages/Detail'
import Navbar from './components/Navbar'

export default function App() {
  const [dark, setDark] = useState(false)
  return (
    <div style={{minHeight:'100vh',background:dark?'#0a0a0a':'#fff',color:dark?'#fff':'#0a0a0a',transition:'background 0.2s'}}>
      <BrowserRouter>
        <Navbar dark={dark} setDark={setDark} />
        <Routes>
          <Route path="/" element={<Listings dark={dark} />} />
          <Route path="/airdrop/:id" element={<Detail dark={dark} />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}
