import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import FondatricePage from './FondatricePage'
createRoot(document.getElementById('root')!).render(<StrictMode><FondatricePage /></StrictMode>)
