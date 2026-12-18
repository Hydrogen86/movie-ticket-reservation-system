import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

// Components
import NavBar from './components/NavBar'
import Hero from './components/Hero'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <NavBar/>
    <Hero/>
  </StrictMode>,
)
