import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Welcome from './komponen/Welcome.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
   <Welcome/>
  </StrictMode>,
)
